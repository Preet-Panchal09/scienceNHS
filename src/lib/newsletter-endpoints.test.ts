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
  return new Request(
    "https://www.centergrovesciencenhs.org/api/newsletter/subscribe",
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://www.centergrovesciencenhs.org",
        ...headers,
      },
      body: JSON.stringify(body),
    }
  );
}

function subscribeDependencies(
  overrides: Partial<NewsletterSubscribeDependencies> = {}
): NewsletterSubscribeDependencies {
  return {
    getRequestIdentity: () => "203.0.113.8",
    consumeRateLimit: async () => ({
      allowed: true,
      retryAfterSeconds: 0,
    }),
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
  return new Request(
    "https://www.centergrovesciencenhs.org/api/newsletter/confirm",
    {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        origin: "https://www.centergrovesciencenhs.org",
        ...headers,
      },
      body: new URLSearchParams({ token }),
    }
  );
}

function getLocation(response: Response): string {
  return response.headers.get("location") ?? "";
}

test(
  "signup endpoint sends only a confirmation email before consent",
  async () => {
    const calls: string[] = [];

    const handler = createNewsletterSubscribeHandler(
      subscribeDependencies({
        consumeRateLimit: async (identity, email) => {
          calls.push(`rate:${identity}:${email}`);
          return {
            allowed: true,
            retryAfterSeconds: 0,
          };
        },
        createConfirmationToken: (email) => {
          calls.push(`token:${email}`);

          return {
            token: "signed-token",
            expiresAt: 123_456,
          };
        },
        registerConfirmationToken: async (token, expiresAt) => {
          calls.push(`register:${token}:${expiresAt}`);
        },
        sendConfirmationEmail: async (email, confirmationUrl) => {
          calls.push(
            `confirmation:${email}:${confirmationUrl}`
          );
        },
      })
    );

    const response = await handler(
      signupRequest({
        email: " Student@Example.org ",
      })
    );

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
  }
);

test(
  "confirmation GET redirects to the confirmation page",
  async () => {
    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies()
    );

    const response = await handlers.GET(
      new Request(
        "https://www.centergrovesciencenhs.org/api/newsletter/confirm?token=signed-token"
      )
    );

    assert.equal(response.status, 302);

    assert.match(
      getLocation(response),
      /newsletter\/confirm\?token=signed-token/
    );
  }
);

test(
  "confirmation POST activates the contact after a valid token",
  async () => {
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

    const response = await handlers.POST(
      confirmationPostRequest()
    );

    assert.equal(response.status, 302);

    const location = decodeURIComponent(
      getLocation(response)
    );

    assert.match(location, /status=success/);

    assert.deepEqual(calls, [
      "activate:student@example.org",
      "welcome:student@example.org",
    ]);
  }
);

test(
  "invalid tokens redirect to an error page",
  async () => {
    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies()
    );

    const response = await handlers.POST(
      confirmationPostRequest("invalid")
    );

    assert.equal(response.status, 302);

    assert.match(
      getLocation(response),
      /status=error/
    );
  }
);

test(
  "confirmation POST accepts a null origin for same-origin requests",
  async () => {
    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies()
    );

    const response = await handlers.POST(
      confirmationPostRequest("signed-token", {
        origin: "null",
        "sec-fetch-site": "same-origin",
      })
    );

    assert.equal(response.status, 302);

    assert.match(
      getLocation(response),
      /status=success/
    );
  }
);

test(
  "cross-site confirmation requests redirect with an error",
  async () => {
    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies()
    );

    const response = await handlers.POST(
      confirmationPostRequest("signed-token", {
        origin: "https://attacker.example",
        "sec-fetch-site": "cross-site",
      })
    );

    assert.equal(response.status, 302);

    assert.match(
      getLocation(response),
      /status=error/
    );
  }
);

test(
  "contact activation failures redirect with an error",
  async () => {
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

      const response = await handlers.POST(
        confirmationPostRequest()
      );

      assert.equal(response.status, 302);

      assert.match(
        getLocation(response),
        /status=error/
      );

      assert.equal(welcomed, false);
    } finally {
      console.error = originalConsoleError;
    }
  }
);

test(
  "a consumed confirmation token cannot activate twice",
  async () => {
    let claimed = false;
    let activations = 0;

    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies({
        claimToken: async () => {
          if (claimed) {
            return "used";
          }

          claimed = true;

          return "claimed";
        },
        activateContact: async () => {
          activations += 1;
        },
      })
    );

    const first = await handlers.POST(
      confirmationPostRequest()
    );

    const second = await handlers.POST(
      confirmationPostRequest()
    );

    assert.equal(first.status, 302);
    assert.equal(second.status, 302);

    assert.match(
      getLocation(first),
      /status=success/
    );

    assert.match(
      getLocation(second),
      /status=error/
    );

    assert.equal(activations, 1);
  }
);

test(
  "concurrent confirmation requests activate only once",
  async () => {
    let claimed = false;
    let activations = 0;

    const handlers = createNewsletterConfirmationHandlers(
      confirmationDependencies({
        claimToken: async () => {
          if (claimed) {
            return "used";
          }

          claimed = true;

          return "claimed";
        },
        activateContact: async () => {
          activations += 1;
        },
      })
    );

    const responses = await Promise.all([
      handlers.POST(confirmationPostRequest()),
      handlers.POST(confirmationPostRequest()),
    ]);

    const locations = responses.map((response) =>
      getLocation(response)
    );

    assert.equal(activations, 1);

    assert.ok(
      locations.some((location) =>
        location.includes("status=success")
      )
    );

    assert.ok(
      locations.some((location) =>
        location.includes("status=error")
      )
    );
  }
);

test(
  "welcome email failure never reopens the token",
  async () => {
    const originalConsoleError = console.error;
    console.error = () => {};

    try {
      let claimed = false;
      let activations = 0;

      const handlers = createNewsletterConfirmationHandlers(
        confirmationDependencies({
          claimToken: async () => {
            if (claimed) {
              return "used";
            }

            claimed = true;

            return "claimed";
          },
          activateContact: async () => {
            activations += 1;
          },
          sendWelcomeEmail: async () => {
            throw new Error("welcome unavailable");
          },
        })
      );

      const confirmed = await handlers.POST(
        confirmationPostRequest()
      );

      const replay = await handlers.POST(
        confirmationPostRequest()
      );

      assert.match(
        getLocation(confirmed),
        /status=success/
      );

      assert.match(
        getLocation(replay),
        /status=error/
      );

      assert.equal(activations, 1);
    } finally {
      console.error = originalConsoleError;
    }
  }
);