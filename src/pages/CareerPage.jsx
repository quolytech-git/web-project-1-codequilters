import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "../components/Navbar";
import { StatsSection } from "../components/StatsSection";
import { FaqSection } from "../components/FaqSection";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { FORMA_EASE, Reveal } from "../components/Reveal";
import {
  ABOUT_ACTIVITIES,
  CAREER_BENEFITS,
  CAREER_JOBS,
  CAREER_STATS_ITEMS,
  SITE_META,
} from "../data/siteData";

export function CareerPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        {/* Career Hero */}
        <section style={{ paddingTop: "72px", paddingBottom: "64px" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ textAlign: "center", maxWidth: "720px", marginInline: "auto" }}>
                <div className="type-caption" style={{ marginBottom: "12px" }}>
                  (Career)
                </div>
                <h1 className="type-h2-sans" style={{ marginBottom: "14px" }}>
                  Craft Your Career
                  <br />
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    At Modus
                  </span>
                </h1>
                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.5,
                    color: "var(--text-dark-muted)",
                    maxWidth: "560px",
                    marginInline: "auto",
                  }}
                >
                  We’re a tight, remote-first team of designers, developers, and
                  strategists who believe digital products deserve obsessive detail. If
                  that sounds like your kind of obsession, we’d love to hear from you.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Job Cards Grid */}
        <section style={{ backgroundColor: "#f5f5f5", padding: "64px 0 96px" }}>
          <div className="container-fluid">
            <div className="career-jobs-grid">
              {CAREER_JOBS.map((job, idx) => (
                <motion.div
                  key={`${job.title}-${idx}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: idx * 0.06, ease: FORMA_EASE }}
                  whileHover={{ y: -5 }}
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "16px",
                    padding: "26px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "290px",
                    boxShadow: "0 2px 12px rgba(0, 0, 0, 0.03)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "22px",
                        fontSize: "14px",
                      }}
                    >
                      <span className="font-serif-italic" style={{ fontSize: "17px" }}>
                        {job.department}
                      </span>
                      <span
                        className="font-serif-italic"
                        style={{ color: "var(--accent-orange)", fontSize: "16px" }}
                      >
                        {job.deadline}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        fontSize: "12px",
                        color: "var(--text-dark-muted)",
                        marginBottom: "14px",
                      }}
                    >
                      <span>{job.workplace}</span>
                      <span>{job.type}</span>
                      <span>{job.level}</span>
                    </div>

                    <h6 className="type-h6" style={{ fontSize: "22px", marginBottom: "8px" }}>
                      {job.title}
                    </h6>

                    <div style={{ fontSize: "14px", color: "var(--text-dark-muted)" }}>
                      {job.salary}
                    </div>
                  </div>

                  <div style={{ marginTop: "24px" }}>
                    <Link
                      to="/contact"
                      className="forma-swap-btn"
                      style={{
                        backgroundColor: "#0d0d0d",
                        color: "#ffffff",
                        width: "100%",
                      }}
                    >
                      <span className="forma-swap-btn__viewport">
                        <span className="forma-swap-btn__track">
                          <span>Apply now</span>
                          <span aria-hidden="true">Apply now</span>
                        </span>
                      </span>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section style={{ backgroundColor: "#ffffff", padding: "96px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ marginBottom: "48px" }}>
                <div className="type-caption" style={{ marginBottom: "10px" }}>
                  (Benefits)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "10px" }}>
                  How we take care of{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    our people.
                  </span>
                </h2>
                <p style={{ fontSize: "17px", color: "var(--text-dark-muted)" }}>
                  Craft requires focus. Focus requires support. Here’s what you can expect
                  as part of our team.
                </p>
              </div>
            </Reveal>

            <div className="career-benefits-grid">
              {CAREER_BENEFITS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div
                    style={{
                      backgroundColor: "#f5f5f5",
                      borderRadius: "14px",
                      padding: "26px",
                      minHeight: "230px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <img src={item.icon} alt="" style={{ width: "36px", height: "36px" }} />
                    <div>
                      <h6 className="type-h6" style={{ fontSize: "20px", marginBottom: "8px" }}>
                        {item.title}
                      </h6>
                      <p style={{ fontSize: "14px", lineHeight: 1.5, color: "var(--text-dark-muted)" }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Life at Modus */}
        <section style={{ backgroundColor: "#f5f5f5", padding: "96px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ marginBottom: "40px" }}>
                <div className="type-caption" style={{ marginBottom: "10px" }}>
                  (Activities)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "10px" }}>
                  Life at{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Modus.
                  </span>
                </h2>
                <p style={{ fontSize: "17px", color: "var(--text-dark-muted)", maxWidth: "560px" }}>
                  We&apos;re a remote-first team, but distance doesn&apos;t mean
                  disconnection. Here&apos;s how we stay sharp, stay close, and keep the
                  craft honest.
                </p>
              </div>
            </Reveal>

            <div className="career-activities-grid">
              {ABOUT_ACTIVITIES.map((src) => (
                <div
                  key={src}
                  style={{ borderRadius: "12px", overflow: "hidden", height: "310px" }}
                >
                  <img
                    src={src}
                    alt="Studio Life"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <StatsSection items={CAREER_STATS_ITEMS} />
        <FaqSection />
        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .career-jobs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .career-benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .career-activities-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 14px;
        }
        @media (max-width: 1099px) {
          .career-jobs-grid,
          .career-benefits-grid,
          .career-activities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .career-jobs-grid,
          .career-benefits-grid,
          .career-activities-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
