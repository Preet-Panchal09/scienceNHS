import assert from "node:assert/strict";
import test from "node:test";
import {
  createNewsletterConfirmationHandlers,
  createNewsletterSubscribeHandler,
  type NewsletterConfirmationDependencies,
  type NewsletterSubscribeDependencies,
} from "./newsletter-endpoints.ts";

function signupRequest(
  body: unknown,
  headers: Record<string, string> = {}
): Request {
  return new Request("https://www.centergrovesciencenhs.org/api/newsletter/subscribe", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://www.centergrovesciencenhs.org",
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

function subscribeDependencies(
  overrides: Partial<NewsletterSubscribeDependencies> = {}
): NewsletterSubscribeDependencies {
  return {
    getRequestIdentity: () => "203.0.113.8",
    consumeRateLimit: async () => ({ allowed: true, retryAfterSeconds: 0 }),
    isDeliveryConfigured: () => true,
    createConfirmationToken: () => ({
      token: "signed-token",
      expiresAt: Date.now() + 60_000,
    }),
    registerConfirmationToken: async () => {},
    invalidateConfirmationToken: async () => {},
    confirmationUrl: (token) =>
      `https://www.centergrovesciencenhs.org/api/newsletter/confirm?token=${token}`,
    sendConfirmationEmail: async () => {},
    ...overrides,
  };
}

function confirmationDependencies(
  overrides: Partial<NewsletterConfirmationDependencies> = {}
): NewsletterConfirmationDependencies {
  return {
    verifyToken: (token) =>
      token === "signed-token" ? "student@example.org" : null,
    isDeliveryConfigured: () => true,
    claimToken: async () => "claimed",
    recordDelivery: async () => {},
    activateContact: async () => {},
    sendWelcomeEmail: async () => {},
    ...overrides,
  };
}

function confirmationPostRequest(
  token = "signed-token",
  headers: Record<string, string> = {}
): Request {
  return new Request("https://www.centergrovesciencenhs.org/api/newsletter/confirm", {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      origin: "https://www.centergrovesciencenhs.org",
      ...headers,
    },
    body: new URLSearchParams({ token }),
  });
}

test("signup endpoint sends only a confirmation email before consent", async () => {
  const calls: string[] = [];
  const handler = createNewsletterSubscribeHandler(
    subscribeDependencies({
      consumeRateLimit: async (identity, email) => {
        calls.push(`rate:${identity}:${email}`);
        return { allowed: true, retryAfterSeconds: 0 };
      },
      createConfirmationToken: (email) => {
        calls.push(`token:${email}`);
        return { token: "signed-token", expiresAt: 123_456 };
      },
      registerConfirmationToken: async (token, expiresAt) => {
        calls.push(`register:${token}:${expiresAt}`);
      },
      sendConfirmationEmail: async (email, confirmationUrl) => {
        calls.push(`confirmation:${email}:${confirmationUrl}`);
      },
    })
  );

  const response = await handler(signupRequest({ email: " Student@Example.org " }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    message:
      "Check your inbox for a confirmation link. You are not subscribed until you confirm.",
  });
  assert.deepEqual(calls, [
    "rate:203.0.113.8:student@example.org",
    "token:student@example.org",
    "register:signed-token:123456",
    "confirmation:student@example.org:https://www.centergrovesciencenhs.org/api/newsletter/confirm?token=signed-token",
  ]);
  assert.equal(
    calls.some((call) => /contact|segment|welcome/.test(call)),
    false,
    "the unconfirmed endpoint must not mutate the Resend contact"
  );
});

test("signup endpoint gives bots a neutral response without external work", async () => {
  let externalCalls = 0;
  const handler = createNewsletterSubscribeHandler(
    subscribeDependencies({
      consumeRateLimit: async () => {
        externalCalls += 1;
        return { allowed: true, retryAfterSeconds: 0 };
      },
      sendConfirmationEmail: async () => {
        externalCalls += 1;
      },
    })
  );

  const response = await handler(
    signupRequest({ email: "bot@example.org", website: "https://spam.example" })
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    message: "Check your inbox for a confirmation link.",
  });
  assert.equal(externalCalls, 0);
});

