import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BLOG_POSTS } from "../data/siteData";
import { PlusIcon } from "./Icons";
import { PillButton } from "./PillButton";
import { FORMA_EASE, Reveal } from "./Reveal";

export function BlogCard({ post, index = 0 }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.72, delay: (index % 4) * 0.08, ease: FORMA_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={`/blog/${post.slug}`}
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        {/* Varying height thumbnail with frosted-glass Read Blog hover pill */}
        <div
          style={{
            position: "relative",
            borderRadius: "14px",
            overflow: "hidden",
            aspectRatio: post.aspect,
            backgroundColor: "#141414",
            marginBottom: "14px",
          }}
        >
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: hovered ? "scale(1.045)" : "scale(1)",
              transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: hovered ? "rgba(0, 0, 0, 0.16)" : "rgba(0, 0, 0, 0)",
              transition: "background-color 0.35s ease",
              pointerEvents: "none",
            }}
          >
            <span
              style={{
                padding: "10px 20px",
                borderRadius: "999px",
                backgroundColor: "rgba(255, 255, 255, 0.22)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.28)",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 500,
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0) scale(1)" : "translateY(8px) scale(0.95)",
                transition: "opacity 0.3s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              Read Blog
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: "13px",
            color: "var(--text-dark-muted)",
            marginBottom: "8px",
          }}
        >
          {post.tag} • {post.readTime}
        </div>

        <h6
          style={{
            fontSize: "clamp(19px, 1.55vw, 23px)",
            fontWeight: 500,
            lineHeight: 1.24,
            color: "#0d0d0d",
            marginBottom: "10px",
          }}
        >
          {post.title}
        </h6>

        <p
          style={{
            fontSize: "14px",
            lineHeight: 1.48,
            color: "var(--text-dark-muted)",
          }}
        >
          {post.excerpt}
        </p>
      </Link>
    </motion.article>
  );
}

export function BlogSection() {
  const posts = BLOG_POSTS.slice(0, 4);

  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        color: "#0d0d0d",
        paddingTop: "92px",
        paddingBottom: "110px",
      }}
    >
      <div className="container-fluid">
        <Reveal>
          <div style={{ marginBottom: "10px" }} className="type-caption">
            (Blog)
          </div>
          <h2 className="type-h2-sans" style={{ marginBottom: "16px" }}>
            Words{" "}
            <span className="type-h2-serif" style={{ fontWeight: 400 }}>
              on craft.
            </span>
          </h2>

          <div className="blog-sub-row">
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.45,
                color: "var(--text-dark-muted)",
                maxWidth: "350px",
              }}
            >
              Thoughts on brand, UX, development, and the details that make digital
              products work.
            </p>

            <PlusIcon size={14} className="blog-plus" />
            <PlusIcon size={14} className="blog-plus" />

            <PillButton to="/blog" variant="dark">
              See All Our Blog
            </PillButton>
          </div>
        </Reveal>

        <div className="blog-grid-4">
          {posts.map((post, idx) => (
            <BlogCard key={post.slug} post={post} index={idx} />
          ))}
        </div>
      </div>

      <style>{`
        .blog-sub-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 44px;
          flex-wrap: wrap;
        }
        .blog-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          align-items: start;
        }
        @media (max-width: 1099px) {
          .blog-grid-4 {
            grid-template-columns: repeat(2, 1fr);
            gap: 28px 16px;
          }
          .blog-plus {
            display: none;
          }
        }
        @media (max-width: 640px) {
          .blog-grid-4 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
