import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_GRID_ITEMS, SITE_META } from "../data/siteData";
import { PlusIcon } from "./Icons";
import { PillButton } from "./PillButton";
import { FORMA_EASE } from "./Reveal";

const STUDIO_CHARS = ["S", "T", "U", "D", "I", "O", "™"];

export function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.42, 1.54]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", "-48px"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const plusRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={heroRef}
      style={{
        position: "relative",
        minHeight: "100svh",
        width: "100%",
        backgroundColor: "#000000",
        color: "#ffffff",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: "104px",
        paddingBottom: "38px",
      }}
    >
      {/* Full-bleed Parallax Hero Portrait */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y: bgY,
          scale: bgScale,
          willChange: "transform",
          pointerEvents: "none",
        }}
      >
        <picture>
          <source media="(max-width: 809px)" srcSet={SITE_META.heroMobileImage} />
          <img
            src={SITE_META.heroDesktopImage}
            alt="Futuristic 3D bust wearing glowing burnt-orange visor"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 40%",
            }}
          />
        </picture>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.06) 40%, rgba(0,0,0,0.38) 82%, rgba(0,0,0,0.62) 100%)",
          }}
        />
      </motion.div>

      <div style={{ height: "28px", position: "relative", zIndex: 2 }} />

      {/* Middle Alternating 2x5 Visor Grid */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, position: "relative", zIndex: 3 }}
        className="container-fluid"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: FORMA_EASE }}
          className="hero-visor-grid"
        >
          {HERO_GRID_ITEMS.map((item, idx) =>
            item.type === "plus" ? (
              <motion.span
                key={`plus-${idx}`}
                style={{ rotate: plusRotate }}
                className={`hero-grid-cell hero-grid-plus ${idx % 5 === 4 ? "is-end" : idx % 5 === 0 ? "is-start" : "is-mid"}`}
              >
                <PlusIcon size={13} />
              </motion.span>
            ) : (
              <span
                key={`label-${idx}`}
                className={`hero-grid-cell type-micro ${idx % 5 === 4 ? "is-end" : idx % 5 === 0 ? "is-start" : "is-mid"}`}
                style={{ color: "#ffffff" }}
              >
                {item.text}
              </span>
            )
          )}
        </motion.div>
      </motion.div>

      {/* Bottom Display Typography & CTA */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, position: "relative", zIndex: 3 }}
        className="container-fluid"
      >
        {/* Row 1: FORMA + Contact with us */}
        <div className="hero-bottom-row1">
          <div style={{ overflow: "hidden" }}>
            <motion.h1
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: FORMA_EASE }}
              className="type-hero-forma"
              style={{ margin: 0 }}
            >
              MODUS
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: FORMA_EASE }}
            className="hero-cta-wrap"
          >
            <PillButton to="/contact" variant="white">
              Contact with us
            </PillButton>
          </motion.div>
        </div>

        {/* Row 2: Tagline + STUDIO™ */}
        <div className="hero-bottom-row2">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: FORMA_EASE }}
            className="type-lead hero-tagline"
          >
            {SITE_META.tagline}
          </motion.p>

          <div
            className="type-hero-studio hero-studio-word"
            aria-label="STUDIO™"
            style={{ display: "inline-flex", alignItems: "flex-start" }}
          >
            {STUDIO_CHARS.map((ch, idx) => (
              <span
                key={idx}
                style={{
                  display: "inline-block",
                  overflow: "hidden",
                  verticalAlign: "top",
                }}
              >
                <motion.span
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.16 + idx * 0.05,
                    ease: FORMA_EASE,
                  }}
                  style={{
                    display: "inline-block",
                    fontSize: ch === "™" ? "0.42em" : "1em",
                    lineHeight: ch === "™" ? "1.1em" : "0.8em",
                    marginLeft: ch === "™" ? "4px" : "0px",
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <style>{`
        .hero-visor-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          row-gap: 44px;
          align-items: center;
          width: 100%;
          margin-block: 36px;
        }
        .hero-grid-cell {
          display: inline-flex;
          align-items: center;
        }
        .hero-grid-cell.is-start {
          justify-content: flex-start;
        }
        .hero-grid-cell.is-mid {
          justify-content: center;
        }
        .hero-grid-cell.is-end {
          justify-content: flex-end;
        }
        .hero-bottom-row1 {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 24px;
        }
        .hero-cta-wrap {
          padding-bottom: 10px;
          flex-shrink: 0;
        }
        .hero-bottom-row2 {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
        }
        .hero-tagline {
          max-width: 340px;
          color: rgba(255, 255, 255, 0.92);
        }
        @media (max-width: 960px) {
          .hero-bottom-row1 {
            flex-direction: column;
            align-items: flex-start;
            gap: 18px;
          }
          .hero-bottom-row2 {
            flex-direction: column-reverse;
            align-items: flex-start;
            gap: 20px;
          }
          .hero-studio-word {
            align-self: flex-end;
          }
        }
        @media (max-width: 809px) {
          .hero-visor-grid {
            row-gap: 22px;
            font-size: 11px;
          }
        }
      `}</style>
    </section>
  );
}
