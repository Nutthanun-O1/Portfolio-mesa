import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import CertificatesSection from "@/components/CertificatesSection";
import dynamic from "next/dynamic";

const ContactSection = dynamic(() => import("@/components/ContactSection"), {
  ssr: true,
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <CertificatesSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="footer footer-center p-10 bg-base-300 text-base-content rounded-none border-t border-base-content/10">
        <aside className="space-y-2">
          <p className="font-bold text-lg font-display tracking-tight text-primary">Sutisa Dokkathin</p>
          <p className="text-sm opacity-75">B.Sc. Chemistry & Biology Portfolio</p>
          <p className="text-xs opacity-60">
            Copyright © {new Date().getFullYear()} - All rights reserved by Sutisa Dokkathin
          </p>
        </aside>
      </footer>
    </div>
  );
}

