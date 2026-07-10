import { ContactSection } from "@/src/widgets/contact-section";
import { ExpertiseTicker } from "@/src/widgets/expertise-ticker";
import { ExperienceSection } from "@/src/widgets/experience-section";
import { HeroSection } from "@/src/widgets/hero";
import { OperatingModel } from "@/src/widgets/operating-model";
import { ProjectShowcase } from "@/src/widgets/project-showcase";
import { SiteFooter } from "@/src/widgets/site-footer";
import { SiteHeader } from "@/src/widgets/site-header";
import { StatementSection } from "@/src/widgets/statement";

export function HomePage() {
  return (
    <main className="site-shell">
      <div className="noise" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <SiteHeader />
      <HeroSection />
      <ExpertiseTicker />
      <StatementSection />
      <ExperienceSection />
      <ProjectShowcase />
      <OperatingModel />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
