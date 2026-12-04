import React from "react";
import { motion } from "framer-motion";
import { SERVICES, SERVICE_TAGS } from "../data/siteData";
import { PillButton, SwapButton } from "./PillButton";
import { FORMA_EASE, Reveal } from "./Reveal";

export function ServicesSection({ showHeaderButton = true, rightCountLabel = "" }) {
  return (
    <section
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        paddingTop: "92px",
        paddingBottom: "110px",
      }}
    >
      <div className="container-fluid">
        {/* Header Row */}
        <Reveal>
          <div className="services-header">
            <span className="type-caption">(Services)</span>

            <h2 className="type-h2-sans" style={{ textAlign: "center" }}>
              Services{" "}
              <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                We Offer.
              </span>
            </h2>

            <div className="services-header-right">
              {showHeaderButton ? (
                <PillButton to="/service" variant="white">
                  See All Services
                </PillButton>
              ) : (
                <span className="type-caption" style={{ color: "rgba(255,255,255,0.72)" }}>
                  {rightCountLabel || "(5 Services)"}
                </span>
              )}
            </div>
          </div>
        </Reveal>

        {/* 5 Sticky Stacking Cards */}
        <div className="services-stack-list">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.number}
              id={`service-${service.number}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.72, ease: FORMA_EASE }}
              className="service-sticky-card"
              style={{
                top: `calc(36px + ${idx * 16}px)`,
                zIndex: 10 + idx,
              }}
            >
              {/* Left Info Column */}
              <div className="service-card-left">
                <div
                  style={{
                    fontSize: "clamp(28px, 2.8vw, 40px)",
                    fontWeight: 500,
                    lineHeight: 1.1,
                    color: "#ffffff",
                  }}
                >
                  {service.number}
                </div>

                <div>
                  <h5 className="type-h5" style={{ color: "#ffffff", marginBottom: "10px" }}>
                    {service.title}
                  </h5>
                  <p
                    style={{
                      fontSize: "16px",
                      lineHeight: 1.5,
                      color: "rgba(255, 255, 255, 0.56)",
                      maxWidth: "450px",
                      marginBottom: "24px",
                    }}
                  >
                    {service.description}
                  </p>

                  {/* Deliverable Tags (Hidden on mobile per Forma spec) */}
                  <div className="service-tags-wrap">
                    {(service.tags || SERVICE_TAGS).map((tag) => (
                      <span key={tag} className="service-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <SwapButton to="/contact">Contact with us</SwapButton>
                  </div>
                </div>
              </div>

              {/* Right Visual Column */}
              <div className="service-card-right">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card-img"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .services-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 52px;
        }
        .services-stack-list {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .service-sticky-card {
          position: sticky;
          background-color: #11100f;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 18px;
          padding: 18px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          min-height: 550px;
          box-shadow: 0 -16px 40px rgba(0, 0, 0, 0.55);
        }
        .service-card-left {
          padding: 20px 26px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 32px;
        }
        .service-tags-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          max-width: 470px;
          margin-bottom: 28px;
        }
        .service-tag-pill {
          display: inline-flex;
          align-items: center;
          padding: 7px 14px;
          border-radius: 999px;
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.09);
          color: rgba(255, 255, 255, 0.88);
          font-size: 12px;
          font-weight: 500;
          line-height: 1;
          transition: border-color 0.25s ease, background-color 0.25s ease;
        }
        .service-sticky-card:hover .service-tag-pill {
          border-color: rgba(255, 255, 255, 0.18);
        }
        .service-sticky-card:hover .service-card-img {
          transform: scale(1.035);
        }
        .service-card-right {
          border-radius: 14px;
          overflow: hidden;
          background-color: #1a1917;
          min-height: 480px;
          max-height: 560px;
        }
        @media (max-width: 960px) {
          .services-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .service-sticky-card {
            position: relative;
            top: auto !important;
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .service-card-left {
            padding: 14px 8px;
          }
          .service-card-right {
            min-height: 300px;
            max-height: 360px;
          }
        }
        @media (max-width: 809px) {
          .service-tags-wrap {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
