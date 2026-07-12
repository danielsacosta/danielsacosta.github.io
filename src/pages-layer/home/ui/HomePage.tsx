import { ContactSection } from "@/src/widgets/contact-section";
import { ExperienceSection } from "@/src/widgets/experience-section";
import { HeroSection } from "@/src/widgets/hero";
import { ProjectShowcase } from "@/src/widgets/project-showcase";
import { SiteHeader } from "@/src/widgets/site-header";
import { ScrollReveal } from "@/src/features/scroll-reveal";

export function HomePage() {
  return (
    <main className="site-shell">
      <ScrollReveal />
      <SiteHeader />
      <HeroSection />
      <ExperienceSection />
      <ProjectShowcase />
      <ContactSection />
    </main>
  );
}
