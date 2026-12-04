import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE_META } from "../data/siteData";
import { ArrowDownIcon } from "./Icons";
import { Reveal } from "./Reveal";

const PAGE_LINKS_LEFT = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Service", to: "/service" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blogs", to: "/blog" },
];

const PAGE_LINKS_RIGHT = [
  { label: "Work Details", to: "/work/solara" },
  { label: "Blogs Details", to: "/blog/why-your-brand-system-needs-to-be-a-product" },
  { label: "Contact", to: "/contact" },
  { label: "Career", to: "/career" },
  { label: "404", to: "/404" },
];

export function Footer() {
  const location = useLocation();
  const [deckRequested, setDeckRequested] = useState(false);

  return (
    <footer
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        borderTop: "1px solid rgba(255, 255, 255, 0.12)",
        paddingTop: "72px",
      }}
    >
      <div className="container-fluid">
        {/* Top 3 Column Groups */}
        <Reveal>
          <div className="footer-top-grid">
            {/* Group 1: All Pages */}
            <div>
              <h6 className="type-h6-serif" style={{ marginBottom: "22px" }}>
                All Pages
              </h6>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 32px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {PAGE_LINKS_LEFT.map((item) => {
                    const active = location.pathname === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="footer-nav-link"
                        style={{
                          textDecoration: active ? "underline" : "none",
                          textUnderlineOffset: "5px",
                        }}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {PAGE_LINKS_RIGHT.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="footer-nav-link"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Group 2: Social */}
            <div>
              <h6 className="type-h6-serif" style={{ marginBottom: "22px" }}>
                Social
              </h6>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-nav-link"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-nav-link"
                >
                  Facebook
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-nav-link"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setDeckRequested(true);
                    setTimeout(() => setDeckRequested(false), 3000);
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "#ffffff",
                  }}
                >
                  <span>
                    {deckRequested ? "Deck Ready — Contact for PDF" : "Company Deck"}
                  </span>
                  <span
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(255, 255, 255, 0.16)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ArrowDownIcon size={12} />
                  </span>
                </button>
              </div>
            </div>

            {/* Group 3: Contact */}
            <div className="footer-contact-col">
              <h6 className="type-h6-serif" style={{ marginBottom: "22px" }}>
                Contact
              </h6>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "rgba(255, 255, 255, 0.56)",
                      marginBottom: "4px",
                    }}
                  >
                    Contact
                  </div>
                  <a
                    href={`tel:${SITE_META.footerPhone}`}
                    className="footer-nav-link"
                    style={{ fontWeight: 500 }}
                  >
                    {SITE_META.footerPhone}
                  </a>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "rgba(255, 255, 255, 0.56)",
                      marginBottom: "4px",
                    }}
                  >
                    Email
                  </div>
                  <a
                    href={`mailto:${SITE_META.footerEmail}`}
                    className="footer-nav-link"
                    style={{ fontWeight: 500 }}
                  >
                    {SITE_META.footerEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Middle Location Row */}
        <Reveal delay={0.1}>
          <div className="footer-location-row">
            <div style={{ maxWidth: "360px" }}>
              <h6 className="type-h6-serif" style={{ marginBottom: "14px" }}>
                Location
              </h6>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.5,
                  color: "rgba(255, 255, 255, 0.68)",
                }}
              >
                Modus Studio operates from two locations — USA and UK — collaborating
                with teams worldwide.
              </p>
            </div>

            <div className="footer-location-cards">
              <div className="footer-loc-card">
                <img
                  src={SITE_META.mapPinIcon}
                  alt="USA Location"
                  style={{ width: "26px", height: "26px", borderRadius: "999px" }}
                />
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 600, marginBottom: "6px" }}>
                    USA
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.45,
                      color: "rgba(255, 255, 255, 0.66)",
                      marginBottom: "8px",
                    }}
                  >
                    1910 Thomes Ave, Cheyenne, WY USA 82001
                  </p>
                  <a
                    href="tel:+1 (307) 655-6679"
                    style={{ fontSize: "13px", fontWeight: 600 }}
                  >
                    +1 (307) 655-6679
                  </a>
                </div>
              </div>

              <div className="footer-loc-card">
                <img
                  src={SITE_META.mapPinIcon}
                  alt="UK Location"
                  style={{ width: "26px", height: "26px", borderRadius: "999px" }}
                />
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 600, marginBottom: "6px" }}>
                    UK
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.45,
                      color: "rgba(255, 255, 255, 0.66)",
                      marginBottom: "8px",
                    }}
                  >
                    1910 High Street, Oxford, Oxfordshire, UK OX1 4DF
                  </p>
                  <a
                    href="tel:+44 1865 556 679"
                    style={{ fontSize: "13px", fontWeight: 600 }}
                  >
                    +44 (1865) 556-679
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Giant Split Wordmark: Modus Studio */}
        <Reveal delay={0.12}>
          <div className="footer-giant-wordmark">
            <span className="type-footer-wordmark-sans">Modus</span>
            <span className="type-footer-wordmark-serif">Studio</span>
          </div>
        </Reveal>
      </div>

      {/* Bottom Legal Bar — Copyright crediting CodeQuilters & QuolyTech */}
      <div
        style={{
          backgroundColor: "#11100f",
          padding: "18px var(--gutter)",
          marginTop: "24px",
        }}
      >
        <div
          className="container-fluid footer-legal-bar"
          style={{ paddingInline: 0 }}
        >
          <span>
            © 2026, Modus Studio. Crafted by{" "}
            <a
              href={SITE_META.codequiltersUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-nav-link"
              style={{ fontSize: "13px", textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              CodeQuilters
            </a>{" "}
            ×{" "}
            <a
              href={SITE_META.quolytechUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-nav-link"
              style={{ fontSize: "13px", textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              QuolyTech
            </a>{" "}
            | All Rights Reserved.
          </span>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
            <Link to="/terms" className="footer-nav-link">
              Terms &amp; Condition
            </Link>
            <span style={{ opacity: 0.4 }}>•</span>
            <Link to="/privacy" className="footer-nav-link">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-top-grid {
          display: grid;
          grid-template-columns: 1.25fr 1fr 0.85fr;
          gap: 40px;
          margin-bottom: 92px;
        }
        .footer-contact-col {
          justify-self: end;
        }
        .footer-nav-link {
          font-size: 15px;
          font-weight: 500;
          color: #ffffff;
          transition: color 0.25s ease;
        }
        .footer-nav-link:hover {
          color: var(--accent-orange);
        }
        .footer-location-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 36px;
          margin-bottom: 44px;
        }
        .footer-location-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          width: min(760px, 100%);
        }
        .footer-loc-card {
          background-color: #11100f;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .footer-giant-wordmark {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          padding-top: 24px;
        }
        .footer-legal-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.78);
        }
        @media (max-width: 960px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr;
          }
          .footer-contact-col {
            justify-self: start;
          }
          .footer-location-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
        @media (max-width: 640px) {
          .footer-top-grid {
            grid-template-columns: 1fr;
            gap: 32px;
            margin-bottom: 56px;
          }
          .footer-location-cards {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          .footer-loc-card {
            padding: 14px;
            flex-direction: column;
            gap: 8px;
          }
          .footer-legal-bar {
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