test("signup endpoint rejects invalid input and cross-site requests", async (t) => {
  const handler = createNewsletterSubscribeHandler(subscribeDependencies());

  await t.test("invalid email", async () => {
    const response = await handler(signupRequest({ email: "not-an-email" }));
    assert.equal(response.status, 400);
  });

  await t.test("wrong content type", async () => {
    const response = await handler(
      new Request("https://www.centergrovesciencenhs.org/api/newsletter/subscribe", {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: "student@example.org",
      })
    );
    assert.equal(response.status, 415);
  });

  await t.test("cross-site request", async () => {
    const response = await handler(
      signupRequest(
        { email: "student@example.org" },
        { origin: "https://attacker.example", "sec-fetch-site": "cross-site" }
      )
    );
    assert.equal(response.status, 403);
  });
});

test("signup endpoint returns retry guidance when the shared limit blocks", async () => {
  let sent = false;
  const handler = createNewsletterSubscribeHandler(
    subscribeDependencies({
      consumeRateLimit: async () => ({ allowed: false, retryAfterSeconds: 417 }),
      sendConfirmationEmail: async () => {
        sent = true;
      },
    })
  );

  const response = await handler(signupRequest({ email: "student@example.org" }));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "417");
  assert.equal(sent, false);
});

test("signup endpoint fails closed on limiter and delivery outages", async (t) => {
  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    await t.test("shared limiter outage", async () => {
      let sent = false;
      const handler = createNewsletterSubscribeHandler(
        subscribeDependencies({
          consumeRateLimit: async () => {
            throw new Error("store unavailable");
          },
          sendConfirmationEmail: async () => {
            sent = true;
          },
        })
      );
      const response = await handler(
        signupRequest({ email: "student@example.org" })
      );
      assert.equal(response.status, 503);
      assert.equal(sent, false);
    });

    await t.test("confirmation email outage", async () => {
      const calls: string[] = [];
      const handler = createNewsletterSubscribeHandler(
        subscribeDependencies({
          registerConfirmationToken: async (token) => {
            calls.push(`register:${token}`);
          },
          sendConfirmationEmail: async () => {
            calls.push("send");
            throw new Error("Resend unavailable");
          },
          invalidateConfirmationToken: async (token) => {
            calls.push(`invalidate:${token}`);
          },
        })
      );
      const response = await handler(
        signupRequest({ email: "student@example.org" })
      );
      assert.equal(response.status, 503);
      assert.deepEqual(calls, [
        "register:signed-token",
        "send",
        "invalidate:signed-token",
      ]);
    });
  } finally {
    console.error = originalConsoleError;
  }
});

test("confirmation GET is non-mutating and rejects invalid links", async () => {
  let mutations = 0;
  const handlers = createNewsletterConfirmationHandlers(
    confirmationDependencies({
      activateContact: async () => {
        mutations += 1;
      },
    })
  );

  const valid = await handlers.GET(
    new Request(
      "https://www.centergrovesciencenhs.org/api/newsletter/confirm?token=signed-token"
    )
  );
  assert.equal(valid.status, 200);
  assert.match(await valid.text(), /Confirm newsletter signup/);
  assert.equal(mutations, 0);

  const invalid = await handlers.GET(
    new Request(
      "https://www.centergrovesciencenhs.org/api/newsletter/confirm?token=invalid"
    )
  );
  assert.equal(invalid.status, 400);
  assert.equal(mutations, 0);
});

test("confirmation POST activates the contact only after a valid token", async () => {
  const calls: string[] = [];
  const handlers = createNewsletterConfirmationHandlers(
    confirmationDependencies({
      activateContact: async (email) => {
        calls.push(`activate:${email}`);
      },
      sendWelcomeEmail: async (email) => {
        calls.push(`welcome:${email}`);
      },
    })
  );

  const response = await handlers.POST(confirmationPostRequest());
  assert.equal(response.status, 200);
  assert.match(await response.text(), /signup is confirmed/);
  assert.deepEqual(calls, [
    "activate:student@example.org",
    "welcome:student@example.org",
  ]);

  const invalid = await handlers.POST(confirmationPostRequest("invalid"));
  assert.equal(invalid.status, 400);
  assert.deepEqual(calls, [
    "activate:student@example.org",
    "welcome:student@example.org",
  ]);
});

test("confirmation POST accepts null origin for same-origin requests", async () => {
  const handlers = createNewsletterConfirmationHandlers(
    confirmationDependencies()
  );

  const response = await handlers.POST(
    confirmationPostRequest("signed-token", {
      origin: "null",
      "sec-fetch-site": "same-origin",
    })
  );

  assert.equal(response.status, 200);
});

