import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "../components/Navbar";
import { StatsSection } from "../components/StatsSection";
import { ServicesSection } from "../components/ServicesSection";
import { FaqSection } from "../components/FaqSection";
import { ContactSection } from "../components/ContactSection";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { PillButton } from "../components/PillButton";
import { FORMA_EASE, Reveal } from "../components/Reveal";
import { WORKING_PROCESS_STAGES } from "../data/siteData";

export function ServicePage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentStage = WORKING_PROCESS_STAGES[activeIdx];

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        {/* Hero */}
        <section style={{ backgroundColor: "#f5f5f5", padding: "72px 0 92px" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ textAlign: "center", maxWidth: "740px", marginInline: "auto" }}>
                <div className="type-caption" style={{ marginBottom: "12px" }}>
                  (Service)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "16px" }}>
                  Built For
                  <br />
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Speed, Clarity &amp; Craft.
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.48,
                    color: "var(--text-dark-muted)",
                    maxWidth: "560px",
                    marginInline: "auto",
                    marginBottom: "28px",
                  }}
                >
                  We partner with SaaS and product-led teams to design and build web
                  experiences that turn complex workflows into simple, intuitive journeys.
                </p>
                <PillButton
                  variant="dark"
                  direction="down"
                  onClick={() => {
                    document
                      .getElementById("service-01")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  See our service
                </PillButton>
              </div>
            </Reveal>
          </div>
        </section>

        <StatsSection />

        {/* Interactive Working Process */}
        <section
          style={{
            backgroundColor: "#000000",
            color: "#ffffff",
            padding: "96px 0",
          }}
        >
          <div className="container-fluid">
            <Reveal>
              <div className="type-caption" style={{ marginBottom: "14px" }}>
                (Working Process)
              </div>
              <h4
                className="type-h4"
                style={{
                  fontSize: "clamp(26px, 2.9vw, 42px)",
                  maxWidth: "960px",
                  marginBottom: "56px",
                }}
              >
                We work in six clear stages — from discovery and strategy to design,
                development, and post-launch support.
              </h4>
            </Reveal>

            <div className="process-interactive-grid">
              {/* Left Visual & Stage Details */}
              <div>
                <div
                  style={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    aspectRatio: "1",
                    maxHeight: "480px",
                    backgroundColor: "#11100f",
                    marginBottom: "24px",
                    position: "relative",
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentStage.id}
                      src={currentStage.image}
                      alt={currentStage.title}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: FORMA_EASE }}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </AnimatePresence>
                </div>

                <h6
                  className="type-h6"
                  style={{ color: "#ffffff", fontSize: "22px", marginBottom: "16px" }}
                >
                  {currentStage.description}
                </h6>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {currentStage.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "7px 14px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(255,255,255,0.08)",
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right 6-Stage Selector List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {WORKING_PROCESS_STAGES.map((stage, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      style={{
                        background: "none",
                        border: "none",
                        textAlign: "left",
                        cursor: "pointer",
                        padding: "8px 0",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                        color: active ? "#ffffff" : "rgba(255,255,255,0.34)",
                        transition: "color 0.3s ease, transform 0.3s ease",
                        transform: active ? "translateX(10px)" : "translateX(0px)",
                      }}
                    >
                      <span className="type-h2-serif" style={{ fontSize: "clamp(34px, 4.2vw, 58px)" }}>
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <ServicesSection showHeaderButton={false} rightCountLabel="(5 Services)" />
        <FaqSection />
        <ContactSection theme="dark" />
        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .process-interactive-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 960px) {
          .process-interactive-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
