'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import { capabilities, experience, projects, toolkitGroups, Project } from '../../lib/portfolio-data';
import OrbitalScene from '../OrbitalScene';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top"><b>GE</b><span>Goodness Ehimen</span></a>
      <nav className={`desktop-nav ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
        {['Work', 'Expertise', 'Experience', 'About', 'Contact'].map((item) => (
          <a href={`#${item.toLowerCase()}`} onClick={closeMenu} key={item}>{item}</a>
        ))}
      </nav>
      <a className="header-cta" href="#contact">Let&apos;s talk <span>↗</span></a>
      <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={menuOpen}>
        <span className="menu-label">Menu</span>
        <span className="menu-icon" aria-hidden="true"><i /><i /><i /></span>
      </button>
    </header>
  );
}

export function HeroSection() {
  return (
    <section className="hero section-pad">
      <div className="hero-copy">
        <p className="eyebrow"><i /> Available for meaningful problems</p>
        <h1>Many disciplines.<br /><em>One clear mind.</em></h1>
        <p className="hero-intro">I&apos;m Goodness — a multidisciplinary builder translating complex systems into useful, human experiences across technology, infrastructure, and support.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore selected work <span>↗</span></a>
          <a className="text-link" href="#expertise">See how I think <span>↓</span></a>
        </div>
      </div>
      <div className="hero-visual">
        <OrbitalScene />
        <div className="hero-profile-card">
          <div className="hero-profile-photo"><Image src="/pic.png" alt="Goodness Ehimen" fill sizes="150px" /></div>
          <div className="hero-profile-caption"><span>PROFILE / 01</span><strong>Goodness<br />Ehimen</strong></div>
        </div>
        <div className="visual-label label-top">01 / 06<br /><small>disciplines in orbit</small></div>
        <div className="visual-label label-bottom">systems thinker<br /><small>lagos · worldwide</small></div>
      </div>
      <div className="scroll-cue">Scroll to explore <i /></div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="about section-pad">
      <div className="about-shell">
        <div className="about-heading">
          <div className="section-kicker"><b>01</b><span>System profile</span></div>
          <div className="about-heading-copy"><span className="system-status"><i /> ONLINE / HUMAN-CENTRED</span><h2>The thread between<br /><em>different worlds.</em></h2></div>
        </div>
        <div className="about-interface">
          <div className="about-grid">
            <p className="lead">The best work happens in the overlap — where a technical answer is shaped by the people who have to live with it.</p>
            <div><p>I move comfortably from writing code to reading a plan set, from mapping a customer journey to troubleshooting the system underneath it.</p><p>Curious by default, rigorous when it matters, I bring structure to ambiguity and momentum to teams.</p></div>
          </div>
          <aside className="about-readout" aria-label="Design approach readout">
            <div className="readout-header"><span>DESIGN OPERATING SYSTEM</span><b>MX—01</b></div>
            <div className="readout-core"><span className="core-mark">✦</span><strong>Clarity<br />through<br />connection</strong></div>
            <div className="readout-stats"><div><strong>06</strong><span>disciplines</span></div><div><strong>03</strong><span>work modes</span></div><div><strong>∞</strong><span>curiosity</span></div></div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function ExpertiseSection() {
  return (
    <section id="expertise" className="expertise section-pad">
      <div className="section-heading"><div className="section-kicker"><b>02</b><span>What I do</span></div><h2>Range is useful<br /><em>when it has direction.</em></h2></div>
      <div className="expertise-grid">
        {capabilities.map((capability, index) => (
          <article className={`expertise-card ${capability.color}`} key={capability.title}>
            <div className="card-topline"><small>0{index + 1}</small><span>CAPABILITY</span></div>
            <div className="card-icon" aria-hidden="true">{capability.icon}</div>
            <div className="card-copy">
              <h3>{capability.title}<br /><em>{capability.subtitle}</em></h3>
              <p>{capability.description}</p>
            </div>
            <div className="card-footer">
              <div className="card-tags">{capability.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href="#work" aria-label={`View ${capability.title} work`} title={`View ${capability.title} work`}>↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'dashboard') return <><span>FIELD / 01</span><div className="dash-chart">{[30, 52, 42, 78, 62, 88, 80].map((height) => <i style={{ height: `${height}%` }} key={height} />)}</div><strong>84.6%<small>workflow clarity</small></strong></>;
  if (project.visual === 'structure') return <><div className="structure-line" /><div className="structure-line second" /><span>STRUCTURE / 02</span></>;
  return <><div className="support-ring" /><b>How can we<br /><em>help?</em><small>SUPPORT / 03</small></b></>;
}

export function WorkSection() {
  const [filter, setFilter] = useState('all');
  const visibleProjects = projects.filter((project) => filter === 'all' || filter === project.kind);

  return (
    <section id="work" className="work section-pad">
      <div className="work-heading"><div><div className="section-kicker"><b>03</b><span>Mission archive</span></div><h2>Built to be<br /><em>useful.</em></h2></div><p>A small set of product, service, and systems directions — designed around clarity, flow, and the people using them.</p></div>
      <div className="work-console-bar"><span><i /> ARCHIVE ACCESS / GRANTED</span><b>{String(visibleProjects.length).padStart(2, '0')} SIGNALS DETECTED</b></div>
      <div className="filters" aria-label="Filter selected work">{['all', 'digital', 'systems', 'people'].map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item === 'all' ? 'All missions' : item}</button>)}</div>
      <div className="project-list">
        {visibleProjects.map((project) => <article className={`project-card ${project.visual === 'dashboard' ? 'featured' : ''}`} key={project.kind}>
          <div className={`project-visual ${project.visual}`}><div className="project-hud"><span>NODE / {project.kind.toUpperCase()}</span><b>● LIVE</b></div><ProjectVisual project={project} /><div className="project-corner" /></div>
          <div className="project-info"><small>{project.label}</small><h3>{project.title.map((line) => <span key={line}>{line}<br /></span>)}</h3><p>{project.description}</p><div className="project-footer"><span className="project-code">ARCHIVE_{project.kind.toUpperCase()}</span><a className="text-link" href="#contact">Read case study <span>↗</span></a></div></div>
        </article>)}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeJob = experience[activeIndex];
  const adjacentJob = (offset: number) => experience[(activeIndex + offset + experience.length) % experience.length];
  const move = (offset: number) => setActiveIndex((current) => (current + offset + experience.length) % experience.length);

  return (
    <section className="experience section-pad" id="experience">
      <div className="section-kicker"><b>04</b><span>Experience &amp; tools</span></div>
      <div className="experience-heading"><h2>Career in<br /><em>multiple frequencies.</em></h2><p>Each role added another instrument to the same system: build clearly, support people, and keep the signal moving.</p></div>

      <div className="career-carousel" aria-label="Career experience carousel">
        <div className="career-meta"><span>CAREER SIGNAL</span><b>{String(activeIndex + 1).padStart(2, '0')} / {String(experience.length).padStart(2, '0')}</b><span>{activeJob.niche.toUpperCase()} CHANNEL</span></div>
        <div className="career-stage">
          <div className="career-orbit orbit-a" /><div className="career-orbit orbit-b" /><div className="career-radar" />
          <button className="career-side-card previous" onClick={() => move(-1)} aria-label={`Show previous role: ${adjacentJob(-1).title}`}><small>PREVIOUS NODE</small><span>{adjacentJob(-1).company}</span><b>{adjacentJob(-1).title}</b></button>
          <article className={`career-card ${activeJob.niche}`}>
            <div className="career-card-top">
              <span>NODE_{String(activeIndex + 1).padStart(2, '0')}</span>
              <span>{activeJob.signal}</span>
            </div>
            <div className="career-card-content">
              <small>{activeJob.time}</small>
              <h3>{activeJob.title}</h3>
              <p className="career-company">{activeJob.company}</p>
              <p>{activeJob.description}</p>
              <div className="career-tags">{activeJob.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
            <div className="career-scanline" />
          </article>
          <button className="career-side-card next" onClick={() => move(1)} aria-label={`Show next role: ${adjacentJob(1).title}`}><small>NEXT NODE</small><span>{adjacentJob(1).company}</span><b>{adjacentJob(1).title}</b></button>
        </div>
        <div className="career-controls"><button onClick={() => move(-1)} aria-label="Previous experience">←</button><div className="career-dots">{experience.map((job, index) => <button className={index === activeIndex ? 'active' : ''} onClick={() => setActiveIndex(index)} aria-label={`Show ${job.title} at ${job.company}`} key={job.company} />)}</div><button onClick={() => move(1)} aria-label="Next experience">→</button></div>
      </div>

      <div className="experience-layout"><div className="tool-cloud"><p className="eyebrow">Working toolkit · {toolkitGroups.reduce((total, group) => total + group.items.length, 0)} capabilities</p><div className="tool-groups">{toolkitGroups.map((group) => <div className="tool-group" key={group.label}><h3>{group.label}</h3><div className="tools">{group.items.map((tool) => <span key={tool}>{tool}</span>)}</div></div>)}</div></div></div>
    </section>
  );
}

export function ContactSection() {
  const [formStatus, setFormStatus] = useState('');
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`);
    const body = encodeURIComponent(`${form.get('message')}\n\nReply to: ${form.get('email')}`);
    window.location.href = `mailto:codezilar@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus('Opening your email client…');
  }

  return (
    <section id="contact" className="contact section-pad">
      <div className="contact-orbit" />
      <div className="section-kicker"><b>05</b><span>Start a conversation</span></div>
      <div className="contact-content">
        <div className="contact-intro">
          <p className="contact-status"><i /> Open to thoughtful opportunities</p>
          <h2>Have a complex<br /><em>thing to untangle?</em></h2>
          <p className="contact-lede">Tell me what you&apos;re working on. I&apos;m interested in thoughtful problems, good people, and the space between disciplines.</p>
          <div className="contact-details">
            <div><small>Preferred channel</small><a className="contact-email" href="mailto:codezilar@gmail.com">codezilar@gmail.com <span>↗</span></a></div>
            <div><small>Typical response</small><strong>Within 1–2 working days</strong></div>
          </div>
        </div>
        <div className="contact-form-card">
          <div className="form-card-heading"><div><span className="form-index">ENQUIRY / 01</span><h3>Send a brief</h3></div><span className="form-signal">SECURE CHANNEL</span></div>
          <form onSubmit={handleSubmit} className="contact-form">
            <label htmlFor="contact-name">Your name<input id="contact-name" name="name" required placeholder="Name" autoComplete="name" /></label>
            <label htmlFor="contact-email">Your email<input id="contact-email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></label>
            <label htmlFor="contact-message">What are you working on?<textarea id="contact-message" name="message" required rows={4} placeholder="A few words about the project…" /></label>
            <button className="button button-primary" type="submit">Send enquiry <span>↗</span></button>
            <small className="form-status" aria-live="polite">{formStatus}</small>
          </form>
        </div>
      </div>
      <div className="contact-footer"><span>Elsewhere</span><div className="contact-links"><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a><button onClick={() => window.print()}>Download CV ↓</button></div></div>
    </section>
  );
}

export function SiteFooter() {
  return <footer><span>© 2026 Goodness Ehimen</span><span>Made with curiosity ✦</span><a href="#top">Back to top ↑</a></footer>;
}
