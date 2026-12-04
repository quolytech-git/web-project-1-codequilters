import React from "react";
import { Navbar } from "../components/Navbar";
import { BlogCard } from "../components/BlogSection";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";
import { Reveal } from "../components/Reveal";
import { BLOG_POSTS } from "../data/siteData";

export function BlogPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        <section style={{ paddingTop: "68px", paddingBottom: "110px" }}>
          <div className="container-fluid">
            <Reveal>
              <div
                style={{
                  textAlign: "center",
                  maxWidth: "680px",
                  marginInline: "auto",
                  marginBottom: "64px",
                }}
              >
                <div className="type-caption" style={{ marginBottom: "12px" }}>
                  (Blog)
                </div>
                <h2 className="type-h2-sans" style={{ marginBottom: "12px" }}>
                  Words{" "}
                  <span className="type-h2-serif" style={{ fontWeight: 400 }}>
                    On Craft.
                  </span>
                </h2>
                <p style={{ fontSize: "17px", color: "var(--text-dark-muted)" }}>
                  Thoughts on brand, UX, development, and the details that make digital
                  products work.
                </p>
              </div>
            </Reveal>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "8px",
                marginBottom: "28px",
              }}
            >
              <span style={{ fontSize: "18px", fontWeight: 500 }}>All Blogs</span>
              <sup style={{ fontSize: "12px", fontWeight: 600 }}>06</sup>
            </div>

            <div className="blog-page-grid">
              {BLOG_POSTS.map((post, idx) => (
                <BlogCard key={post.slug} post={post} index={idx} />
              ))}
            </div>
          </div>
        </section>

        <ShowcaseSection />
      </main>
      <Footer />

      <style>{`
        .blog-page-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 36px 16px;
          align-items: start;
        }
        @media (max-width: 1099px) {
          .blog-page-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .blog-page-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
