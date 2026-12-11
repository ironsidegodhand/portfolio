import {
  AboutSection,
  ContactSection,
  ExpertiseSection,
  ExperienceSection,
  HeroSection,
  SiteFooter,
  SiteHeader,
  WorkSection,
} from '../components/portfolio/PortfolioSections';
import { ScrollProgress } from '../hooks/use-scroll-progress';

export default function Home() {
  return (
    <>
      <div className="noise" />
      <ScrollProgress />
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <div className="marquee-wrap">
          <div className="marquee">
            Software 
            <b>✦</b> 
            Infrastructure 
            <b>✦</b> 
            Experience 
            <b>✦</b> 
            Support 
            <b>✦</b> 
            Software 
            <b>✦</b> 
            Infrastructure
          </div>
        </div>
        <AboutSection />
        <ExpertiseSection />
        <WorkSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
