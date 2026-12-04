import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROJECTS } from "../data/siteData";
import { PlusIcon } from "./Icons";
import { PillButton } from "./PillButton";
import { FORMA_EASE, Reveal } from "./Reveal";

function PortfolioCard({ project, aspect = "1.36" }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: FORMA_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", flexDirection: "column" }}
    >
      <Link
        to={`/work/${project.slug}`}
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        <div
          style={{
            borderRadius: "14px",
            overflow: "hidden",
            aspectRatio: aspect,
            backgroundColor: "#141414",
            marginBottom: "18px",
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: hovered ? "scale(1.045)" : "scale(1)",
              transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "13px",
            color: "rgba(255, 255, 255, 0.68)",
            marginBottom: "10px",
          }}
        >
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h4 className="type-h4" style={{ color: "#ffffff", marginBottom: "12px" }}>
          {project.title}
        </h4>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.48,
            color: "rgba(255, 255, 255, 0.64)",
            maxWidth: "490px",
            marginBottom: "24px",
          }}
        >
          {project.description}
        </p>

        <div>
          <span style={{ pointerEvents: "none" }}>
            <PillButton variant="white" isCardHovered={hovered}>
              View All Work
            </PillButton>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function PortfolioSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const rightColParallax = useTransform(scrollYProgress, [0, 1], [32, -36]);

  const leftProjects = PROJECTS.slice(0, 3);
  const rightProjects = PROJECTS.slice(3, 5);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        backgroundColor: "#0d0d0d",
        color: "#ffffff",
        paddingTop: "96px",
        paddingBottom: "120px",
      }}
    >
      <div className="container-fluid">
        {/* Section Header */}
        <Reveal>
          <div className="portfolio-header">
            <div>
              <div className="type-caption" style={{ marginBottom: "14px", color: "#ffffff" }}>
                (Portfolio)
              </div>
              <h2 className="type-h2-sans">
                Projects Built with
                <br />
                <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                  Obsession.
                </span>
              </h2>
            </div>

            <div className="portfolio-header-right">
              <PlusIcon size={14} className="portfolio-plus" />
              <PlusIcon size={14} className="portfolio-plus" />
              <PillButton to="/work" variant="white">
                View All Work
              </PillButton>
            </div>
          </div>
        </Reveal>

        {/* Staggered 2-Column Asymmetric Grid */}
        <div className="portfolio-stagger-grid">
          <div className="portfolio-col-left">
            {leftProjects.map((project) => (
              <PortfolioCard key={project.slug} project={project} aspect="1.34" />
            ))}
          </div>

          <motion.div className="portfolio-col-right" style={{ y: rightColParallax }}>
            {rightProjects.map((project) => (
              <PortfolioCard key={project.slug} project={project} aspect="1.06" />
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        .portfolio-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 56px;
          flex-wrap: wrap;
        }
        .portfolio-header-right {
          display: flex;
          align-items: center;
          gap: clamp(32px, 12vw, 220px);
        }
        .portfolio-stagger-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 40px;
          align-items: start;
        }
        .portfolio-col-left {
          display: flex;
          flex-direction: column;
          gap: 100px;
        }
        .portfolio-col-right {
          display: flex;
          flex-direction: column;
          gap: 100px;
          padding-top: 290px;
        }
        @media (max-width: 960px) {
          .portfolio-stagger-grid {
            grid-template-columns: 1fr;
            gap: 64px;
          }
          .portfolio-col-left,
          .portfolio-col-right {
            gap: 64px;
            padding-top: 0;
          }
          .portfolio-plus {
            display: none;
          }
          .portfolio-header-right {
            gap: 16px;
          }
        }
      `}</style>
    </section>
  );
}
