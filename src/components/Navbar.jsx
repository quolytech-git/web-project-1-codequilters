import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MENU_LINKS, SITE_META } from "../data/siteData";
import { ArrowUpRightIcon, ModusMark } from "./Icons";
import { FORMA_EASE } from "./Reveal";

export function Navbar({ theme = "dark" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isLight = theme === "light" && !menuOpen;
  const textColor = isLight ? "#0d0d0d" : "#ffffff";
  const mutedColor = isLight ? "rgba(13, 13, 13, 0.56)" : "rgba(255, 255, 255, 0.6)";
  const menuBtnBg = menuOpen
    ? "rgba(255, 255, 255, 0.14)"
    : isLight
      ? "#f5f5f5"
      : "rgba(255, 255, 255, 0.16)";

  return (
    <>
      <header
        className="forma-navbar"
        style={{
          position: theme === "dark" && !menuOpen ? "absolute" : menuOpen ? "fixed" : "relative",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 120,
          height: "104px",
          padding: "32px var(--gutter)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: menuOpen
            ? "transparent"
            : isLight
              ? "#ffffff"
              : "transparent",
          color: textColor,
          transition: "color 0.3s ease, background-color 0.3s ease",
        }}
      >
        {/* Column 1: Logo */}
        <Link
          to="/"
          className="forma-logo-link"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            height: "40px",
            fontSize: "26px",
            fontWeight: 500,
            letterSpacing: "0.01em",
          }}
        >
          <span className="forma-logo-star">
            <ModusMark size={26} />
          </span>
          <span>{SITE_META.brandName}</span>
        </Link>

        {/* Columns 2-4: Desktop Metadata Columns */}
        <div className="forma-nav-meta">
          <div className="forma-nav-col">
            <span style={{ color: mutedColor, fontSize: "13px", lineHeight: 1.35 }}>
              {SITE_META.locationLabel}
            </span>
            <a
              href={SITE_META.locationMapUrl}
              target="_blank"
              rel="noreferrer"
              className="forma-nav-link"
            >
              {SITE_META.locationCity}
            </a>
          </div>

          <div className="forma-nav-col">
            <a href={`tel:${SITE_META.phone}`} className="forma-nav-link">
              {SITE_META.phone}
            </a>
            <a href={`mailto:${SITE_META.email}`} className="forma-nav-link">
              {SITE_META.email}
            </a>
          </div>

          <div className="forma-nav-col">
            <a
              href={SITE_META.dribbbleUrl}
              target="_blank"
              rel="noreferrer"
              className="forma-nav-link forma-nav-link--icon"
            >
              <span>Dribbble</span>
              <ArrowUpRightIcon size={11} />
            </a>
            <a
              href={SITE_META.behanceUrl}
              target="_blank"
              rel="noreferrer"
              className="forma-nav-link forma-nav-link--icon"
            >
              <span>Behance</span>
              <ArrowUpRightIcon size={11} />
            </a>
          </div>
        </div>

        {/* Column 5: Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="forma-menu-trigger"
          style={{
            height: "40px",
            padding: "4px 12px 4px 10px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: menuBtnBg,
            color: textColor,
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            transition: "background-color 0.25s ease, color 0.25s ease",
          }}
        >
          <span
            style={{
              width: "16px",
              height: "14px",
              position: "relative",
              display: "inline-flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {menuOpen ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 2L12 12M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <line x1="0" y1="1.5" x2="16" y2="1.5" stroke="currentColor" strokeWidth="1.6" />
                <line x1="0" y1="6" x2="16" y2="6" stroke="currentColor" strokeWidth="1.6" />
                <line x1="0" y1="10.5" x2="16" y2="10.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            )}
          </span>
          <span className="forma-menu-label">MENU</span>
        </button>
      </header>

      {/* Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="fullscreen-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: FORMA_EASE }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 110,
              backgroundColor: "var(--bg-menu)",
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              paddingTop: "130px",
            }}
          >
            <nav
              aria-label="Primary fullscreen menu"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                paddingInline: "var(--gutter)",
              }}
            >
              {MENU_LINKS.map((item, idx) => {
                const isActive = location.pathname === item.to;
                const isHovered = hoveredPath === item.to;
                const anyHovered = hoveredPath !== null;
                return (
                  <div key={item.to} style={{ overflow: "hidden", paddingBottom: "10px" }}>
                    <motion.div
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "60%", opacity: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.05 + idx * 0.05,
                        ease: FORMA_EASE,
                      }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        onMouseEnter={() => setHoveredPath(item.to)}
                        onMouseLeave={() => setHoveredPath(null)}
                        style={{
                          display: "inline-block",
                          fontSize: "clamp(36px, 4vw, 56px)",
                          fontWeight: 500,
                          lineHeight: 1.12,
                          letterSpacing: "-0.02em",
                          color: anyHovered && !isHovered ? "rgba(255,255,255,0.4)" : "#ffffff",
                          textDecoration: isActive || isHovered ? "underline" : "none",
                          textUnderlineOffset: "7px",
                          textDecorationThickness: "3px",
                          transition: "color 0.6s cubic-bezier(0.44, 0, 0.56, 1)",
                        }}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </nav>

            <div
              style={{
                backgroundColor: "#11100f",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                padding: "20px var(--gutter)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                fontSize: "13px",
                color: "rgba(255, 255, 255, 0.72)",
              }}
              className="forma-menu-bottom"
            >
              <span>© 2026, Modus Studio | All Rights Reserved.</span>
              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                style={{ color: "#ffffff", fontWeight: 500 }}
              >
                • Modus Design Studio
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .forma-logo-star {
          display: inline-flex;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .forma-logo-link:hover .forma-logo-star {
          transform: rotate(90deg);
        }
        .forma-nav-meta {
          display: flex;
          align-items: center;
          gap: clamp(32px, 7vw, 130px);
          font-size: 13px;
          line-height: 1.4;
        }
        .forma-nav-col {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        .forma-nav-link {
          transition: color 0.25s ease, opacity 0.25s ease;
        }
        .forma-nav-link:hover {
          color: var(--accent-orange);
        }
        .forma-nav-link--icon {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        @media (max-width: 980px) {
          .forma-nav-meta {
            display: none;
          }
        }
        @media (max-width: 809px) {
          .forma-navbar {
            height: 76px !important;
            padding: 18px var(--gutter) !important;
          }
          .forma-menu-label {
            display: none;
          }
          .forma-menu-trigger {
            padding: 6px 8px !important;
          }
          .forma-menu-bottom {
            justify-content: center !important;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}
