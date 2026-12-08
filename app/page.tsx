"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, Layers3, Menu,
  MessageCircle, MoveUpRight, Route, X, Target, ClipboardList, Workflow,
  FileText, Lightbulb, ChartNoAxesCombined, ShieldCheck
} from "lucide-react";

const portfolioUrl = "https://ezekiel-ayodeji-portfolio.vercel.app";

const services = [
  {
    number: "01",
    icon: Compass,
    title: "Product Management & Strategy",
    intro: "Make the right things clear before investing time and resources in building them.",
    items: ["Product discovery and problem definition", "Product strategy and opportunity assessment", "MVP scope and feature prioritisation", "Product roadmaps and release planning"],
    outcome: "A clear direction, a focused scope and a practical plan."
  },
  {
    number: "02",
    icon: Layers3,
    title: "Technical Product Delivery",
    intro: "Translate business needs into requirements that teams can understand, build and validate.",
    items: ["Product requirements documents (PRDs)", "User stories and acceptance criteria", "Backlog and sprint organisation", "Developer, designer and QA coordination"],
    outcome: "Shared understanding and better-controlled product delivery."
  },
  {
    number: "03",
    icon: Route,
    title: "Project & Operational Management",
    intro: "Bring structure, visibility and accountability to complex work.",
    items: ["Project plans, schedules and milestones", "Workstream and stakeholder coordination", "Progress tracking and reporting", "Process review and operational improvement"],
    outcome: "A coordinated team with visible progress and clear ownership."
  }
];

const deliverables = [
  { icon: FileText, type: "PRODUCT DEFINITION", title: "Product Requirements Document", desc: "The problem, users, goals, scope, requirements and acceptance criteria in one shared reference." },
  { icon: Target, type: "EARLY-STAGE PLANNING", title: "MVP Scope & Prioritisation", desc: "A reasoned first release: what matters now, what can wait and why." },
  { icon: ChartNoAxesCombined, type: "PRODUCT DIRECTION", title: "Roadmap & Release Plan", desc: "A view of priorities, dependencies and intended outcomes over time." },
  { icon: ClipboardList, type: "PROJECT CONTROL", title: "Project Plan & Status Report", desc: "Milestones, responsibilities, risks and progress made easy to follow." }
];

const principles = [
  ["Understand before solving", "Start with the real problem, the people affected and the outcome that matters."],
  ["Make the work clear", "Turn ambiguity into requirements, decisions and responsibilities people can act on."],
  ["Prioritise with purpose", "Balance value, effort, risk and constraints instead of treating every request as urgent."],
  ["Keep delivery visible", "Communicate progress, surface blockers early and make ownership clear."]
];

