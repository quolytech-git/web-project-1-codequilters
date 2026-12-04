import React, { useEffect, useState } from "react";
import { SHOWCASE_PLATFORMS, SITE_META } from "../data/siteData";
import { Reveal } from "./Reveal";

function ShowcaseFlipCard({ item }) {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let intervalId;
    const timeoutId = setTimeout(() => {
      setFlipped((f) => !f);
      intervalId = setInterval(() => {
        setFlipped((f) => !f);
      }, 5200);
    }, item.delay * 1800);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [item.delay]);

  const showAlt = hovered ? !flipped : flipped;

  const CardFace = ({ back = false }) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: back ? "rotateY(180deg)" : "none",
        borderRadius: "12px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        backgroundColor: "#090909",
        backgroundImage: `url(${SITE_META.showcaseDotBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        padding: "24px",
      }}
    >
      <img
        src={item.logo}
        alt={item.name}
        style={{
          maxHeight: "28px",
          width: "auto",
          objectFit: "contain",
        }}
      />
      <span
        style={{
          fontSize: "13px",
          color: "rgba(255, 255, 255, 0.56)",
        }}
      >
        {item.stat}
      </span>
    </div>
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        perspective: "1100px",
        height: "196px",
        width: "100%",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateY(${showAlt ? 180 : 0}deg)`,
          transition: "transform 0.95s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <CardFace />
        <CardFace back />
      </div>
    </div>
  );
}

export function ShowcaseSection() {
  return (
    <section
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        paddingTop: "92px",
        paddingBottom: "96px",
      }}
    >
      <div className="container-fluid">
        <Reveal>
          <div
            style={{
              textAlign: "center",
              maxWidth: "700px",
              marginInline: "auto",
              marginBottom: "64px",
            }}
          >
            <div className="type-caption" style={{ marginBottom: "14px" }}>
              (Showcase)
            </div>
            <h2 className="type-h2-sans" style={{ marginBottom: "14px" }}>
              Seen on Platforms That
              <br />
              <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                Celebrate Craft.
              </span>
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.45,
                color: "rgba(255, 255, 255, 0.64)",
                maxWidth: "520px",
                marginInline: "auto",
              }}
            >
              A selection of communities where our work has been featured, showcased, and
              made available for other creators.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="showcase-grid">
            {SHOWCASE_PLATFORMS.map((item) => (
              <ShowcaseFlipCard key={item.name} item={item} />
            ))}
          </div>
        </Reveal>
      </div>

      <style>{`
        .showcase-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        @media (max-width: 1099px) {
          .showcase-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 560px) {
          .showcase-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
