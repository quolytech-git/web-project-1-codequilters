import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BRAND_CARDS } from "../data/siteData";
import { PlusIcon } from "./Icons";
import { FORMA_EASE, Reveal } from "./Reveal";

function FlipBrandCard({ brand }) {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let intervalId;
    const timeoutId = setTimeout(() => {
      setFlipped((f) => !f);
      intervalId = setInterval(() => {
        setFlipped((f) => !f);
      }, 4600);
    }, brand.delay * 1600);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [brand.delay]);

  const showBack = hovered ? !flipped : flipped;

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: FORMA_EASE }}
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
          transform: `rotateY(${showBack ? 180 : 0}deg)`,
          transition: "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            backgroundColor: "#f5f5f5",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <img
            src={brand.front}
            alt={brand.name}
            style={{
              maxHeight: "34px",
              width: "auto",
              objectFit: "contain",
              opacity: 0.9,
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            backgroundColor: "#f3f4f6",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <img
            src={brand.back}
            alt={brand.name}
            style={{
              maxHeight: "34px",
              width: "auto",
              objectFit: "contain",
              opacity: 0.9,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function BrandsSection() {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        color: "#0d0d0d",
        paddingTop: "68px",
        paddingBottom: "76px",
      }}
    >
      <div className="container-fluid">
        <Reveal y={20}>
          <div
            className="brands-header-row"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              marginBottom: "38px",
            }}
          >
            <span className="type-caption">(Brands)</span>
            <PlusIcon size={13} className="brands-plus" />
            <span className="type-caption">20+ Across The World</span>
            <PlusIcon size={13} className="brands-plus" />
            <span className="type-caption">@2025-2026</span>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={28}>
          <div className="brands-grid">
            {BRAND_CARDS.map((brand) => (
              <FlipBrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        </Reveal>
      </div>

      <style>{`
        .brands-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 10px;
        }
        @media (max-width: 1199px) {
          .brands-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 809px) {
          .brands-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .brands-plus {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
