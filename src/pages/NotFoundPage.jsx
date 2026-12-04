import React from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { PillButton } from "../components/PillButton";
import { Reveal } from "../components/Reveal";

export function NotFoundPage() {
  return (
    <div style={{ backgroundColor: "#f5f5f5", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        <section
          style={{
            minHeight: "76vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px var(--gutter)",
            textAlign: "center",
          }}
        >
          <Reveal>
            <div style={{ maxWidth: "560px" }}>
              <div className="type-caption" style={{ marginBottom: "16px" }}>
                (Error)
              </div>

              <div
                style={{
                  fontSize: "clamp(92px, 12vw, 148px)",
                  fontWeight: 500,
                  lineHeight: 0.9,
                  marginBottom: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                4<span className="font-serif-italic">0</span>4
              </div>

              <h2 className="type-h2-sans" style={{ marginBottom: "14px" }}>
                Page Not{" "}
                <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                  Found
                </span>
              </h2>

              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.5,
                  color: "var(--text-dark-muted)",
                  marginBottom: "28px",
                }}
              >
                The page you’re looking for was moved, renamed, or never existed in the
                first place. But the rest of the site is still exactly where it should be.
              </p>

              <PillButton to="/" variant="dark">
                Back to Home
              </PillButton>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
