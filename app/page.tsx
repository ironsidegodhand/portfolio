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
import ScrollReveal from '../components/portfolio/ScrollReveal';

export default function Home() {
  return (
    <>
      <div className="noise" />
      <ScrollProgress />
      <SiteHeader />
      <main id="top">
        <ScrollReveal><HeroSection /></ScrollReveal>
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
        <ScrollReveal delay={80}><AboutSection /></ScrollReveal>
        <ScrollReveal delay={120}><ExpertiseSection /></ScrollReveal>
        <ScrollReveal delay={140}><WorkSection /></ScrollReveal>
        <ScrollReveal delay={160}><ExperienceSection /></ScrollReveal>
        <ScrollReveal delay={180}><ContactSection /></ScrollReveal>
      </main>
      <SiteFooter />
    </>
  );
}
