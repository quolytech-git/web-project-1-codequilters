import React from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { PillButton } from "../components/PillButton";
import { Reveal } from "../components/Reveal";
import { PROJECTS, SITE_META } from "../data/siteData";

const SOCIAL_ICONS = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
    icon: "https://framerusercontent.com/images/cTVSWgFjxHdxR436XHL0QDAQmtA.png?width=96&height=96",
  },
  {
    name: "X",
    url: "https://x.com/",
    icon: "https://framerusercontent.com/images/im3o4qLd4SYwe0WfsILZdGPOg.png?width=96&height=96",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    icon: "https://framerusercontent.com/images/eAiyRZyldsNwuelhgQXfWvaeaY.png?width=96&height=96",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
    icon: "https://framerusercontent.com/images/QlTJT4QE8sfm5SIBvuigrREWZF4.png?width=96&height=96",
  },
];

const PROCESS_CARDS = [
  {
    num: "01",
    title: "Discovery & Strategy",
    desc: "We interviewed stakeholders and users, then benchmarked competitors to build a clear research foundation.",
    image:
      "https://framerusercontent.com/images/mES0jeun3D4b5NGDhrrnUrwlc.png?scale-down-to=512&width=1328&height=1176",
  },
  {
    num: "02",
    title: "Strategy & Architecture",
    desc: "We mapped user journeys, restructured the sitemap, and reduced core flows from 12 steps to 3.",
    image:
      "https://framerusercontent.com/images/oiypvgXG9Mix4hlWiicWGYbda8.png?scale-down-to=512&width=1328&height=1176",
  },
  {
    num: "03",
    title: "Brand & Visual Identity",
    desc: "We refined the color system, introduced a sharp typographic scale, and defined a visual language built around clarity.",
    image:
      "https://framerusercontent.com/images/CyFFbCCWVX4cIyMb53xW4CFI8Lg.png?scale-down-to=512&width=1328&height=1176",
  },
  {
    num: "04",
    title: "UI/UX Design",
    desc: "All 40+ screens were designed in Figma with a full component library, then tested and iterated over 3 rounds.",
    image:
      "https://framerusercontent.com/images/mES0jeun3D4b5NGDhrrnUrwlc.png?scale-down-to=512&width=1328&height=1176",
  },
  {
    num: "05",
    title: "Development",
    desc: "The marketing site and docs hub were built with custom CMS, scroll interactions, and SEO foundations.",
    image:
      "https://framerusercontent.com/images/vrxodhiJlBQExVZAP1m7fm2Gsw4.png?scale-down-to=512&width=1328&height=1176",
  },
  {
    num: "06",
    title: "Launch & Ongoing Support",
    desc: "We managed a staged rollout, reviewed post-launch analytics, and optimized further in a 2-week retainer sprint.",
    image:
      "https://framerusercontent.com/images/GR6HbeQBrtKTiroFh38noRwQmtY.png?scale-down-to=512&width=1328&height=1176",
  },
];

const IMPACT_CHARTS = [
  "https://framerusercontent.com/images/zpGbRokfr4quXXm1wgQERql8SY.png?scale-down-to=512&width=1328&height=1176",
  "https://framerusercontent.com/images/DhdOjsvu2cJoQQaZtVjEpoNmSg.png?scale-down-to=512&width=1328&height=1176",
  "https://framerusercontent.com/images/EBojhshBSFC8GHrTXdKosEA3FDE.png?scale-down-to=512&width=1328&height=1176",
  "https://framerusercontent.com/images/7bqX9cgNkqivSTtLxpHojzQT0OE.png?scale-down-to=512&width=2024&height=1176",
  "https://framerusercontent.com/images/oQcKZc44rl2qymbZ6uRIAaaJ10.png?scale-down-to=512&width=2024&height=1176",
];

