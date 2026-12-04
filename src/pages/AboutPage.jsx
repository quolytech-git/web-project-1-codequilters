import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import heroVisorImg from "../assets/hero-visor.jpg";
import serviceBrandImg from "../assets/service-brand.jpg";
import serviceAppImg from "../assets/service-app.jpg";
import { Navbar } from "../components/Navbar";
import { BrandsSection } from "../components/BrandsSection";
import { StatsSection } from "../components/StatsSection";
import { ClientsWordSection } from "../components/ClientsWordSection";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { PillButton } from "../components/PillButton";
import { CountUpNumber, FORMA_EASE, Reveal } from "../components/Reveal";
import { ABOUT_ACTIVITIES, ABOUT_AWARDS, ABOUT_TEAM, SITE_META } from "../data/siteData";

const DIFFERENCE_ITEMS = [
  {
    title: "Research",
    desc: "Research-backed, not assumption-driven.",
    bg: "https://framerusercontent.com/images/y9vFVxPpiJm35PIBGyHrKaeg8A.png?scale-down-to=512&width=1328&height=1328",
    icon: "https://framerusercontent.com/images/7ji75CKHChWp25isSeEoIDds0A.png?width=192&height=192",
  },
  {
    title: "Prototype",
    desc: "We test early to catch friction before development.",
    bg: "https://framerusercontent.com/images/xGnnLwv3vq8q9PldJLTltqeS9U.png?scale-down-to=512&width=1328&height=1328",
    icon: "https://framerusercontent.com/images/H1UytXHwGZaMOM69jGdPDm06YfQ.png?width=192&height=192",
  },
  {
    title: "Systems",
    desc: "Tokenized, documented, and built for scale.",
    bg: "https://framerusercontent.com/images/1VfqdC97kjE68LmXK5dmfOAVdI.png?scale-down-to=512&width=1328&height=1328",
    icon: "https://framerusercontent.com/images/bAIJLW3k6XpsFyXYdk6nnT81Yw.png?width=192&height=192",
  },
  {
    title: "Unity",
    desc: "Consistent craft from wireframe to shipped product.",
    bg: "https://framerusercontent.com/images/VCpb4bfPjxZTzSSGw3ZvKwE04Qo.png?scale-down-to=512&width=1328&height=1328",
    icon: "https://framerusercontent.com/images/rdby7s00SrsqbcU7xc6anceunA.png?width=192&height=192",
  },
];

const VALUE_ITEMS = [
  {
    title: "Empathy",
    desc: "The easy path is rarely the right one. We sweat the small stuff because the small stuff is what users feel.",
    icon: "https://framerusercontent.com/images/Q6JxzQzEu4eDsDuH9fVynp0pQA.svg?width=32&height=32",
  },
  {
    title: "Clarity",
    desc: "We don't design to sound smart. We design so your users feel smart. Every flow, word, and screen removes friction.",
    icon: "https://framerusercontent.com/images/m0Qm13n1KLzSHvXkofaJ8OPZdE.svg?width=32&height=32",
  },
  {
    title: "Depth",
    desc: "Fewer projects, more obsession. We'd rather ship five exceptional products than fifty forgettable ones.",
    icon: "https://framerusercontent.com/images/KKGaTufhImiV6LUPrtbTJiFE0.svg?width=32&height=32",
  },
  {
    title: "Relation",
    desc: "We treat your product like it's ours — because when you win, we win. That's not a slogan. It's the model.",
    icon: "https://framerusercontent.com/images/OjxfkPxhmg4PQEOSC3ZkEV4zdv0.svg?width=32&height=32",
  },
];

