import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "../components/Navbar";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { SwapButton } from "../components/PillButton";
import { FORMA_EASE, Reveal } from "../components/Reveal";
import { PRICING_BY_TAB, PRICING_TABS } from "../data/siteData";

export function PricingPage() {
  const [activeTab, setActiveTab] = useState(PRICING_TABS[0]);
  const tiers = PRICING_BY_TAB[activeTab];

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        <section style={{ paddingTop: "56px", paddingBottom: "96px" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ textAlign: "center", maxWidth: "720px", marginInline: "auto" }}>
                <div className="type-caption" style={{ marginBottom: "12px" }}>
                  (Pricing)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "14px" }}>
                  Simple,
                  <br />
                  Transparent{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Pricing.
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.48,
                    color: "var(--text-dark-muted)",
                    maxWidth: "440px",
                    marginInline: "auto",
                    marginBottom: "38px",
                  }}
                >
                  Personalize your plan for custom solutions according to your business
                  needs.
                </p>

                {/* 5 Interactive Segmented Pill Tabs */}
                <div
                  style={{
                    display: "inline-flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "4px",
                    padding: "4px",
                    borderRadius: "999px",
                    backgroundColor: "#f3f4f6",
                    marginBottom: "48px",
                  }}
                >
                  {PRICING_TABS.map((tab) => {
                    const active = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        style={{
                          position: "relative",
                          padding: "11px 22px",
                          borderRadius: "999px",
                          border: "none",
                          backgroundColor: "transparent",
                          color: active ? "#ffffff" : "#0d0d0d",
                          fontSize: "14px",
                          fontWeight: 500,
                          cursor: "pointer",
                          transition: "color 0.25s ease",
                        }}
                      >
                        {active && (
                          <motion.span
                            layoutId="pricing-tab-bg"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            style={{
                              position: "absolute",
                              inset: 0,
                              borderRadius: "999px",
                              backgroundColor: "#0d0d0d",
                              zIndex: 0,
                            }}
                          />
                        )}
                        <span style={{ position: "relative", zIndex: 1 }}>{tab}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* 3 Dark Pricing Cards with Warm Bottom Radial Glow */}
            <div className="pricing-cards-grid">
              {tiers.map((tier, idx) => (
                <motion.div
                  key={`${activeTab}-${tier.name}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: FORMA_EASE }}
                  style={{
                    borderRadius: "18px",
                    padding: "30px",
                    color: "#ffffff",
                    background:
                      "radial-gradient(125% 75% at 50% 108%, rgba(212, 134, 84, 0.85) 0%, rgba(114, 62, 34, 0.48) 40%, rgba(10, 10, 10, 0) 76%), #060606",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "520px",
                  }}
                >
                  <div>
                    <h6 className="type-h6" style={{ color: "#ffffff", fontSize: "22px", marginBottom: "18px" }}>
                      {tier.name}
                    </h6>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "16px",
                      }}
                    >
                      <span
                        className="font-serif-italic"
                        style={{ fontSize: "52px", lineHeight: 1 }}
                      >
                        {tier.price}
                      </span>
                      <div
                        style={{
                          fontSize: "12px",
                          lineHeight: 1.3,
                          color: "rgba(255,255,255,0.68)",
                        }}
                      >
                        <div>{tier.periodA}</div>
                        <div>{tier.periodB}</div>
                      </div>
                    </div>

                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: 1.45,
                        color: "rgba(255,255,255,0.72)",
                        marginBottom: "24px",
                      }}
                    >
                      {tier.desc}
                    </p>

                    <SwapButton to="/contact" className="pricing-cta-full">
                      Get Started
                    </SwapButton>

                    <div
                      style={{
                        marginTop: "28px",
                        marginBottom: "14px",
                        fontSize: "13px",
                        fontWeight: 600,
                      }}
                    >
                      What’s Included:
                    </div>

                    <ul
                      style={{
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                      }}
                    >
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            fontSize: "14px",
                            color: "rgba(255,255,255,0.9)",
                          }}
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            style={{ flexShrink: 0 }}
                          >
                            <path
                              d="M3.2 8.4L6.4 11.6L12.8 4.8"
                              stroke="#ffffff"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .pricing-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .pricing-cta-full {
          width: 100%;
        }
        @media (max-width: 960px) {
          .pricing-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