export function WorkDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];
  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        <section style={{ paddingTop: "48px", paddingBottom: "72px" }}>
          <div className="container-fluid">
            <Reveal>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: "24px",
                  marginBottom: "32px",
                }}
              >
                <div style={{ maxWidth: "580px" }}>
                  <div className="type-caption" style={{ marginBottom: "10px" }}>
                    (Work Details)
                  </div>
                  <h2 className="type-h2-sans" style={{ marginBottom: "12px" }}>
                    {project.title}
                  </h2>
                  <p style={{ fontSize: "17px", lineHeight: 1.48, color: "var(--text-dark-muted)" }}>
                    {project.description}
                  </p>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  {SOCIAL_ICONS.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "999px",
                        border: "1px solid rgba(13,13,13,0.12)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img src={s.icon} alt={s.name} style={{ width: "20px", height: "20px" }} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Cover Image */}
            <Reveal delay={0.08}>
              <div
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  aspectRatio: "1352 / 780",
                  marginBottom: "32px",
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </Reveal>

            {/* 5-Column Metadata Strip */}
            <div className="work-meta-strip">
              <div>
                <div className="work-meta-label">(Industry)</div>
                <div className="work-meta-val">{project.industry}</div>
              </div>
              <div>
                <div className="work-meta-label">(Timeline)</div>
                <div className="work-meta-val">{project.timeline}</div>
              </div>
              <div>
                <div className="work-meta-label">(Read)</div>
                <div className="work-meta-val">{project.readTime}</div>
              </div>
              <div>
                <div className="work-meta-label">(Service)</div>
                <div className="work-meta-val">{project.serviceSummary}</div>
              </div>
              <div>
                <div className="work-meta-label">(Live Site)</div>
                <div className="work-meta-val" style={{ textDecoration: "underline" }}>
                  {project.liveUrl}
                </div>
              </div>
            </div>

            {/* Overview */}
            <div className="case-section">
              <div className="case-label">Overview</div>
              <div className="case-body">
                <h5 className="type-h5" style={{ marginBottom: "18px" }}>
                  {project.title} is a high-craft digital platform that turns complex
                  workflows into effortless experiences. Despite strong underlying
                  technology, the product needed unified branding, clearer onboarding,
                  and higher daily engagement.
                </h5>
                <h6 className="type-h6" style={{ fontSize: "20px", color: "var(--text-dark-muted)" }}>
                  We redesigned the entire experience — from information architecture and
                  visual identity to an interactive marketing site and design system built
                  for velocity.
                </h6>
              </div>
            </div>

            {/* Problem */}
            <div className="case-section">
              <div className="case-label">Problem</div>
              <div className="case-body">
                <h6 className="type-h6" style={{ marginBottom: "28px" }}>
                  The previous interface asked too much of its users. Powerful features
                  were buried, labels were inconsistent, and the first-run experience
                  churned users before they ever reached value.
                </h6>
                <div className="case-3-grid" style={{ marginBottom: "28px" }}>
                  <div className="case-point">
                    <span className="case-num">//01</span>
                    <h6>Onboarding that overwhelmed, not guided.</h6>
                  </div>
                  <div className="case-point">
                    <span className="case-num">//02</span>
                    <h6>Cluttered interfaces with no visual hierarchy.</h6>
                  </div>
                  <div className="case-point">
                    <span className="case-num">//03</span>
                    <h6>No design system, inconsistent UI.</h6>
                  </div>
                </div>
                <img
                  src="https://framerusercontent.com/images/8tgQXPGeA7dJNBcPJbFszGgjYQ.png?scale-down-to=1024&width=4116&height=2000"
                  alt="Problem audit"
                  style={{ width: "100%", borderRadius: "14px" }}
                />
              </div>
            </div>

            {/* Solution */}
            <div className="case-section">
              <div className="case-label">Solution</div>
              <div className="case-body">
                <h6 className="type-h6" style={{ marginBottom: "28px" }}>
                  We redesigned the experience around three principles: reduce, reveal,
                  and reuse. Every screen was audited, simplified, and rebuilt inside a
                  new tokenized system.
                </h6>
                <div className="case-3-grid" style={{ marginBottom: "28px" }}>
                  <div className="case-point">
                    <span className="case-num">//01</span>
                    <h6>A guided, step-based onboarding with progressive disclosure.</h6>
                  </div>
                  <div className="case-point">
                    <span className="case-num">//02</span>
                    <h6>A redesigned interface with clear hierarchy and card layout.</h6>
                  </div>
                  <div className="case-point">
                    <span className="case-num">//03</span>
                    <h6>A design system — 140+ components, tokenized and Figma-native.</h6>
                  </div>
                </div>
                <img
                  src="https://framerusercontent.com/images/ZBVHEfqBLDulMVfWmGxSABCaA2g.png?scale-down-to=1024&width=4112&height=2000"
                  alt="Solution UI"
                  style={{ width: "100%", borderRadius: "14px" }}
                />
              </div>
            </div>

            {/* Process */}
            <div className="case-section">
              <div className="case-label">Process</div>
              <div className="case-body">
                <h5 className="type-h5" style={{ marginBottom: "28px" }}>
                  Our six-stage working process, applied to {project.title}.
                </h5>
                <div className="case-3-grid">
                  {PROCESS_CARDS.map((card) => (
                    <div
                      key={card.num}
                      style={{
                        backgroundColor: "#f5f5f5",
                        borderRadius: "12px",
                        padding: "16px",
                      }}
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        style={{
                          width: "100%",
                          borderRadius: "8px",
                          aspectRatio: "1.12",
                          objectFit: "cover",
                          marginBottom: "14px",
                        }}
                      />
                      <div style={{ fontSize: "12px", fontWeight: 600, opacity: 0.6 }}>
                        {card.num}
                      </div>
                      <div style={{ fontSize: "17px", fontWeight: 600, margin: "4px 0 6px" }}>
                        {card.title}
                      </div>
                      <p style={{ fontSize: "13px", lineHeight: 1.45, color: "var(--text-dark-muted)" }}>
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Design System */}
            <div className="case-section">
              <div className="case-label">Design System</div>
              <div className="case-body">
                <h5 className="type-h5" style={{ marginBottom: "24px" }}>
                  We delivered a tokenized design system connecting product UI to the
                  marketing site — colors, typography, spacing, and states governed by a
                  single source of truth.
                </h5>
                <img
                  src="https://framerusercontent.com/images/ZFb1YA3WnJVYAbTe6YebPq35Rs.png?scale-down-to=1024&width=4112&height=2000"
                  alt="Design system"
                  style={{ width: "100%", borderRadius: "14px" }}
                />
              </div>
            </div>

            {/* Measurable Impact */}
            <div className="case-section">
              <div className="case-label">Measurable impact.</div>
              <div className="case-body">
                <h5 className="type-h5" style={{ marginBottom: "24px" }}>
                  The redesign didn&apos;t just look better — it performed better.
                </h5>
                <div className="case-3-grid" style={{ marginBottom: "14px" }}>
                  {IMPACT_CHARTS.slice(0, 3).map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt="Impact metric"
                      style={{ width: "100%", borderRadius: "12px" }}
                    />
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  {IMPACT_CHARTS.slice(3, 5).map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt="Impact chart"
                      style={{ width: "100%", borderRadius: "12px" }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="case-section">
              <div className="case-label">Testimonials</div>
              <div
                className="case-body"
                style={{
                  backgroundColor: "#f5f5f5",
                  borderRadius: "14px",
                  padding: "32px",
                  display: "grid",
                  gridTemplateColumns: "1.4fr 0.7fr",
                  gap: "24px",
                  alignItems: "center",
                }}
              >
                <div>
                  <h6 className="type-h6" style={{ fontSize: "22px", marginBottom: "18px" }}>
                    &ldquo;Working with Modus Studio transformed our website completely.
                    The new design not only looks incredible but also improved our user
                    engagement significantly.&rdquo;
                  </h6>
                  <div style={{ fontWeight: 600 }}>Claire Bennett</div>
                  <div style={{ fontSize: "13px", color: "var(--text-dark-muted)" }}>
                    Founder @ Solara
                  </div>
                </div>
                <img
                  src="https://framerusercontent.com/images/HzP5DlZnEBPCbhs439FFiFyjMXk.png?scale-down-to=512&width=1848&height=1848"
                  alt="Claire Bennett"
                  style={{ width: "100%", borderRadius: "12px" }}
                />
              </div>
            </div>

            {/* Related Projects */}
            <div style={{ marginTop: "80px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: "20px",
                  marginBottom: "32px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div className="type-caption" style={{ marginBottom: "8px" }}>
                    (Other Projects)
                  </div>
                  <h2 className="type-h2-sans">
                    Related{" "}
                    <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                      Projects
                    </span>
                  </h2>
                </div>
                <PillButton to="/work" variant="dark">
                  See Our Projects
                </PillButton>
              </div>

              <div className="case-2-grid">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/work/${item.slug}`}
                    style={{ display: "block" }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: "100%",
                        aspectRatio: "1.38",
                        objectFit: "cover",
                        borderRadius: "14px",
                        marginBottom: "14px",
                      }}
                    />
                    <h6 className="type-h6" style={{ fontSize: "22px", marginBottom: "6px" }}>
                      {item.title}
                    </h6>
                    <p style={{ fontSize: "14px", color: "var(--text-dark-muted)" }}>
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .work-meta-strip {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
          padding: 24px 0;
          border-top: 1px solid rgba(13, 13, 13, 0.1);
          border-bottom: 1px solid rgba(13, 13, 13, 0.1);
          margin-bottom: 64px;
        }
        .work-meta-label {
          font-size: 13px;
          color: var(--text-dark-muted);
          margin-bottom: 6px;
        }
        .work-meta-val {
          font-size: 15px;
          font-weight: 500;
        }
        .case-section {
          display: grid;
          grid-template-columns: 0.35fr 1fr;
          gap: 28px;
          padding-block: 44px;
          border-bottom: 1px solid rgba(13, 13, 13, 0.08);
        }
        .case-label {
          font-size: 15px;
          font-weight: 600;
          color: #0d0d0d;
        }
        .case-3-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }
        .case-2-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .case-point {
          background-color: #f5f5f5;
          padding: 20px;
          border-radius: 12px;
        }
        .case-num {
          font-family: var(--font-mono);
          font-size: 12px;
          opacity: 0.55;
          display: block;
          margin-bottom: 10px;
        }
        .case-point h6 {
          font-size: 16px;
          font-weight: 500;
          line-height: 1.4;
        }
        @media (max-width: 960px) {
          .work-meta-strip {
            grid-template-columns: repeat(2, 1fr);
          }
          .case-section {
            grid-template-columns: 1fr;
          }
          .case-3-grid,
          .case-2-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
