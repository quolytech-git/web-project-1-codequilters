import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQ_AVATARS, FAQ_ITEMS } from "../data/siteData";
import { PlusIcon } from "./Icons";
import { PillButton } from "./PillButton";
import { FORMA_EASE, Reveal } from "./Reveal";

function FaqCard({ item, isOpen, onToggle }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: FORMA_EASE }}
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "4px",
        padding: "24px 26px",
        cursor: "pointer",
        borderLeft: isOpen ? "3px solid var(--accent-orange)" : "3px solid transparent",
        boxShadow: isOpen ? "0 10px 28px rgba(13,13,13,0.06)" : "0 1px 2px rgba(13,13,13,0.02)",
        transition: "box-shadow 0.25s ease, border-color 0.25s ease",
      }}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <h6
          style={{
            fontSize: "clamp(19px, 1.65vw, 24px)",
            fontWeight: 500,
            lineHeight: 1.3,
            color: "#0d0d0d",
          }}
        >
          {item.question}
        </h6>

        {/* Animated + / - Glyph */}
        <span
          style={{
            position: "relative",
            width: "18px",
            height: "18px",
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-hidden="true"
        >
          <span
            style={{
              position: "absolute",
              width: "16px",
              height: "1.6px",
              backgroundColor: "#0d0d0d",
            }}
          />
          <motion.span
            animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
            transition={{ duration: 0.28, ease: FORMA_EASE }}
            style={{
              position: "absolute",
              width: "1.6px",
              height: "16px",
              backgroundColor: "#0d0d0d",
            }}
          />
        </span>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="faq-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: FORMA_EASE }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                paddingTop: "18px",
                fontSize: "15px",
                lineHeight: 1.55,
                color: "rgba(13, 13, 13, 0.72)",
              }}
            >
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FaqSection() {
  // Matches live Forma site where item #5 ("Can you redesign an existing website?") starts open
  const [openId, setOpenId] = useState(4);

  const leftItems = FAQ_ITEMS.filter((q) => q.column === "left");
  const rightItems = FAQ_ITEMS.filter((q) => q.column === "right");

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      style={{
        backgroundColor: "#f5f5f5",
        color: "#0d0d0d",
        paddingTop: "72px",
        paddingBottom: "110px",
      }}
    >
      <div className="container-fluid">
        {/* Header Row */}
        <Reveal>
          <div className="faq-header-row">
            <span className="type-caption">(QnA)</span>
            <PlusIcon size={13} className="faq-plus" />
            <h2 className="type-h2-sans" style={{ textAlign: "center" }}>
              Frequently
              <br />
              <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                Asked Questions.
              </span>
            </h2>
            <PlusIcon size={13} className="faq-plus" />
            <span className="type-caption">@General</span>
          </div>
        </Reveal>

        {/* Two Independent Columns */}
        <Reveal delay={0.1}>
          <div className="faq-columns">
            <div className="faq-col">
              {leftItems.map((item) => (
                <FaqCard
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => handleToggle(item.id)}
                />
              ))}
            </div>

            <div className="faq-col">
              {rightItems.map((item) => (
                <FaqCard
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => handleToggle(item.id)}
                />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Bottom Avatar Stack + Ask Question CTA */}
        <Reveal delay={0.15}>
          <div
            style={{
              marginTop: "76px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div className="faq-avatar-stack" style={{ display: "flex", alignItems: "center", marginBottom: "14px" }}>
              {FAQ_AVATARS.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt="Modus Studio Specialist"
                  className="faq-avatar-img"
                  style={{
                    width: "46px",
                    height: "46px",
                    borderRadius: "999px",
                    objectFit: "cover",
                    objectPosition: "center top",
                    border: "2px solid #f5f5f5",
                    marginLeft: i === 0 ? "0px" : "-10px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  }}
                />
              ))}
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "#0d0d0d",
                marginBottom: "8px",
              }}
            >
              Looking for something else?
            </div>

            <h6
              style={{
                fontSize: "clamp(18px, 1.7vw, 24px)",
                fontWeight: 500,
                lineHeight: 1.32,
                color: "#0d0d0d",
                maxWidth: "560px",
                marginBottom: "24px",
              }}
            >
              If you didn’t find your desired question’s answer feel free to contact us.
              We’ll be back to you shortly.
            </h6>

            <PillButton to="/contact" variant="dark">
              Ask us your question
            </PillButton>
          </div>
        </Reveal>
      </div>

      <style>{`
        .faq-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 56px;
        }
        .faq-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          align-items: start;
        }
        .faq-col {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .faq-avatar-img {
          transition: margin-left 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .faq-avatar-stack:hover .faq-avatar-img:not(:first-child) {
          margin-left: 4px !important;
        }
        .faq-avatar-img:hover {
          transform: translateY(-3px) scale(1.06);
        }
        @media (max-width: 960px) {
          .faq-columns {
            grid-template-columns: 1fr;
          }
          .faq-plus {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
