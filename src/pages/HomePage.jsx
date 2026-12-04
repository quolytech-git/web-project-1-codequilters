import React from "react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { BrandsSection } from "../components/BrandsSection";
import { StatsSection } from "../components/StatsSection";
import { AboutStatementSection } from "../components/AboutStatementSection";
import { PortfolioSection } from "../components/PortfolioSection";
import { ShowReelSection } from "../components/ShowReelSection";
import { ServicesSection } from "../components/ServicesSection";
import { ClientsWordSection } from "../components/ClientsWordSection";
import { FaqSection } from "../components/FaqSection";
import { BlogSection } from "../components/BlogSection";
import { ContactSection } from "../components/ContactSection";
import { ShowcaseSection } from "../components/ShowcaseSection";
import { Footer } from "../components/Footer";

export function HomePage() {
  return (
    <div style={{ backgroundColor: "#000000" }}>
      <Navbar theme="dark" />
      <main>
        <HeroSection />
        <BrandsSection />
        <StatsSection />
        <AboutStatementSection />
        <PortfolioSection />
        <ShowReelSection />
        <ServicesSection />
        <ClientsWordSection />
        <FaqSection />
        <BlogSection />
        <ContactSection theme="dark" />
        <ShowcaseSection />
      </main>
      <Footer />
    </div>
  );
}