export function AboutPage() {
  const [hoveredAward, setHoveredAward] = useState(0);

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        {/* About Hero */}
        <section
          style={{
            backgroundColor: "#f5f5f5",
            paddingTop: "68px",
            paddingBottom: "84px",
          }}
        >
          <div className="container-fluid">
            <Reveal>
              <div style={{ textAlign: "center", maxWidth: "920px", marginInline: "auto" }}>
                <div className="type-caption" style={{ marginBottom: "14px" }}>
                  (About Us)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "18px" }}>
                  Craft Over{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Convenience.
                  </span>
                  <br />
                  Depth Over{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Deliverables.
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: "18px",
                    lineHeight: 1.48,
                    color: "var(--text-dark-muted)",
                    maxWidth: "600px",
                    marginInline: "auto",
                    marginBottom: "30px",
                  }}
                >
                  We’re the studio behind products that feel inevitable — where brand, UX,
                  and code unite with obsessive precision. Not a factory. A workshop.
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "12px",
                    marginBottom: "48px",
                  }}
                >
                  <PillButton to="/service" variant="dark">
                    See Our Services
                  </PillButton>
                  <PillButton to="/work" variant="white">
                    View Our Work
                  </PillButton>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  maxWidth: "1120px",
                  marginInline: "auto",
                  aspectRatio: "16 / 10",
                }}
              >
                <img
                  src={SITE_META.studioBannerImage}
                  alt="Modus Studio team"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </Reveal>
          </div>
        </section>

        <BrandsSection />
        <StatsSection />

        {/* Origin Story Section */}
        <section style={{ backgroundColor: "#ffffff", padding: "90px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ marginBottom: "48px", maxWidth: "820px" }}>
                <div className="type-caption" style={{ marginBottom: "12px" }}>
                  (About Us)
                </div>
                <h2 className="type-h2-sans">
                  We Started Modus Studio To Turn Complex Ideas Into{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Simple Experiences
                  </span>
                </h2>
              </div>
            </Reveal>

            <div className="about-origin-grid">
              <Reveal>
                <div style={{ borderRadius: "14px", overflow: "hidden", aspectRatio: "1" }}>
                  <img
                    src={serviceBrandImg}
                    alt="Modus Studio workshop"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                  <h6 className="type-h6" style={{ color: "#0d0d0d" }}>
                    Modus Studio began with one designer, a noisy laptop, and a frustration
                    the industry quietly accepted: &ldquo;good enough.&rdquo;
                  </h6>

                  <div className="about-origin-metrics">
                    <div className="about-metric-box">
                      <div className="type-stat-num">
                        <CountUpNumber target={28} suffix="%" />
                      </div>
                      <p style={{ fontSize: "14px", color: "var(--text-dark-muted)" }}>
                        Average conversion lift delivered through research-backed UX,
                        refined design systems, and friction-free user journeys.
                      </p>
                    </div>
                    <div className="about-metric-box">
                      <div className="type-stat-num">
                        <CountUpNumber target={40} suffix="+" />
                      </div>
                      <p style={{ fontSize: "14px", color: "var(--text-dark-muted)" }}>
                        Design systems built to scale — tokenized, documented, and still
                        running in production across global products.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Founder Word */}
        <section style={{ backgroundColor: "#f5f5f5", padding: "96px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ marginBottom: "40px" }}>
                <div className="type-caption" style={{ marginBottom: "10px" }}>
                  (Founders Word)
                </div>
                <h2 className="type-h2-sans">
                  From{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    the founder.
                  </span>
                </h2>
              </div>
            </Reveal>

            <div className="about-founder-grid">
              <Reveal>
                <div style={{ borderRadius: "14px", overflow: "hidden", aspectRatio: "1" }}>
                  <img
                    src={SITE_META.founderPortrait}
                    alt="Julian Vance"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "14px",
                    padding: "36px",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "28px",
                  }}
                >
                  <div className="type-caption">(Founders Word)</div>
                  <h6 className="type-h6" style={{ fontSize: "clamp(22px, 2.1vw, 30px)" }}>
                    &ldquo;Good ideas don&apos;t fail because of the idea. They fail in
                    the execution. Modus Studio exists to fix that. We don&apos;t design
                    to impress — we design to make things work.&rdquo;
                  </h6>
                  <div>
                    <div style={{ fontSize: "16px", fontWeight: 600 }}>
                      Julian Vance
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--text-dark-muted)" }}>
                      Founder &amp; CEO, Modus Studio
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div
                style={{
                  marginTop: "24px",
                  borderRadius: "16px",
                  overflow: "hidden",
                  aspectRatio: "16 / 9",
                }}
              >
                <img
                  src={serviceAppImg || heroVisorImg}
                  alt="Modus Studio Workspace"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Difference */}
        <section style={{ backgroundColor: "#ffffff", padding: "96px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ marginBottom: "48px" }}>
                <div className="type-caption" style={{ marginBottom: "10px" }}>
                  (Why Choose Us)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "10px" }}>
                  The Modus{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Difference.
                  </span>
                </h2>
                <p style={{ fontSize: "17px", color: "var(--text-dark-muted)" }}>
                  Four things that change when you work with a studio obsessed by craft.
                </p>
              </div>
            </Reveal>

            <div className="about-4-grid">
              {DIFFERENCE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: FORMA_EASE }}
                  whileHover={{ y: -6 }}
                  style={{
                    position: "relative",
                    borderRadius: "14px",
                    overflow: "hidden",
                    minHeight: "320px",
                    padding: "28px",
                    color: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#0d0d0d",
                  }}
                >
                  <img
                    src={item.bg}
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: 0.72,
                    }}
                  />
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <img src={item.icon} alt="" style={{ width: "44px", height: "44px" }} />
                  </div>
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <h6 className="type-h6" style={{ color: "#ffffff", marginBottom: "6px" }}>
                      {item.title}
                    </h6>
                    <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.78)" }}>
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section style={{ backgroundColor: "#f5f5f5", padding: "96px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div style={{ marginBottom: "48px" }}>
                <div className="type-caption" style={{ marginBottom: "10px" }}>
                  (Values)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "10px" }}>
                  The beliefs{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    behind the builds.
                  </span>
                </h2>
                <p style={{ fontSize: "17px", color: "var(--text-dark-muted)" }}>
                  Four principles guide how we think, build, and show up — for clients
                  and for each other.
                </p>
              </div>
            </Reveal>

            <div className="about-4-grid">
              {VALUE_ITEMS.map((v, idx) => (
                <Reveal key={v.title} delay={idx * 0.06}>
                  <div
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "14px",
                      padding: "28px",
                      minHeight: "250px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <img src={v.icon} alt="" style={{ width: "30px", height: "30px" }} />
                    <div>
                      <div style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>
                        {v.title}
                      </div>
                      <p style={{ fontSize: "14px", lineHeight: 1.5, color: "var(--text-dark-muted)" }}>
                        {v.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section style={{ backgroundColor: "#ffffff", padding: "96px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: "24px",
                  marginBottom: "48px",
                }}
              >
                <div>
                  <div className="type-caption" style={{ marginBottom: "10px" }}>
                    (Team)
                  </div>
                  <h2 className="type-h2-sans" style={{ marginBottom: "10px" }}>
                    The makers behind{" "}
                    <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                      the craft.
                    </span>
                  </h2>
                  <p style={{ fontSize: "17px", color: "var(--text-dark-muted)", maxWidth: "520px" }}>
                    We hire slowly and intentionally. If your craft is sharp and your
                    standards are high, we&apos;d love to hear from you.
                  </p>
                </div>
                <PillButton to="/career" variant="dark">
                  Join Us Today
                </PillButton>
              </div>
            </Reveal>

            <div className="about-team-grid">
              {ABOUT_TEAM.map((member, idx) => (
                <Reveal key={member.name} delay={idx * 0.06}>
                  <div>
                    <div
                      style={{
                        borderRadius: "12px",
                        overflow: "hidden",
                        aspectRatio: "1328 / 1600",
                        marginBottom: "12px",
                        backgroundColor: "#f3f4f6",
                      }}
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ fontSize: "16px", fontWeight: 600 }}>{member.name}</div>
                    <div style={{ fontSize: "13px", color: "var(--text-dark-muted)" }}>
                      {member.role}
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
              <div style={{ marginBottom: "44px" }}>
                <div className="type-caption" style={{ marginBottom: "10px" }}>
                  (Activities)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "10px" }}>
                  Life at{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    Modus.
                  </span>
                </h2>
                <p style={{ fontSize: "17px", color: "var(--text-dark-muted)", maxWidth: "580px" }}>
                  We&apos;re a remote-first team, but distance doesn&apos;t mean
                  disconnection. Here&apos;s how we stay sharp, stay close, and keep the
                  craft honest.
                </p>
              </div>
            </Reveal>

            <div className="about-activities-grid">
              {ABOUT_ACTIVITIES.map((src, idx) => (
                <Reveal key={src} delay={idx * 0.06}>
                  <div style={{ borderRadius: "12px", overflow: "hidden", height: "320px" }}>
                    <img
                      src={src}
                      alt="Studio life"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Earned Recognition */}
        <section style={{ backgroundColor: "#ffffff", padding: "96px 0" }}>
          <div className="container-fluid">
            <Reveal>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: "24px",
                  marginBottom: "48px",
                }}
              >
                <div>
                  <div className="type-caption" style={{ marginBottom: "10px" }}>
                    (Awards)
                  </div>
                  <h2 className="type-h2-sans" style={{ marginBottom: "10px" }}>
                    Earned{" "}
                    <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                      Recognition.
                    </span>
                  </h2>
                  <p style={{ fontSize: "17px", color: "var(--text-dark-muted)" }}>
                    We don&apos;t enter awards for the shelves. But when the work gets
                    noticed, we&apos;re grateful.
                  </p>
                </div>
                <PillButton to="/work" variant="dark">
                  See Our Projects
                </PillButton>
              </div>
            </Reveal>

            <div className="about-awards-layout">
              <div>
                <div className="about-awards-head">
                  <span>Awards</span>
                  <span>Recognition</span>
                  <span style={{ textAlign: "right" }}>Year</span>
                </div>
                {ABOUT_AWARDS.map((item, idx) => {
                  const active = hoveredAward === idx;
                  return (
                    <div
                      key={item.award}
                      onMouseEnter={() => setHoveredAward(idx)}
                      className="about-award-row"
                      style={{
                        backgroundColor: active ? "#f5f5f5" : "transparent",
                      }}
                    >
                      <h6 className="type-h6" style={{ fontSize: "20px" }}>
                        {item.award}
                      </h6>
                      <h6
                        className="type-h6"
                        style={{ fontSize: "20px", color: "var(--text-dark-muted)" }}
                      >
                        {item.recognition}
                      </h6>
                      <h6
                        className="type-h6"
                        style={{ fontSize: "20px", textAlign: "right" }}
                      >
                        {item.year}
                      </h6>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  aspectRatio: "1",
                  backgroundColor: "#f3f4f6",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={ABOUT_AWARDS[hoveredAward].image}
                    src={ABOUT_AWARDS[hoveredAward].image}
                    alt={ABOUT_AWARDS[hoveredAward].award}
                    initial={{ opacity: 0.45, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.45, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: FORMA_EASE }}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        <ClientsWordSection />
        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .about-origin-grid,
        .about-founder-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 32px;
          align-items: stretch;
        }
        .about-origin-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .about-metric-box {
          background-color: #f5f5f5;
          border-radius: 12px;
          padding: 24px;
        }
        .about-4-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .about-team-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }
        .about-activities-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 14px;
        }
        .about-awards-layout {
          display: grid;
          grid-template-columns: 1.5fr 0.7fr;
          gap: 36px;
          align-items: start;
        }
        .about-awards-head,
        .about-award-row {
          display: grid;
          grid-template-columns: 1fr 1.3fr 0.6fr;
          padding: 18px 16px;
          border-bottom: 1px solid rgba(13, 13, 13, 0.1);
          align-items: center;
          transition: background-color 0.25s ease;
        }
        .about-awards-head {
          font-size: 13px;
          color: var(--text-dark-muted);
        }
        .about-award-row {
          cursor: pointer;
        }
        @media (max-width: 1099px) {
          .about-4-grid,
          .about-team-grid,
          .about-activities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .about-origin-grid,
          .about-founder-grid,
          .about-awards-layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .about-4-grid,
          .about-team-grid,
          .about-activities-grid,
          .about-origin-metrics {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