function BrandMark() {
  return <a className="brand" href="#home" aria-label="ERA Product and Project home"><span className="brand-symbol">ERA<span>.</span></span><span className="brand-caption">PRODUCT & PROJECT</span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["Services", "#services"], ["How I work", "#approach"], ["Deliverables", "#deliverables"], ["About", "#about"]];

  return (
    <main id="home">
      <header className="site-header">
        <div className="nav-wrap">
          <BrandMark />
          <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15}/></a>
          </nav>
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT PRODUCT & PROJECT PRACTICE</div>
          <h1>Good ideas need<br/><em>clear direction.</em></h1>
          <p className="hero-lede">I help businesses define the right products, organise complex work and bring teams together to deliver with purpose.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contact">Discuss a project <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#services">Explore services <ArrowDown size={16}/></a>
          </div>
          <div className="hero-signature"><span className="signature-rule"/> OLUSOLA AYODEJI EZEKIEL <span className="signature-dot">·</span> ERA</div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration representing clarity and structured delivery">
          <div className="art-topline"><span>THINK CLEARLY</span><span>01 / 04</span></div>
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-core"><span>ERA</span><small>IDEA → OUTCOME</small></div>
          <div className="art-node node-a"><Lightbulb size={17}/><span>IDEA</span></div>
          <div className="art-node node-b"><Workflow size={17}/><span>STRUCTURE</span></div>
          <div className="art-node node-c"><Check size={17}/><span>DELIVERY</span></div>
          <div className="art-bottomline"><span>CLARITY IN THINKING</span><span>CONFIDENCE IN DELIVERY</span></div>
          <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
        </div>
        <div className="hero-bottom"><span>PRODUCT THINKING</span><span>PROJECT LEADERSHIP</span><span>DELIVERY DISCIPLINE</span><span className="scroll-note">SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-grid">
          <p className="eyebrow light-eyebrow">THE WORK I DO</p>
          <h2>From a promising idea<br/>to <em>work that moves.</em></h2>
          <p className="intro-text">A strong idea is only the beginning. Progress comes from understanding what needs to happen, making the work manageable and keeping everyone aligned as it moves forward.</p>
        </div>
      </section>

      <section className="section-shell section-pad" id="services">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line"/> WHAT I CAN HELP WITH</p><h2>Three ways to move<br/><em>your work forward.</em></h2></div>
          <p className="heading-aside">Practical support shaped around the challenge, the people involved and the result you need.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return <article className="service-card" key={service.number}>
              <div className="service-top"><span>{service.number} / SERVICE</span><Icon size={22} strokeWidth={1.5}/></div>
              <h3>{service.title}</h3><p className="service-intro">{service.intro}</p>
              <ul>{service.items.map(item => <li key={item}><span className="list-check"><Check size={12}/></span>{item}</li>)}</ul>
              <div className="service-outcome"><span>WHAT THIS CREATES</span><p>{service.outcome}</p></div>
            </article>;
          })}
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-shell approach-grid">
          <div className="approach-heading">
            <p className="eyebrow light-eyebrow"><span className="eyebrow-line"/> MY CONVICTION</p>
            <h2>Clarity should<br/>come before<br/><em>activity.</em></h2>
            <p>Busy is not the same as progress. Before pushing work forward, I believe in making sure we understand what we are trying to achieve and why it matters.</p>
            <a className="light-link" href="#contact">Let’s put that into practice <ArrowUpRight size={16}/></a>
          </div>
          <div className="principle-list">
            {principles.map(([title, body], i) => <div className="principle" key={title}><span className="principle-num">0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight className="principle-arrow" size={18}/></div>)}
          </div>
        </div>
      </section>

      <section className="section-shell section-pad deliverables-section" id="deliverables">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line"/> THE OUTPUT, NOT JUST THE ACTIVITY</p><h2>Clear thinking.<br/><em>Tangible work.</em></h2></div>
          <p className="heading-aside">Good delivery leaves useful things behind: decisions, documents and plans that teams can work from.</p>
        </div>
        <div className="deliverable-grid">
          {deliverables.map((item, i) => {
            const Icon = item.icon;
            return <article className="deliverable-card" key={item.title}>
              <div className="deliverable-icon"><Icon size={21} strokeWidth={1.5}/><span>0{i+1}</span></div>
              <p className="eyebrow deliverable-type">{item.type}</p><h3>{item.title}</h3><p>{item.desc}</p>
              <span className="sample-note">ILLUSTRATIVE DELIVERABLE</span>
            </article>;
          })}
        </div>
        <p className="disclaimer"><ShieldCheck size={16}/> These are examples of typical outputs, not client documents. Every engagement is tailored to its context.</p>
      </section>

      <section className="about-section" id="about">
        <div className="section-shell about-grid">
          <div className="about-label"><p className="eyebrow"><span className="eyebrow-line"/> A LITTLE ABOUT ME</p><span className="about-index">ERA / 2026</span></div>
          <div className="about-content">
            <h2>Product thinking.<br/>Project discipline.<br/><em>A practical mindset.</em></h2>
            <p className="about-lede">I’m Olusola Ayodeji Ezekiel — a product management and project delivery professional who enjoys making complex work easier to understand and move forward.</p>
            <p>My work brings together product discovery, requirements definition, technical delivery coordination and project leadership. I work across the detail and the bigger picture: understanding the need, shaping a workable plan, aligning people and keeping execution on track.</p>
            <p>My background also includes more than a decade of project and construction management experience. That foundation has shaped how I approach planning, accountability, coordination and delivery under real-world constraints.</p>
            <div className="strength-tags"><span>PRODUCT STRATEGY</span><span>REQUIREMENTS CLARITY</span><span>AGILE DELIVERY</span><span>PROJECT LEADERSHIP</span><span>STAKEHOLDER ALIGNMENT</span></div>
          </div>
        </div>
      </section>

      <section className="portfolio-cta">
        <div className="section-shell portfolio-inner">
          <div><p className="eyebrow light-eyebrow">SEE THE WORK IN PRACTICE</p><h2>Curious about<br/>what I’ve <em>worked on?</em></h2><p>Explore the portfolio for product work, delivery examples and the thinking behind selected projects.</p></div>
          <a className="portfolio-button" href={portfolioUrl} target="_blank" rel="noreferrer"><span>Explore my portfolio</span><span className="portfolio-arrow"><MoveUpRight size={22}/></span></a>
          <span className="portfolio-watermark">ERA</span>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line"/> START A CONVERSATION</p><h2>Have something<br/>to <em>move forward?</em></h2><p>Tell me what you’re working on, where things feel stuck or what you’re hoping to achieve. We can start with a straightforward conversation.</p></div>
        <div className="contact-panel"><MessageCircle size={25} strokeWidth={1.4}/><h3>Let’s talk about the work.</h3><p>For contact details and a direct way to reach me, visit my professional portfolio.</p><a className="button button-dark" href={portfolioUrl} target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={17}/></a><span className="contact-footnote">OLUSOLA AYODEJI EZEKIEL · ERA</span></div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-main"><BrandMark/><p>Clarity in thinking.<br/>Structure in planning.<br/>Confidence in delivery.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT MANAGEMENT & PROJECT DELIVERY SERVICES</span><a href={portfolioUrl} target="_blank" rel="noreferrer">PORTFOLIO <ArrowUpRight size={12}/></a></div>
      </footer>
    </main>
  );
}
