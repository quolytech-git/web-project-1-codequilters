import React from "react";
import { Navbar } from "../components/Navbar";
import { ContactSection } from "../components/ContactSection";
import { FaqSection } from "../components/FaqSection";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";

export function ContactPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0d0d0d" }}>
      <Navbar theme="light" />
      <main>
        <ContactSection theme="light" />
        <FaqSection />
        <ShowcaseSection />
      </main>
      <Footer />
    </div>
  );
}
