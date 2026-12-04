import React from "react";
import { motion } from "framer-motion";
import { STATS_ITEMS } from "../data/siteData";
import { CountUpNumber, FORMA_EASE, Reveal } from "./Reveal";

export function StatsSection({ items = STATS_ITEMS }) {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        color: "#0d0d0d",
        paddingTop: "48px",
        paddingBottom: "110px",
      }}
    >
      <div className="container-fluid">
        {/* Centered Header */}
        <Reveal>
          <div
            style={{
              textAlign: "center",
              maxWidth: "560px",
              marginInline: "auto",
              marginBottom: "64px",
            }}
          >
            <div className="type-caption" style={{ marginBottom: "12px" }}>
              (Stats)
            </div>
            <h2 className="type-h2-sans" style={{ marginBottom: "14px" }}>
              The Modus{" "}
              <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                in figures.
              </span>
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.45,
                color: "var(--text-dark-muted)",
              }}
            >
              It’s dignified, fits the studio’s tone, and pairs perfectly with a short
              supporting sentence.
            </p>
          </div>
        </Reveal>

        {/* 4-Column Staircase Cards */}
        <div className="stats-staircase-grid">
          {items.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 38 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.72, delay: idx * 0.1, ease: FORMA_EASE }}
              whileHover={{ y: -6 }}
              className={`stats-card stats-card--step-${idx}`}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span style={{ fontSize: "15px", fontWeight: 500, color: "#0d0d0d" }}>
                  {stat.label}
                </span>
                <div className="stats-dots" aria-hidden="true">
                  {[1, 2, 3, 4].map((dotNum) => (
                    <span
                      key={dotNum}
                      className={`stats-dot ${dotNum <= stat.dots ? "stats-dot--active" : ""}`}
                    />
                  ))}
                </div>
              </div>

              <div className="type-stat-num" style={{ color: "#0d0d0d" }}>
                <CountUpNumber target={stat.value} suffix={stat.suffix} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .stats-staircase-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          align-items: start;
        }
        .stats-card {
          background-color: #f3f4f6;
          border-radius: 12px;
          padding: 24px;
          min-height: 290px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
        }
        .stats-card:hover {
          background-color: #eceef1;
          box-shadow: 0 12px 30px rgba(13, 13, 13, 0.05);
        }
        .stats-dots {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .stats-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background-color: rgba(13, 13, 13, 0.24);
          transition: background-color 0.28s ease, transform 0.28s ease;
        }
        .stats-dot--active {
          background-color: #0d0d0d;
        }
        .stats-card:hover .stats-dot--active {
          background-color: var(--accent-orange);
          transform: scale(1.2);
        }
        .stats-card--step-0 { margin-top: 0px; }
        .stats-card--step-1 { margin-top: 56px; }
        .stats-card--step-2 { margin-top: 112px; }
        .stats-card--step-3 { margin-top: 168px; }

        @media (max-width: 1099px) {
          .stats-staircase-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stats-card--step-0,
          .stats-card--step-1,
          .stats-card--step-2,
          .stats-card--step-3 {
            margin-top: 0px;
            min-height: 220px;
          }
        }
        @media (max-width: 809px) {
          .stats-dots {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
