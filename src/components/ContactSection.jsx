import React, { useState } from "react";
import { motion } from "framer-motion";
import { SITE_META } from "../data/siteData";
import { PillButton } from "./PillButton";
import { FORMA_EASE, Reveal } from "./Reveal";

const BUDGET_OPTIONS = [
  "Less than $1k",
  "$2k-3k",
  "$5k-10k",
  "$10k-12k",
  "$12k-15k",
  "More than $15k",
];

const SERVICE_OPTIONS = [
  "Branding",
  "UX/UI Design",
  "Web Design",
  "Webflow & Framer",
  "App Design",
  "SaaS Design",
  "MVP Development",
];

export function ContactSection({ theme = "dark" }) {
  const isLight = theme === "light";
  const [selectedBudget, setSelectedBudget] = useState("Less than $1k");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    whatsapp: "",
    service: "",
    about: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      style={{
        position: "relative",
        backgroundColor: isLight ? "#f5f5f5" : "#000000",
        color: isLight ? "#0d0d0d" : "#ffffff",
        paddingTop: isLight ? "52px" : "96px",
        paddingBottom: "96px",
        overflow: "hidden",
      }}
    >
      {/* Dark Grid Atmospheric Texture (Home dark mode) */}
      {!isLight && (
        <img
          src={SITE_META.contactBgImage}
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.72,
            pointerEvents: "none",
          }}
        />
      )}

      <div className="container-fluid" style={{ position: "relative", zIndex: 2 }}>
        <div className="contact-split-grid">
          {/* Left Column */}
          <Reveal>
            <div className="contact-left-col">
              <div>
                {isLight && (
                  <div className="type-caption" style={{ marginBottom: "14px" }}>
                    (Contact)
                  </div>
                )}

                <h2 className="type-h2-sans" style={{ marginBottom: "28px" }}>
                  Start your project
                  <br />
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    with Modus Studio.
                  </span>
                </h2>

                {!isLight && (
                  <>
                    <h5
                      className="type-h5"
                      style={{ fontSize: "24px", marginBottom: "10px" }}
                    >
                      Book a Discovery Call
                    </h5>
                    <p
                      style={{
                        fontSize: "15px",
                        lineHeight: 1.5,
                        color: "rgba(255, 255, 255, 0.65)",
                        maxWidth: "430px",
                        marginBottom: "28px",
                      }}
                    >
                      We’ll talk through your vision, your timeline, and how Modus Studio
                      can shape it into something real — no pitch decks, no pressure.
                    </p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "20px",
                        marginBottom: "48px",
                      }}
                    >
                      <PillButton to="/contact" variant="white">
                        Book a Free Call
                      </PillButton>

                      <a
                        href={`mailto:${SITE_META.email}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <img
                          src={SITE_META.emailCircleIcon}
                          alt="Email"
                          style={{ width: "44px", height: "44px", borderRadius: "999px" }}
                        />
                        <div>
                          <div
                            style={{
                              fontSize: "12px",
                              color: "rgba(255, 255, 255, 0.56)",
                            }}
                          >
                            Prefer to write instead?
                          </div>
                          <div style={{ fontSize: "14px", fontWeight: 500 }}>
                            {SITE_META.email}
                          </div>
                        </div>
                      </a>
                    </div>
                  </>
                )}
              </div>

              {/* Founder Badge */}
              <div>
                <div style={{ marginBottom: isLight ? "44px" : "0px" }}>
                  <img
                    src={SITE_META.founderPortrait}
                    alt="Julian Vance"
                    style={{
                      width: "124px",
                      height: "124px",
                      borderRadius: "10px",
                      objectFit: "cover",
                      marginBottom: "14px",
                    }}
                  />
                  <div style={{ fontSize: "17px", fontWeight: 500 }}>
                    Julian Vance
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: isLight
                        ? "var(--text-dark-muted)"
                        : "rgba(255, 255, 255, 0.56)",
                    }}
                  >
                    Founder at Modus Studio
                  </div>
                </div>

                {/* Light Contact Page Testimonial */}
                {isLight && (
                  <div
                    style={{
                      paddingTop: "12px",
                      maxWidth: "460px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "16px",
                      }}
                    >
                      <div style={{ display: "flex", gap: "3px", color: "#ff5722" }}>
                        {"★★★★★".split("").map((star, idx) => (
                          <span key={idx} style={{ fontSize: "19px" }}>
                            {star}
                          </span>
                        ))}
                      </div>
                      <span
                        style={{
                          fontSize: "16px",
                          fontWeight: 600,
                          letterSpacing: "-0.02em",
                          color: "#0d0d0d",
                        }}
                      >
                        solara
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "15px",
                        lineHeight: 1.5,
                        color: "#0d0d0d",
                        marginBottom: "10px",
                      }}
                    >
                      &ldquo;Working with Modus Studio transformed our website
                      completely. The new design not only looks incredible but also
                      improved our user engagement significantly.&rdquo;
                    </p>
                    <div style={{ fontSize: "13px", color: "var(--text-dark-muted)" }}>
                      Claire Bennett — Founder @ Solara
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Project Form */}
          <Reveal delay={0.1}>
            <div
              className="contact-form-panel"
              style={{
                backgroundColor: isLight ? "transparent" : "rgba(255, 255, 255, 0.04)",
                border: isLight ? "none" : "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "16px",
                padding: isLight ? "0px" : "36px",
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: FORMA_EASE }}
                  style={{
                    padding: "48px 28px",
                    borderRadius: "14px",
                    backgroundColor: isLight ? "#ffffff" : "rgba(255,255,255,0.06)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "999px",
                      backgroundColor: "var(--accent-orange)",
                      color: "#ffffff",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "22px",
                      marginBottom: "16px",
                    }}
                  >
                    ✓
                  </div>
                  <h5 className="type-h5" style={{ marginBottom: "10px" }}>
                    Message Received!
                  </h5>
                  <p
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.5,
                      opacity: 0.78,
                      maxWidth: "380px",
                      marginInline: "auto",
                      marginBottom: "24px",
                    }}
                  >
                    Thanks {formState.name}. Our team will respond to{" "}
                    {formState.email} within 24 hours.
                  </p>
                  <PillButton
                    variant={isLight ? "dark" : "white"}
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: "",
                        email: "",
                        whatsapp: "",
                        service: "",
                        about: "",
                      });
                    }}
                  >
                    Send Another Inquiry
                  </PillButton>
                </motion.div>
              ) : (
                <form
                  id={`project-inquiry-form-${theme}`}
                  name={`project-inquiry-form-${theme}`}
                  onSubmit={handleSubmit}
                  className="contact-form-grid"
                >
                  <div className="contact-two-col">
                    <label htmlFor={`contact-name-${theme}`} className="contact-field">
                      <span className="contact-label">
                        {isLight ? "Name" : "Your Name"}
                      </span>
                      <input
                        id={`contact-name-${theme}`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Enter your name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        className="contact-input"
                      />
                    </label>

                    <label htmlFor={`contact-email-${theme}`} className="contact-field">
                      <span className="contact-label">Email</span>
                      <input
                        id={`contact-email-${theme}`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="Enter your email"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        className="contact-input"
                      />
                    </label>
                  </div>

                  <div className="contact-two-col">
                    <label htmlFor={`contact-whatsapp-${theme}`} className="contact-field">
                      <span className="contact-label">WhatsApp Number</span>
                      <input
                        id={`contact-whatsapp-${theme}`}
                        name="whatsapp"
                        type="tel"
                        autoComplete="tel"
                        required={isLight}
                        placeholder="Enter your whatsapp number"
                        value={formState.whatsapp}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, whatsapp: e.target.value }))
                        }
                        className="contact-input"
                      />
                    </label>

                    <label htmlFor={`contact-service-${theme}`} className="contact-field">
                      <span className="contact-label">Service</span>
                      <select
                        id={`contact-service-${theme}`}
                        name="service"
                        autoComplete="off"
                        value={formState.service}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, service: e.target.value }))
                        }
                        className="contact-input contact-select"
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div>
                    <div className="contact-label" style={{ marginBottom: "10px" }}>
                      Project Budget
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {BUDGET_OPTIONS.map((budget) => {
                        const active = selectedBudget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            onClick={() => setSelectedBudget(budget)}
                            style={{
                              padding: "11px 20px",
                              borderRadius: "999px",
                              border: active
                                ? "1px solid rgba(255, 255, 255, 0.25)"
                                : "1px solid rgba(13, 13, 13, 0.08)",
                              backgroundColor: active ? "#0d0d0d" : "#ffffff",
                              color: active ? "#ffffff" : "#0d0d0d",
                              fontSize: "14px",
                              fontWeight: 500,
                              cursor: "pointer",
                              transition:
                                "background-color 0.25s ease, color 0.25s ease, transform 0.2s ease",
                            }}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label htmlFor={`contact-about-${theme}`} className="contact-field">
                    <span className="contact-label">About Your Project</span>
                    <textarea
                      id={`contact-about-${theme}`}
                      name="about"
                      autoComplete="off"
                      rows={5}
                      placeholder="Please tell us about your project"
                      value={formState.about}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, about: e.target.value }))
                      }
                      className="contact-input contact-textarea"
                    />
                  </label>

                  <div>
                    <PillButton
                      type="submit"
                      variant={isLight ? "dark" : "white"}
                    >
                      Send a Message
                    </PillButton>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        .contact-split-grid {
          display: grid;
          grid-template-columns: 1fr 1.08fr;
          gap: clamp(32px, 5vw, 72px);
          align-items: start;
        }
        .contact-left-col {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 32px;
        }
        .contact-form-grid {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }
        .contact-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        .contact-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .contact-label {
          font-size: 13px;
          font-weight: 500;
        }
        .contact-input {
          width: 100%;
          height: 48px;
          padding: 0 16px;
          border-radius: 6px;
          border: 1px solid rgba(13, 13, 13, 0.08);
          background-color: #ffffff;
          color: #0d0d0d;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .contact-input::placeholder {
          color: rgba(13, 13, 13, 0.45);
        }
        .contact-input:focus {
          border-color: var(--accent-orange);
          box-shadow: 0 0 0 3px rgba(230, 81, 0, 0.16);
        }
        .contact-textarea {
          height: auto;
          padding: 14px 16px;
          resize: vertical;
        }
        @media (max-width: 960px) {
          .contact-split-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .contact-two-col {
            grid-template-columns: 1fr;
          }
          .contact-form-panel {
            padding: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
