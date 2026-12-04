import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "../components/Navbar";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { PillButton } from "../components/PillButton";
import { FORMA_EASE, Reveal } from "../components/Reveal";
import { PROJECTS, WORK_STRIP_IMAGES } from "../data/siteData";

export function WorkPage() {
  const stripLoop = [...WORK_STRIP_IMAGES, ...WORK_STRIP_IMAGES];

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        {/* Work Hero */}
        <section style={{ paddingTop: "68px", paddingBottom: "48px" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ textAlign: "center", maxWidth: "740px", marginInline: "auto" }}>
                <h2 className="type-h2-sans" style={{ marginBottom: "14px" }}>
                  Projects Built With
                  <br />
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Obsession.
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.48,
                    color: "var(--text-dark-muted)",
                    maxWidth: "460px",
                    marginInline: "auto",
                    marginBottom: "28px",
                  }}
                >
                  We’re not for everyone. We’re for teams who want it made right — the
                  first time, with soul.
                </p>

                <PillButton
                  variant="dark"
                  direction="down"
                  onClick={() => {
                    document
                      .getElementById("work")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  See Our Projects
                </PillButton>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Continuous Horizontal Scrolling Strip */}
        <section style={{ paddingBottom: "84px", overflow: "hidden" }}>
          <div className="work-strip-wrapper" style={{ overflow: "hidden" }}>
            <div className="work-strip-track">
              {stripLoop.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  style={{
                    width: "300px",
                    height: "300px",
                    borderRadius: "14px",
                    overflow: "hidden",
                    marginRight: "14px",
                    flexShrink: 0,
                    backgroundColor: "#f3f4f6",
                  }}
                >
                  <img
                    src={src}
                    alt="Modus Studio Showcase"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2-Column 6-Project Grid */}
        <section id="work" style={{ paddingBottom: "110px" }}>
          <div className="container-fluid">
            <div className="work-grid-2">
              {PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.72,
                    delay: (idx % 2) * 0.08,
                    ease: FORMA_EASE,
                  }}
                >
                  <Link
                    to={`/work/${project.slug}`}
                    className="work-card-link"
                    style={{ display: "block" }}
                  >
                    <div
                      style={{
                        borderRadius: "14px",
                        overflow: "hidden",
                        aspectRatio: "1352 / 960",
                        marginBottom: "16px",
                        backgroundColor: "#f3f4f6",
                      }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="work-card-img"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                    </div>

                    <h6
                      className="type-h6"
                      style={{ fontSize: "24px", marginBottom: "8px", color: "#0d0d0d" }}
                    >
                      {project.title}
                    </h6>

                    <p
                      style={{
                        fontSize: "15px",
                        lineHeight: 1.48,
                        color: "var(--text-dark-muted)",
                        marginBottom: "14px",
                      }}
                    >
                      {project.description}
                    </p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {project.tags.map((tag, tagIdx) => (
                        <span
                          key={`${tag}-${tagIdx}`}
                          style={{
                            padding: "6px 12px",
                            borderRadius: "999px",
                            backgroundColor: "#f3f4f6",
                            fontSize: "12px",
                            fontWeight: 500,
                            color: "#0d0d0d",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .work-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 44px 20px;
        }
        .work-card-link:hover .work-card-img {
          transform: scale(1.04);
        }
        @media (max-width: 809px) {
          .work-grid-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
