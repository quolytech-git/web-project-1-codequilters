import React from "react";
import { useParams } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { BlogCard } from "../components/BlogSection";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { PillButton } from "../components/PillButton";
import { Reveal } from "../components/Reveal";
import { BLOG_POSTS, SITE_META } from "../data/siteData";

const SHARE_LINKS = [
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

const ARTICLE_SECTIONS = [
  {
    heading: "The PDF problem — why static guides fail",
    body: "Brand guidelines were built for print. Most of them still are. They sit in a shared drive, untouched by the product team, and slowly drift away from what the brand actually looks like in the wild. A PDF brand guide is a snapshot of a moment, not a living tool — and products move too fast for snapshots.",
  },
  {
    heading: "What a brand system actually is",
    body: "A brand system is the operational layer of your visual identity. It includes typographic scales, color tokens, spacing rules, icon families, component states, and interaction patterns — all connected, version-controlled, and accessible to designers and developers alike.",
  },
  {
    heading: "Thinking like a product designer, not a brand strategist",
    body: "Brand strategists define the story. Product designers define the system that tells that story across 40 screens, three breakpoints, and two platforms. Shifting your mental model from static guidelines to living design infrastructure keeps teams aligned.",
  },
  {
    heading: "Designing for scale — tokens, components, and rulesets",
    body: "Tokens replace hex codes. Components replace static artboards. Rulesets replace vague instructions like “use plenty of whitespace.” Tokenized systems connect Figma kits directly to production codebases.",
    image:
      "https://framerusercontent.com/images/BcddZC484ilAAhBoZfi89Oq4k.png?scale-down-to=1024&width=3664&height=2000",
  },
  {
    heading: "How tools like Figma and React make brand systems real",
    body: "Figma variables, shared React tokens, and modular component primitives turn a brand system from a document into something designers and engineers actually ship with daily — live, editable, and always current.",
  },
  {
    heading: "Who owns the system? The case for a brand design lead",
    body: "Every living system needs a maintainer — someone who sits between brand, product, and engineering to govern contribution, manage versioning, and ensure the system scales smoothly.",
  },
  {
    heading: "A lightweight implementation roadmap",
    body: "You don’t need a six-month rebrand to start: audit what exists, define core tokens, build a Figma library, connect to code, ship a pilot, and iterate. Start small. Scale fast.",
  },
  {
    heading: "The measurable impact of a living brand system",
    body: "Faster design-to-dev handoff. Fewer visual inconsistencies. Easier onboarding for new hires. Shorter design cycles — the real outcomes when brand moves from artifact to infrastructure.",
  },
  {
    heading: "What happens when you don't evolve your brand",
    body: "Static brands age quickly. Competitors with sharper systems eat into your perception while internal teams stop trusting outdated guidelines.",
  },
  {
    heading: "The Modus approach — systems that last",
    body: "We don’t hand over PDFs. We hand over living, connected systems built in Figma, React, and Framer — engineered to launch strong and evolve with intention.",
  },
];

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        <section style={{ paddingTop: "56px", paddingBottom: "96px" }}>
          <div className="container-fluid">
            <Reveal>
              <div
                style={{
                  textAlign: "center",
                  maxWidth: "820px",
                  marginInline: "auto",
                  marginBottom: "40px",
                }}
              >
                <div className="type-caption" style={{ marginBottom: "12px" }}>
                  (Blog Details)
                </div>
                <h2 className="type-h2-sans">{post.title}</h2>
              </div>
            </Reveal>

            {/* Cover Image */}
            <Reveal delay={0.08}>
              <div
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  maxHeight: "620px",
                  marginBottom: "32px",
                }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </Reveal>

            {/* Meta + Share Bar */}
            <div className="blog-meta-bar">
              <div className="blog-meta-items">
                <div>
                  <div style={{ fontSize: "12px", color: "var(--text-dark-muted)" }}>
                    (Author)
                  </div>
                  <div style={{ fontWeight: 500 }}>{post.author}</div>
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "var(--text-dark-muted)" }}>
                    (Publish Date)
                  </div>
                  <div style={{ fontWeight: 500 }}>{post.date}</div>
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "var(--text-dark-muted)" }}>
                    (Read)
                  </div>
                  <div style={{ fontWeight: 500 }}>{post.readTime}</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                {SHARE_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "999px",
                      border: "1px solid rgba(13,13,13,0.12)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img src={s.icon} alt={s.name} style={{ width: "18px", height: "18px" }} />
                  </a>
                ))}
              </div>
            </div>

            {/* Sidebar + Article Body */}
            <div className="blog-article-layout">
              <aside className="blog-sticky-aside">
                <div
                  style={{
                    backgroundColor: "#f5f5f5",
                    borderRadius: "16px",
                    padding: "24px",
                  }}
                >
                  <img
                    src="https://framerusercontent.com/images/y1G5oric2R4xu3Nc6hvztcrXIIs.png?scale-down-to=512&width=1328&height=1328"
                    alt="Book a Discovery Call"
                    style={{
                      width: "100%",
                      borderRadius: "12px",
                      aspectRatio: "1",
                      objectFit: "cover",
                      marginBottom: "18px",
                    }}
                  />
                  <h6 className="type-h6" style={{ fontSize: "20px", marginBottom: "8px" }}>
                    Book a Discovery Call
                  </h6>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: 1.5,
                      color: "var(--text-dark-muted)",
                      marginBottom: "18px",
                    }}
                  >
                    We’ll talk through your vision, your timeline, and how Modus Studio
                    can shape it into something real.
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                    <img
                      src="https://framerusercontent.com/images/JpMGHS5qYH89EGQKLcY3TJs8g.png?width=192&height=192"
                      alt=""
                      style={{ width: "34px", height: "34px" }}
                    />
                    <div style={{ fontSize: "13px" }}>
                      <div style={{ color: "var(--text-dark-muted)" }}>
                        Prefer To Write Instead?
                      </div>
                      <a href={`mailto:${SITE_META.email}`} style={{ fontWeight: 600 }}>
                        {SITE_META.email}
                      </a>
                    </div>
                  </div>
                  <PillButton to="/contact" variant="dark">
                    Book For a Free Call
                  </PillButton>
                </div>
              </aside>

              <article style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                {ARTICLE_SECTIONS.map((sec) => (
                  <div key={sec.heading}>
                    <h5 className="type-h5" style={{ fontSize: "26px", marginBottom: "12px" }}>
                      {sec.heading}
                    </h5>
                    <p
                      style={{
                        fontSize: "16px",
                        lineHeight: 1.65,
                        color: "rgba(13, 13, 13, 0.78)",
                      }}
                    >
                      {sec.body}
                    </p>
                    {sec.image && (
                      <img
                        src={sec.image}
                        alt={sec.heading}
                        style={{
                          width: "100%",
                          borderRadius: "14px",
                          marginTop: "24px",
                        }}
                      />
                    )}
                  </div>
                ))}
              </article>
            </div>

            {/* Related Articles */}
            <div style={{ marginTop: "96px" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: "20px",
                  marginBottom: "36px",
                }}
              >
                <div>
                  <div className="type-caption" style={{ marginBottom: "8px" }}>
                    (Blog)
                  </div>
                  <h2 className="type-h2-sans">
                    Related{" "}
                    <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                      Article
                    </span>
                  </h2>
                </div>
                <PillButton to="/blog" variant="dark">
                  See All Our Blog
                </PillButton>
              </div>

              <div className="blog-related-3">
                {related.map((item, idx) => (
                  <BlogCard key={item.slug} post={item} index={idx} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .blog-meta-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 20px 0;
          border-top: 1px solid rgba(13, 13, 13, 0.1);
          border-bottom: 1px solid rgba(13, 13, 13, 0.1);
          margin-bottom: 56px;
        }
        .blog-meta-items {
          display: flex;
          flex-wrap: wrap;
          gap: 36px;
        }
        .blog-article-layout {
          display: grid;
          grid-template-columns: 0.42fr 1fr;
          gap: 48px;
          align-items: start;
        }
        .blog-sticky-aside {
          position: sticky;
          top: 32px;
        }
        .blog-related-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          align-items: start;
        }
        @media (max-width: 960px) {
          .blog-article-layout {
            grid-template-columns: 1fr;
          }
          .blog-sticky-aside {
            position: relative;
            top: auto;
          }
          .blog-related-3 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
