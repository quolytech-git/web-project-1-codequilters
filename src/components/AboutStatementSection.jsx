import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ABOUT_POPUP_IMAGES } from "../data/siteData";
import { FORMA_EASE, Reveal } from "./Reveal";

const KEYWORDS = [
  { key: "digital", label: "digital studio" },
  { key: "brands", label: "brands," },
  { key: "products", label: "products," },
  { key: "motion", label: "motion." },
];

export function AboutStatementSection() {
  const [activeKey, setActiveKey] = useState(null);

  const KeywordSpan = ({ id, children }) => {
    const isActive = activeKey === id;
    return (
      <span
        onMouseEnter={() => setActiveKey(id)}
        onMouseLeave={() => setActiveKey(null)}
        onClick={() => setActiveKey((prev) => (prev === id ? null : id))}
        className="font-serif-italic about-keyword"
        style={{
          display: "inline-block",
          padding: isActive ? "2px 18px 4px" : "2px 6px 4px",
          borderRadius: "12px",
          backgroundColor: isActive ? "#0d0d0d" : "transparent",
          color: isActive ? "#ffffff" : "#0d0d0d",
          cursor: "pointer",
          transition:
            "background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s ease, padding 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {children}
      </span>
    );
  };

  return (
    <section
      style={{
        backgroundColor: "#f5f5f5",
        color: "#0d0d0d",
        paddingTop: "145px",
        paddingBottom: "160px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="container"
        style={{
          position: "relative",
          maxWidth: "1340px",
        }}
      >
        {/* 4 Floating Tilted Corner Cards when hovering any keyword */}
        <AnimatePresence>
          {activeKey && (
            <div className="about-popup-layer" aria-hidden="true">
              {ABOUT_POPUP_IMAGES.map((card, index) => (
                <motion.div
                  key={`${activeKey}-${card.id}`}
                  initial={{ opacity: 0, scale: 0.55, rotate: card.rotate * 0.4 }}
                  animate={{ opacity: 1, scale: 1, rotate: card.rotate }}
                  exit={{ opacity: 0, scale: 0.65, rotate: card.rotate * 0.5 }}
                  transition={{
                    type: "spring",
                    stiffness: 290,
                    damping: 22,
                    delay: index * 0.035,
                  }}
                  className={`about-popup-card about-popup-card--${card.id}`}
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "18px",
                    }}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        <Reveal>
          <div
            style={{
              textAlign: "center",
              position: "relative",
              zIndex: 4,
              maxWidth: "820px",
              marginInline: "auto",
            }}
          >
            <div
              className="type-caption"
              style={{ marginBottom: "56px", color: "#0d0d0d" }}
            >
              (About Us)
            </div>

            <div className="about-statement-text">
              <div>
                <span className="about-muted">Modus is a </span>
                <KeywordSpan id="digital">{KEYWORDS[0].label}</KeywordSpan>
                <span className="about-muted"> that</span>
              </div>
              <div>
                <span className="about-muted">designs </span>
                <KeywordSpan id="brands">{KEYWORDS[1].label}</KeywordSpan>
                <span className="about-muted"> builds</span>
              </div>
              <div>
                <KeywordSpan id="products">{KEYWORDS[2].label}</KeywordSpan>
                <span className="about-muted"> and engineers</span>
              </div>
              <div>
                <KeywordSpan id="motion">{KEYWORDS[3].label}</KeywordSpan>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <style>{`
        .about-statement-text {
          font-size: clamp(32px, 4.44vw, 64px);
          font-weight: 500;
          line-height: 1.25;
          letter-spacing: -0.015em;
          user-select: none;
        }
        .about-muted {
          color: #777777;
        }
        .about-popup-layer {
          position: absolute;
          inset: -44px 0px;
          pointer-events: none;
          z-index: 6;
        }
        .about-popup-card {
          position: absolute;
          width: clamp(120px, 13vw, 180px);
          height: clamp(120px, 13vw, 180px);
          border-radius: 18px;
          box-shadow: 0 26px 64px rgba(0, 0, 0, 0.24);
          background-color: #11100f;
          overflow: hidden;
        }
        .about-popup-card--tl { top: 0%; left: 1%; }
        .about-popup-card--tr { top: 0%; right: 1%; }
        .about-popup-card--bl { bottom: -4%; left: 2%; }
        .about-popup-card--br { bottom: -4%; right: 2%; }

        @media (max-width: 809px) {
          .about-popup-card {
            width: 92px;
            height: 92px;
          }
          .about-popup-card--tl { top: -8%; left: 4%; }
          .about-popup-card--tr { top: -8%; right: 4%; }
          .about-popup-card--bl { bottom: -10%; left: 4%; }
          .about-popup-card--br { bottom: -10%; right: 4%; }
        }
      `}</style>
    </section>
  );
}
