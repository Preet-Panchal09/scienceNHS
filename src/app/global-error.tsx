"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#fbf6f0",
          color: "#2c2422",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <main
          id="main-content"
          tabIndex={-1}
          style={{
            boxSizing: "border-box",
            display: "grid",
            minHeight: "100vh",
            placeItems: "center",
            padding: "2rem",
          }}
        >
          <div style={{ maxWidth: "40rem", borderLeft: "4px solid #b12232", paddingLeft: "1.5rem" }}>
            <p style={{ color: "#b12232", fontWeight: 700 }}>SCIENCE NHS</p>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2.25rem, 6vw, 4.5rem)", lineHeight: 1 }}>
              The site needs another moment.
            </h1>
            <p style={{ lineHeight: 1.7 }}>
              A temporary problem prevented the site from loading. Please try again.
            </p>
            <button
              type="button"
              onClick={reset}
              style={{
                border: 0,
                background: "#b12232",
                color: "white",
                cursor: "pointer",
                fontWeight: 700,
                padding: "0.8rem 1.1rem",
              }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
