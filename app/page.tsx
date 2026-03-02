import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { PublicationsSection } from "@/components/publications-section";
import { SkillsSection } from "@/components/skills-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <AboutSection />

      {/* Divider */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-border" />
      </div>

      <ProjectsSection />

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-border" />
      </div>

      <ExperienceSection />

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-border" />
      </div>

      <PublicationsSection />

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-border" />
      </div>

      <SkillsSection />

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-border" />
      </div>

      <ContactSection />
      <Footer />
    </main>
  );
}
