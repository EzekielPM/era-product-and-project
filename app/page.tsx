"use client";

import { useState } from "react";
import BookingModal from "./components/BookingModal";
import ThemeToggle from "./components/ThemeToggle";
import {
  ArrowDown, ArrowUpRight, Check, Compass, Layers3, Menu,
  MessageCircle, MoveUpRight, Route, X, Target, ClipboardList, Workflow,
  FileText, Lightbulb, ChartNoAxesCombined, ShieldCheck, Linkedin, CalendarDays, Mail
} from "lucide-react";

const portfolioUrl = "https://ezekiel-ayodeji-portfolio.vercel.app";
const whatsappUrl = "https://wa.me/2349015934337";
const linkedinUrl = "https://www.linkedin.com/in/ayodeji-ezekiel-olusola/";

const services = [
  {
    number: "01",
    icon: Compass,
    title: "Product Management & Strategy",
    intro: "Have an idea but feel unsure what to build first? I help you understand the problem, the people you are building for and which parts of the idea deserve attention first.",
    items: ["Product discovery and problem definition", "Product strategy and opportunity assessment", "MVP scope and feature prioritisation", "Product roadmaps and release planning"],
    outcome: "A clear direction, a focused scope and a practical plan."
  },
  {
    number: "02",
    icon: Layers3,
    title: "Technical Product Delivery",
    intro: "When a product idea is ready to move into development, I help turn conversations and business needs into clear instructions that designers, developers and testers can work from.",
    items: ["Product requirements documents (PRDs)", "User stories and acceptance criteria", "Backlog and sprint organisation", "Developer, designer and QA coordination"],
    outcome: "Shared understanding and better-controlled product delivery."
  },
  {
    number: "03",
    icon: Route,
    title: "Project & Operational Management",
    intro: "When several people, tasks or deadlines need to come together, I help organise the work, make responsibilities clear and keep progress visible.",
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


const workSamples = [
  { code: "01", type: "PRODUCT DEFINITION", title: "MVP scope canvas", desc: "A focused first release, with the user problem, core journey, must-have features and what can wait.", meta: "FIRST RELEASE", rows: ["User problem & target audience", "Core journey and key actions", "Must-have / later / out of scope"], tags: ["Problem", "MVP", "Priorities"] },
  { code: "02", type: "REQUIREMENTS", title: "Product requirements document", desc: "A shared reference that helps business, design, engineering and QA work from the same understanding.", meta: "PRODUCT BRIEF", rows: ["Context, goals and success measures", "Functional requirements", "User stories & acceptance criteria"], tags: ["PRD", "Stories", "Acceptance"] },
  { code: "03", type: "GO-TO-MARKET", title: "GTM launch plan", desc: "A practical launch view covering audience, positioning, channels, readiness, owners and follow-through.", meta: "LAUNCH READINESS", rows: ["Audience & value proposition", "Channels, activities and owners", "Launch checklist & feedback loop"], tags: ["Audience", "Channels", "Launch"] },
  { code: "04", type: "DECISION SUPPORT", title: "Prioritisation framework", desc: "A transparent way to compare requests using value, effort, risk and strategic fit.", meta: "DECISION MATRIX", rows: ["Define evaluation criteria", "Compare options consistently", "Record trade-offs and rationale"], tags: ["RICE", "MoSCoW", "Trade-offs"] },
  { code: "05", type: "PRODUCT DIRECTION", title: "Roadmap & release view", desc: "A clear picture of what is being worked on, what depends on what and what each release is meant to achieve.", meta: "DELIVERY HORIZON", rows: ["Now — agreed priorities", "Next — validated follow-on work", "Later — options to revisit"], tags: ["Now", "Next", "Later"] },
  { code: "06", type: "DELIVERY CONTROL", title: "Project health report", desc: "A concise view of progress, decisions, risks, blockers and the actions needed to keep work moving.", meta: "WEEKLY DELIVERY VIEW", rows: ["Milestones & progress", "Risks, blockers and decisions", "Owners and next actions"], tags: ["Status", "Risks", "Actions"] }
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
  const [contactOpen, setContactOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["Services", "#services"], ["How I work", "#approach"], ["Deliverables", "#deliverables"], ["About", "#about"]];

  return (
    <main id="home">
      <header className="site-header">
        <div className="nav-wrap">
          <BrandMark />
          <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
            <button className="nav-contact" type="button" onClick={() => { closeMenu(); setContactOpen(true); }}>Get in touch <ArrowUpRight size={15}/></button>
          </nav>
          <ThemeToggle />
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT PRODUCT & PROJECT PRACTICE</div>
          <h1>Good ideas need<br/><em>clear direction.</em></h1>
          <p className="hero-lede">I help businesses define the right products, organise complex work and bring teams together to deliver with purpose.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="/discuss">Discuss a project <ArrowUpRight size={17}/></a>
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
          <p className="intro-text">You might have an idea you want to turn into a product, a team that needs clearer direction, or a project that has become difficult to coordinate. My role is to help you work out what needs to happen next, put a sensible plan around it and keep the people involved moving in the same direction.</p>
        </div>
      </section>

      <section className="section-shell section-pad" id="services">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line"/> WHAT I CAN HELP WITH</p><h2>Three ways to move<br/><em>your work forward.</em></h2></div>
          <p className="heading-aside">You do not need to arrive with everything figured out. We can start with the problem you are trying to solve and work out what kind of support makes sense.</p>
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

        <div className="showcase-heading">
          <div><p className="eyebrow"><span className="eyebrow-line"/> EXAMPLES OF THE WORK</p><h3>Not just advice.<br/><em>Useful working tools.</em></h3></div>
          <p>Here are examples of the documents, frameworks and planning tools that can come out of the work. They are illustrative previews, not client-confidential documents or claims of past engagements.</p>
        </div>
        <div className="work-sample-grid">
          {workSamples.map((sample) => <article className="work-sample" key={sample.code}>
            <div className="work-sample-top"><span>{sample.code} / {sample.type}</span><span className="sample-status">WORKING EXAMPLE</span></div>
            <div className="sample-sheet">
              <div className="sample-sheet-head"><span>ERA / {sample.meta}</span><span>OVERVIEW</span></div>
              <h4>{sample.title}</h4>
              <div className="sample-rule"/>
              {sample.rows.map((line, index) => <div className="sample-row" key={line}><span className="sample-row-num">0{index+1}</span><span>{line}</span><i/></div>)}
              <div className="sample-tags">{sample.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
            <h4 className="work-sample-title">{sample.title}</h4><p>{sample.desc}</p>
          </article>)}
        </div>
        <p className="showcase-footnote"><ShieldCheck size={15}/> The format is adapted to the actual business, product, team and stage of work. No one-size-fits-all templates.</p>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-shell approach-grid">
          <div className="approach-heading">
            <p className="eyebrow light-eyebrow"><span className="eyebrow-line"/> MY CONVICTION</p>
            <h2>Clarity should<br/>come before<br/><em>activity.</em></h2>
            <p>Busy is not the same as progress. Before pushing work forward, I believe in making sure we understand what we are trying to achieve and why it matters.</p>
            <a className="light-link" href="/discuss">Let’s put that into practice <ArrowUpRight size={16}/></a>
          </div>
          <div className="principle-list">
            {principles.map(([title, body], i) => <div className="principle" key={title}><span className="principle-num">0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight className="principle-arrow" size={18}/></div>)}
          </div>
        </div>
      </section>

      <section className="section-shell section-pad deliverables-section" id="deliverables">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line"/> THE OUTPUT, NOT JUST THE ACTIVITY</p><h2>Clear thinking.<br/><em>Tangible work.</em></h2></div>
          <p className="heading-aside">These are some of the practical things I may prepare during an engagement. The right outputs depend on the problem, the team and how much work has already been done.</p>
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


      <section className="trust-section">
        <div className="section-shell trust-inner">
          <div><p className="eyebrow"><span className="eyebrow-line"/> WHAT YOU CAN EXPECT</p><h2>A working relationship<br/><em>built on clarity.</em></h2></div>
          <div className="trust-points">
            <article><span>01</span><div><h3>Agreed scope</h3><p>We define what is included, what is not and what a useful outcome looks like before work begins.</p></div></article>
            <article><span>02</span><div><h3>Decisions in the open</h3><p>Important choices, assumptions and changes are documented so people are not left guessing.</p></div></article>
            <article><span>03</span><div><h3>Visible progress</h3><p>You know what has moved, what is blocked and what needs attention next.</p></div></article>
            <article><span>04</span><div><h3>A useful handover</h3><p>Work is organised so the team can understand what has been decided and continue with confidence.</p></div></article>
            <article><span>05</span><div><h3>Room for what comes next</h3><p>Where ongoing support is useful, we agree the next phase clearly so improvements and delivery do not lose momentum.</p></div></article>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-shell about-grid">
          <div className="about-label"><p className="eyebrow"><span className="eyebrow-line"/> A LITTLE ABOUT ME</p><span className="about-index">ERA / 2026</span></div>
          <div className="about-content">
            <h2>Product thinking.<br/>Project discipline.<br/><em>A practical mindset.</em></h2>
            <p className="about-lede">I’m Olusola Ayodeji Ezekiel. I work with people who have something important to build or deliver, but need more clarity around the work, the decisions or the people involved.</p>
            <p>In product work, that can mean getting closer to the problem before a team starts building, deciding what belongs in an early version, writing requirements or helping a delivery team stay aligned. In project work, it can mean organising activities, tracking milestones, working through dependencies and making sure important decisions do not get lost.</p>
            <p>Before focusing on product management, I spent more than a decade working in project and construction management. That experience still shapes how I work: plans need to make sense in the real world, responsibilities should be clear, and progress should be visible rather than assumed.</p>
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
        <div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line"/> START A CONVERSATION</p><h2>Have something<br/>to <em>move forward?</em></h2><p>You may already know exactly what you need, or you may just know that something is not working as well as it should. Either is a good place to start. Share a little context and we can work out whether I can help.</p></div>
        <div className="contact-panel"><MessageCircle size={25} strokeWidth={1.4}/><h3>Let’s talk about the work.</h3><p>Choose the way that works best for you. You can book a call, send a WhatsApp message or connect with me on LinkedIn.</p><button className="button button-dark" type="button" onClick={() => setContactOpen(true)}>Get in touch <ArrowUpRight size={17}/></button><span className="contact-footnote">OLUSOLA AYODEJI EZEKIEL · ERA</span></div>
      </section>

      {contactOpen && <div className="contact-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setContactOpen(false); }}><section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title"><button className="contact-modal-close" type="button" aria-label="Close contact options" onClick={() => setContactOpen(false)}><X size={20}/></button><p className="eyebrow"><span className="eyebrow-line"/> GET IN TOUCH</p><h2 id="contact-modal-title">Let’s start with a conversation.</h2><p className="contact-modal-intro">You can book a short introductory call, message me directly or connect professionally. Choose whichever feels easiest.</p><button className="contact-option contact-option-button" type="button" onClick={() => { setContactOpen(false); setBookingOpen(true); }}><span className="contact-option-icon"><CalendarDays/></span><span><strong>Book an introductory call</strong><small>Choose a convenient time for a 30-minute conversation.</small></span><ArrowUpRight/></button><a className="contact-option" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="contact-option-icon"><MessageCircle/></span><span><strong>Message me on WhatsApp</strong><small>Send a quick message and tell me what you have in mind.</small></span><ArrowUpRight/></a><a className="contact-option" href={linkedinUrl} target="_blank" rel="noreferrer"><span className="contact-option-icon"><Linkedin/></span><span><strong>Connect on LinkedIn</strong><small>View my profile or start a professional conversation.</small></span><ArrowUpRight/></a><a className="contact-modal-email" href="mailto:Olusola40@gmail.com"><Mail size={15}/> Prefer email? Olusola40@gmail.com</a></section></div>}

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

      <footer className="site-footer">
        <div className="section-shell footer-main"><BrandMark/><p>Clarity in thinking.<br/>Structure in planning.<br/>Confidence in delivery.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT MANAGEMENT & PROJECT DELIVERY SERVICES</span><a href={portfolioUrl} target="_blank" rel="noreferrer">PORTFOLIO <ArrowUpRight size={12}/></a><a href="/discuss">DISCUSS A PROJECT <ArrowUpRight size={12}/></a></div>
      </footer>
    </main>
  );
}
