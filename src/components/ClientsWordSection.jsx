import React from "react";
import { TESTIMONIALS } from "../data/siteData";
import { PlusIcon } from "./Icons";
import { Reveal } from "./Reveal";

function TestimonialCard({ item }) {
  return (
    <article
      style={{
        width: "420px",
        minHeight: "365px",
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        padding: "28px",
        marginRight: "14px",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#0d0d0d",
        boxShadow: "0 2px 10px rgba(13, 13, 13, 0.03)",
      }}
      className="testimonial-card"
    >
      {/* Top Row: Brand Logo + 5-dot Indicator */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "28px",
        }}
      >
        {item.logoType === "svg" ? (
          <img
            src={item.logo}
            alt={item.role}
            style={{
              height: "20px",
              width: "auto",
              objectFit: "contain",
              opacity: 0.45,
            }}
          />
        ) : (
          <span
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "rgba(13, 13, 13, 0.45)",
              fontStyle: item.logoStyle === "italic-script" ? "italic" : "normal",
              fontFamily:
                item.logoStyle === "serif" ? "var(--font-serif)" : "var(--font-sans)",
              letterSpacing: "-0.02em",
            }}
          >
            {item.logoText}
          </span>
        )}

        <div style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
          {[1, 2, 3, 4, 5].map((d) => (
            <span
              key={d}
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "999px",
                backgroundColor: d <= item.dots ? "#0d0d0d" : "rgba(13, 13, 13, 0.25)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Quote */}
      <h6
        className="type-h6"
        style={{
          color: "#0d0d0d",
          fontSize: "clamp(20px, 1.8vw, 25px)",
          lineHeight: 1.32,
          marginBottom: "32px",
        }}
      >
        {item.quote}
      </h6>

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <img
          src={item.avatar}
          alt={item.name}
          style={{
            width: "46px",
            height: "46px",
            borderRadius: "6px",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
        <div>
          <div style={{ fontSize: "15px", fontWeight: 500, color: "#0d0d0d" }}>
            {item.name}
          </div>
          <div style={{ fontSize: "13px", color: "var(--text-dark-muted)" }}>
            {item.role}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ClientsWordSection() {
  const loopItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      style={{
        backgroundColor: "#f5f5f5",
        color: "#0d0d0d",
        paddingTop: "104px",
        paddingBottom: "72px",
        overflow: "hidden",
      }}
    >
      <div className="container-fluid">
        <Reveal>
          <div
            className="clients-header-row"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              marginBottom: "64px",
            }}
          >
            <span className="type-caption">(QnA)</span>
            <PlusIcon size={13} className="clients-plus" />
            <h2 className="type-h2-sans" style={{ textAlign: "center" }}>
              Clients{" "}
              <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                Word
              </span>
            </h2>
            <PlusIcon size={13} className="clients-plus" />
            <span className="type-caption">01/05</span>
          </div>
        </Reveal>
      </div>

      {/* Continuous Horizontal Marquee (pauses cleanly on hover) */}
      <div
        className="marquee-wrapper"
        style={{
          width: "100%",
          overflow: "hidden",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
        }}
      >
        <div className="marquee-track">
          {loopItems.map((item, idx) => (
            <TestimonialCard key={`${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 809px) {
          .clients-plus {
            display: none;
          }
          .testimonial-card {
            width: 310px !important;
            min-height: 330px !important;
          }
        }
      `}</style>
    </section>
  );
}
