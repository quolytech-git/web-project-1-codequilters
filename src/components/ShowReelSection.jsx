import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SITE_META } from "../data/siteData";

export function ShowReelSection() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 809 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 809);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  // Smoothly scale the video frame from compact card to edge-to-edge full screen
  const videoWidth = useTransform(
    smoothProgress,
    [0.06, 0.85],
    isMobile ? ["82vw", "100vw"] : ["25vw", "100vw"]
  );
  const videoHeight = useTransform(
    smoothProgress,
    [0.06, 0.85],
    ["24vh", "100vh"]
  );
  const videoRadius = useTransform(smoothProgress, [0.06, 0.85], [14, 0]);
  const videoY = useTransform(smoothProgress, [0.06, 0.85], [isMobile ? 40 : 48, 0]);

  const titleOpacity = useTransform(smoothProgress, [0.02, 0.3], [1, 0]);
  const titleY = useTransform(smoothProgress, [0.02, 0.3], [0, -56]);
  const captionOpacity = useTransform(smoothProgress, [0.05, 0.72, 0.88], [1, 1, 0]);
  const bottomCaptionOpacity = useTransform(smoothProgress, [0, 0.14, 0.34], [1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="showreel-scroll-track"
      style={{
        position: "relative",
        height: "240vh",
        backgroundColor: "#ffffff",
        color: "#0d0d0d",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
        }}
      >
        {/* Top (Reel) Caption */}
        <motion.div
          style={{
            position: "absolute",
            top: "clamp(28px, 6vh, 64px)",
            zIndex: 5,
            opacity: captionOpacity,
          }}
          className="type-caption"
        >
          (Reel)
        </motion.div>

        {/* Center Intro Copy (fades out as video scales up) */}
        <motion.div
          style={{
            position: "absolute",
            top: "clamp(76px, 12vh, 130px)",
            zIndex: 4,
            textAlign: "center",
            maxWidth: "560px",
            paddingInline: "var(--gutter)",
            opacity: titleOpacity,
            y: titleY,
            pointerEvents: "none",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.45,
              color: "#0d0d0d",
              marginBottom: "30px",
            }}
          >
            From early-stage identity to scalable design systems — we partner across brand,
            product, and motion to deliver work that holds its weight.
          </p>
          <h2 className="type-h2-sans">
            Show{" "}
            <span className="type-h2-serif" style={{ fontWeight: 400 }}>
              Reel
            </span>
          </h2>
        </motion.div>

        {/* Expanding Full-Bleed Video Frame */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          <motion.div
            style={{
              width: videoWidth,
              height: videoHeight,
              y: videoY,
              borderRadius: videoRadius,
              overflow: "hidden",
              backgroundColor: "#11100f",
              willChange: "width, height, transform, border-radius",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.14)",
            }}
          >
            <video
              src={SITE_META.showReelVideo}
              autoPlay
              muted
              loop
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Bottom (Keep Scrolling) Indicator */}
        <motion.div
          style={{
            position: "absolute",
            bottom: "clamp(28px, 6vh, 64px)",
            zIndex: 5,
            opacity: bottomCaptionOpacity,
          }}
          className="type-caption"
        >
          (Keep Scrolling)
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 809px) {
          .showreel-scroll-track {
            height: 190vh !important;
          }
        }
      `}</style>
    </section>
  );
}