test("confirmation endpoint rejects unsafe requests and fails on service outage", async (t) => {
  await t.test("cross-site request", async () => {
    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies()
    );
    const response = await handlers.POST(
      confirmationPostRequest("signed-token", {
        origin: "https://attacker.example",
        "sec-fetch-site": "cross-site",
      })
    );
    assert.equal(response.status, 403);
  });

  await t.test("contact service outage", async () => {
    const originalConsoleError = console.error;
    console.error = () => {};
    try {
      let welcomed = false;
      const handlers = createNewsletterConfirmationHandlers(
        confirmationDependencies({
          activateContact: async () => {
            throw new Error("Resend unavailable");
          },
          sendWelcomeEmail: async () => {
            welcomed = true;
          },
        })
      );
      const response = await handlers.POST(confirmationPostRequest());
      assert.equal(response.status, 503);
      assert.equal(welcomed, false);
    } finally {
      console.error = originalConsoleError;
    }
  });
});

test("a consumed confirmation is indistinguishable from an invalid token", async () => {
  let claimed = false;
  let activations = 0;
  const handlers = createNewsletterConfirmationHandlers(
    confirmationDependencies({
      verifyToken: (token) =>
        token === "signed-token" || token === "other-valid-token"
          ? "student@example.org"
          : null,
      claimToken: async (token) => {
        if (token === "other-valid-token") return "invalid";
        if (claimed) return "used";
        claimed = true;
        return "claimed";
      },
      activateContact: async () => {
        activations += 1;
      },
    })
  );

  const first = await handlers.POST(confirmationPostRequest());
  const replay = await handlers.POST(confirmationPostRequest());
  const invalid = await handlers.POST(
    confirmationPostRequest("other-valid-token")
  );

  assert.equal(first.status, 200);
  assert.equal(replay.status, 400);
  assert.equal(invalid.status, 400);
  assert.equal(await replay.text(), await invalid.text());
  assert.equal(activations, 1);
});

test("concurrent confirmation requests can activate the contact only once", async () => {
  let claimed = false;
  let activations = 0;
  const handlers = createNewsletterConfirmationHandlers(
    confirmationDependencies({
      claimToken: async () => {
        if (claimed) return "used";
        claimed = true;
        return "claimed";
      },
      activateContact: async () => {
        activations += 1;
        await Promise.resolve();
      },
    })
  );

  const responses = await Promise.all([
    handlers.POST(confirmationPostRequest()),
    handlers.POST(confirmationPostRequest()),
  ]);
  assert.deepEqual(
    responses.map((response) => response.status).sort(),
    [200, 400]
  );
  assert.equal(activations, 1);
});

test("a failed contact activation consumes the token and requires fresh consent", async () => {
  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    let claimed = false;
    let activations = 0;
    const deliveryStates: string[] = [];
    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies({
        claimToken: async () => {
          if (claimed) return "used";
          claimed = true;
          return "claimed";
        },
        activateContact: async () => {
          activations += 1;
          throw new Error("ambiguous Resend failure");
        },
        recordDelivery: async (_token, status) => {
          deliveryStates.push(status);
        },
      })
    );

    const failed = await handlers.POST(confirmationPostRequest());
    const replay = await handlers.POST(confirmationPostRequest());
    assert.equal(failed.status, 503);
    assert.match(await failed.text(), /new confirmation link/i);
    assert.equal(replay.status, 400);
    assert.equal(activations, 1);
    assert.deepEqual(deliveryStates, ["failed"]);
  } finally {
    console.error = originalConsoleError;
  }
});

test("welcome-email failure never reopens the consumed activation token", async () => {
  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    let claimed = false;
    let activations = 0;
    const deliveryStates: string[] = [];
    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies({
        claimToken: async () => {
          if (claimed) return "used";
          claimed = true;
          return "claimed";
        },
        activateContact: async () => {
          activations += 1;
        },
        recordDelivery: async (_token, status) => {
          deliveryStates.push(status);
        },
        sendWelcomeEmail: async () => {
          throw new Error("welcome unavailable");
        },
      })
    );

    const confirmed = await handlers.POST(confirmationPostRequest());
    const replay = await handlers.POST(confirmationPostRequest());
    assert.equal(confirmed.status, 200);
    assert.equal(replay.status, 400);
    assert.equal(activations, 1);
    assert.deepEqual(deliveryStates, ["succeeded"]);
  } finally {
    console.error = originalConsoleError;
  }
});
