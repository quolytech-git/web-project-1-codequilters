import React from "react";
import { Navbar } from "../components/Navbar";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { Reveal } from "../components/Reveal";
import { SITE_META } from "../data/siteData";

const TERMS_SECTIONS = [
  {
    title: "Definitions",
    paragraphs: [
      'Modus, "we," "us," or "our" refers to Modus Studio, the service provider.',
      '"Client," "you," or "your" refers to the individual or company engaging our services.',
      '"Services" includes brand identity design, UX/UI design, React/Webflow/Framer development, and deliverables outlined in a project statement of work.',
    ],
  },
  {
    title: "Services & Scope",
    paragraphs: [
      "We provide design and development services as described in individual project proposals or statements of work (SOW). Specific deliverables, timelines, and fees are agreed in writing before work begins.",
      "Any changes to the agreed scope may require a revised proposal or change order.",
    ],
  },
  {
    title: "Project Process & Timelines",
    paragraphs: [
      "We follow a structured six-stage process — discovery, strategy, design, development, QA, and launch. Delays in client feedback or content approvals may extend projected timelines.",
    ],
  },
  {
    title: "Payments & Intellectual Property",
    paragraphs: [
      "Project fees are defined in the proposal or SOW. Upon full payment, you receive full ownership rights to the final deliverables created specifically for your project.",
      "We retain ownership of pre-existing internal tools, templates, and frameworks, and reserve the right to showcase completed work in our portfolio unless covered by NDA.",
    ],
  },
  {
    title: "Confidentiality & Warranties",
    paragraphs: [
      "Any proprietary business strategies, product details, or user data shared during an engagement remain strictly confidential and are used solely to deliver our services.",
    ],
  },
];

const PRIVACY_SECTIONS = [
  {
    title: "Information We Collect",
    paragraphs: [
      "We collect only the information needed to collaborate effectively: your contact details, company name, project scope notes, and files shared during discovery or production.",
      "Standard anonymized analytics help us understand overall site traffic and improve user experience without storing personally identifiable tracking profiles.",
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "We use submitted information strictly to respond to inquiries, prepare project proposals, deliver design and engineering services, and communicate milestone updates.",
    ],
  },
  {
    title: "Data Security & Retention",
    paragraphs: [
      "We enforce encrypted HTTPS connections, restricted repository access, and strong authentication across collaboration tools. You may request deletion of your inquiry or project records at any time.",
    ],
  },
  {
    title: "Your Rights",
    paragraphs: [
      "You have the right to access, correct, export, or request erasure of any personal information you have provided to Modus Studio.",
    ],
  },
];

function LegalLayout({ titleLead, titleSerif, subtitle, sections }) {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        <section style={{ paddingTop: "68px", paddingBottom: "96px" }}>
          <div className="container" style={{ maxWidth: "820px" }}>
            <Reveal>
              <div style={{ marginBottom: "44px" }}>
                <div className="type-caption" style={{ marginBottom: "12px" }}>
                  (Legal)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "14px" }}>
                  {titleLead}{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    {titleSerif}
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.5,
                    color: "var(--text-dark-muted)",
                    marginBottom: "12px",
                  }}
                >
                  {subtitle}
                </p>
                <div style={{ fontSize: "13px", fontWeight: 500 }}>
                  Last updated: 23 Aug 2026
                </div>
              </div>
            </Reveal>

            <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
              {sections.map((sec) => (
                <div key={sec.title}>
                  <h5 className="type-h5" style={{ fontSize: "24px", marginBottom: "10px" }}>
                    {sec.title}
                  </h5>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        style={{
                          fontSize: "15px",
                          lineHeight: 1.65,
                          color: "rgba(13, 13, 13, 0.78)",
                        }}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              <div
                style={{
                  padding: "24px",
                  borderRadius: "14px",
                  backgroundColor: "#f5f5f5",
                  marginTop: "12px",
                }}
              >
                <h5 className="type-h5" style={{ fontSize: "22px", marginBottom: "8px" }}>
                  Contact
                </h5>
                <p style={{ fontSize: "14px", color: "var(--text-dark-muted)", marginBottom: "14px" }}>
                  Questions regarding legal terms or privacy? Reach out directly.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", fontSize: "14px" }}>
                  <a href={`tel:${SITE_META.footerPhone}`} style={{ fontWeight: 600 }}>
                    {SITE_META.footerPhone}
                  </a>
                  <a href={`mailto:${SITE_META.email}`} style={{ fontWeight: 600 }}>
                    {SITE_META.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ShowcaseSection />
      </main>
      <Footer />
    </div>
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      titleLead="Terms &"
      titleSerif="Conditions"
      subtitle="The necessary fine print — written clearly, so you know exactly where we stand and what to expect when working with Modus Studio."
      sections={TERMS_SECTIONS}
    />
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout
      titleLead="Privacy"
      titleSerif="Policy"
      subtitle="By using our platform, you agree to the following terms. We keep privacy simple — no unnecessary legalese, no hidden clauses."
      sections={PRIVACY_SECTIONS}
    />
  );
}
