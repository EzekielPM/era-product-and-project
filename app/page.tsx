"use client";

import Link from "next/link";
import { useState } from "react";
import BookingModal from "./components/BookingModal";
import ThemeToggle from "./components/ThemeToggle";
import {
  ArrowUpRight, Compass, Layers3, Menu, MessageCircle, MoveUpRight, Route, X,
  Target, ClipboardList, FileText, ChartNoAxesCombined, ShieldCheck, Linkedin, CalendarDays, Mail,
  HardHat, CreditCard, Waves, Workflow, BookOpen, Table2, MessageSquare, Users, Zap, Sparkles, PanelsTopLeft
} from "lucide-react";

const portfolioUrl = "https://ezekiel-ayodeji-portfolio.vercel.app";
const whatsappUrl = "https://wa.me/2349015934337";
const linkedinUrl = "https://www.linkedin.com/in/ayodeji-ezekiel-olusola/";

const serviceIcons: Record<string, typeof Compass> = {
  "product-management-strategy": Compass,
  "technical-product-delivery": Layers3,
  "customer-acquisition-crm-retention": Target,
  "project-operations-igaming": Route,
  "construction-project-support": HardHat
};

import { services as serviceCatalogue } from "./services/serviceData";


const deliverables = [
  { icon: FileText, type: "PRODUCT DEFINITION", title: "Product Requirements Document", desc: "The problem, users, goals, scope, requirements and acceptance criteria in one shared reference." },
  { icon: Target, type: "EARLY-STAGE PLANNING", title: "MVP Scope & Prioritisation", desc: "A reasoned first release: what matters now, what can wait and why." },
  { icon: ChartNoAxesCombined, type: "PRODUCT DIRECTION", title: "Roadmap & Release Plan", desc: "A view of priorities, dependencies and intended outcomes over time." },
  { icon: ClipboardList, type: "PROJECT CONTROL", title: "Project Plan & Status Report", desc: "Milestones, responsibilities, risks and progress made easy to follow." }
];


const workSamples = [
  {
    code: "01", type: "COMMERCE & MARKETPLACE", category: "Commerce & marketplace",
    title: "Making buying and selling feel more dependable",
    desc: "Product work around a marketplace experience for vendors and buyers. Focus areas included how sellers present their products, how buyers build confidence and how community features can support discovery and engagement.",
    role: "Product management & feature development",
    work: ["Worked on storefront and vendor experience requirements", "Developed trust-focused journeys including escrow and proof of delivery", "Shaped community, group and promotional features"],
    status: "Live; optimisation ongoing",
    tags: ["Marketplace", "Trust flows", "Vendor tools"]
  },
  {
    code: "02", type: "PRODUCT DOCUMENTATION & BUILD", category: "Football supporter community",
    title: "Building a home for football supporter communities",
    desc: "Defined the product experience for a football supporter community, covering club discovery, banter groups, predictions, leaderboards and moderation. The work is implemented across web and Android, with validation still in progress.",
    role: "Product definition, requirements & delivery coordination",
    work: ["Prepared and secured approval for the PRD and FRS", "Defined club allegiance, group, prediction and leaderboard journeys", "Supported web and Android implementation and ongoing testing"],
    status: "Web and Android builds in testing",
    tags: ["PRD & FRS", "User journeys", "Testing"]
  },
  {
    code: "03", type: "EARLY-STAGE PRODUCT BUILD", category: "Queue management",
    title: "Giving customers a clearer view of the queue",
    desc: "An early product concept for restaurants and food businesses. Customers join a queue by QR code or with staff assistance, then follow their place in the queue through a browser instead of repeatedly asking for updates.",
    role: "Product concept, scope & early implementation",
    work: ["Defined the customer and staff-assisted queue journeys", "Selected a web-first approach for live browser updates", "Set up the Next.js and Supabase project foundation"],
    status: "Early development",
    tags: ["Service design", "QR journey", "Web app"]
  },
  {
    code: "04", type: "PROPERTY MANAGEMENT", category: "Property management",
    title: "Making property operations easier to manage",
    desc: "Product discovery and requirements work for a property-management platform. The focus is on making permissions, responsibilities, approvals and records clear enough to support real property operations.",
    role: "Product discovery, decision documentation & requirements",
    work: ["Defined organisation, property and responsibility-based access principles", "Worked through dual approval and sensitive-action rules", "Documented subscription, owner onboarding and data-retention decisions"],
    status: "Documented; development in progress",
    tags: ["Permissions", "Workflows", "Product rules"]
  },
  {
    code: "05", type: "MVP DEFINITION & DELIVERY", category: "Utility payments",
    title: "Defining a practical first release for bill payments",
    desc: "Worked across product definition and delivery coordination for a utility bill-payment platform. The work included shaping the MVP, organising the backlog and helping the team understand what needed to be ready for delivery.",
    role: "Product Intern → Lead Product Manager / Scrum Master",
    work: ["Defined the MVP scope and an eight-week delivery roadmap", "Organised 42 Jira backlog items and priorities", "Coordinated Figma user flows, QA and security planning"],
    status: "MVP scope and delivery planning",
    tags: ["MVP scope", "Roadmap", "Backlog"]
  }
];

const principles = [
  ["Understand before solving", "Start with the real problem, the people affected and the outcome that matters."],
  ["Make the work clear", "Turn ambiguity into requirements, decisions and responsibilities people can act on."],
  ["Prioritise with purpose", "Balance value, effort, risk and constraints instead of treating every request as urgent."],
  ["Keep delivery visible", "Communicate progress, surface blockers early and make ownership clear."]
];

function BrandMark() {
  return <a className="brand" href="#home" aria-label="ERA Product and Project home">
    <svg className="brand-emblem" viewBox="0 0 44 44" role="img" aria-label="ERA monogram mark">
      <path d="M7 7h30v30H7z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M15 14h15M15 14v16M15 22h12M15 30h15M29 14v16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square"/>
      <path d="M29 22l5 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square"/>
    </svg>
    <span className="brand-wordmark"><span className="brand-symbol">ERA<span>.</span></span><span className="brand-caption">PRODUCT & PROJECT</span></span>
  </a>;
}

const toolGroups = [
  { title: "Product planning and roadmaps", tools: [
    { name: "Jira", slug: "jira", colour: "2684FF" }, { name: "Trello", slug: "trello", colour: "0052CC" },
    { name: "Roadmunk", initials: "R" }, { name: "Productboard", slug: "productboard", colour: "5E6AD2" }, { name: "Aha!", initials: "A" }
  ]},
  { title: "Design and collaboration", tools: [
    { name: "Figma", slug: "figma", colour: "F24E1E" }, { name: "Miro", slug: "miro", colour: "FFD02F" }, { name: "Canva", slug: "canva", colour: "00C4CC" }
  ]},
  { title: "Build, cloud and AI", tools: [
    { name: "GitHub", slug: "github", colour: "8B949E" }, { name: "Vercel", slug: "vercel", colour: "8B949E" },
    { name: "Cloudflare", slug: "cloudflare", colour: "F38020" }, { name: "Supabase", slug: "supabase", colour: "3ECF8E" },
    { name: "Claude", slug: "claude", colour: "D97757" }
  ]},
  { title: "Analytics and integrations", tools: [
    { name: "Google Analytics", slug: "googleanalytics", colour: "E37400" }, { name: "Paystack", initials: "P" },
    { name: "Flutterwave", initials: "F" }, { name: "Firebase", slug: "firebase", colour: "FFCA28" },
    { name: "Zapier", slug: "zapier", colour: "FF4A00" }, { name: "Make", slug: "make", colour: "6D00CC" },
    { name: "Microsoft Excel", slug: "microsoftexcel", colour: "217346" }, { name: "Google Docs", slug: "googledocs", colour: "4285F4" },
    { name: "Microsoft Word", slug: "microsoftword", colour: "2B579A" },
  ]},
  { title: "CRM and customer engagement", tools: [
    { name: "Customer.io", slug: "customerio", colour: "2C6BED" },
    { name: "Fast Track", slug: "fasttrack", colour: "2D6A4F" },
    { name: "BetConstruct", slug: "betconstruct", colour: "1D3557" },
    { name: "Zoho", slug: "zoho", colour: "E42527" }
  ]}
];

const toolFallbackIcons: Record<string, typeof Sparkles> = {
  Roadmunk: Route, Aha: Sparkles, Paystack: CreditCard, Flutterwave: Waves,
  "Fast Track": Zap, BetConstruct: Workflow, "Google Docs": FileText,
  "Microsoft Word": FileText, "Microsoft Excel": Table2, "Google Analytics": ChartNoAxesCombined,
  "Customer.io": MessageSquare, Zoho: Users, "Productboard": PanelsTopLeft
};

function ToolLogo({ tool }: { tool: { name: string; slug?: string; colour?: string; initials?: string } }) {
  const [failed, setFailed] = useState(false);
  const FallbackIcon = toolFallbackIcons[tool.name] || Sparkles;
  return <span className="tool-badge">
    <span className="tool-logo" style={{ color: `#${tool.colour ?? "789582"}` }}>
      {tool.slug && !failed
        ? <img src={`https://cdn.simpleicons.org/${tool.slug}/${tool.colour ?? "789582"}`} alt="" loading="lazy" onError={() => setFailed(true)} />
        : <FallbackIcon size={17} strokeWidth={2.1} aria-hidden="true" />}
    </span>
    <span>{tool.name}</span>
  </span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["Services", "/services"], ["Selected work", "#work"], ["Approach", "#approach"], ["Insights", "#product-room"]];

  return (
    <main id="home">
      <header className="site-header">
        <div className="nav-wrap">
          <BrandMark />
          <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
            <a className="nav-portfolio" href={portfolioUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>View selected work <ArrowUpRight size={14}/></a>
            <button className="nav-contact" type="button" onClick={() => { closeMenu(); setContactOpen(true); }}>Get in touch <ArrowUpRight size={15}/></button>
          </nav>
          <ThemeToggle />
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero-redesign">
        <div className="hero-redesign-inner section-shell">
          <div className="hero-redesign-copy">
            <p className="hero-kicker">PRODUCTS. PROJECTS. PROGRESS.</p>
            <h1>Turning ideas<br/>into <em>impact.</em></h1>
            <p>Product Management, Project Delivery and Construction Consultancy — brought together to move important work forward.</p>
            <div className="hero-actions">
              <a className="button hero-primary" href="#work">Explore our work <ArrowUpRight size={17}/></a>
              <a className="button hero-secondary" href="/discuss">Talk to ERA <MessageCircle size={16}/></a>
            </div>
            <span className="hero-redesign-note">BUILD SMARTER. DELIVER BETTER.</span>
          </div>
          <div className="hero-portrait-wrap">
            <img src="/era-portrait.jpg" alt="Portrait of the person behind ERA Product & Project" fetchPriority="high" />
            <div className="hero-portrait-caption"><span>ERA / PRODUCT & PROJECT</span><strong>Clear thinking.<br/>Practical delivery.</strong></div>
          </div>
          <div className="hero-redesign-stamp"><ChartNoAxesCombined size={24}/><span>Clear thinking.<br/>Practical delivery.</span></div>
        </div>
        <div className="hero-redesign-bottom section-shell"><span>PRODUCT THINKING</span><span>PROJECT LEADERSHIP</span><span>CONSTRUCTION EXPERIENCE</span><span>LAGOS · WORKING GLOBALLY</span></div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-grid">
          <p className="eyebrow light-eyebrow">WHERE ERA GETS INVOLVED</p>
          <h2>When the work gets complex,<br/><em>make the next move clear.</em></h2>
          <p className="intro-text">An idea may need testing before anyone starts building. An existing product may need a better customer journey. A delivery team may need priorities, ownership and decisions brought back into focus. ERA provides practical support around those moments, shaped by the needs of the business and the people doing the work.</p>
        </div>
      </section>

      <section className="section-shell section-pad" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">SERVICES</p><h2>Support for products,<br/><em>customers and delivery.</em></h2></div>
          <p className="heading-aside">Choose the support you need, then explore the scope, typical duration and engagement options. <Link className="inline-service-link" href="/services">Browse all services <ArrowUpRight size={14}/></Link></p>
        </div>
        <div className="home-services-marquee" aria-label="Explore ERA services">
          <div className="home-services-track">
            {[0, 1].map((copy) => <div className="home-services-group" key={copy} aria-hidden={copy === 1}>
              {serviceCatalogue.map((service) => {
                const Icon = serviceIcons[service.slug] || Compass;
                return <Link className="home-service-card" href={`/services/${service.slug}`} key={service.slug} tabIndex={copy === 1 ? -1 : 0}>
                  <div className="home-service-top"><span>{service.number} / SERVICE</span><Icon size={22} strokeWidth={1.5}/></div>
                  <h3>{service.title}</h3>
                  <p>{service.short}</p>
                  <span className="home-service-footer">Explore this service <ArrowUpRight size={15}/></span>
                </Link>;
              })}
            </div>)}
          </div>
        </div>


        <section className="construction-practice" aria-labelledby="construction-heading">
          <div className="construction-practice-heading">
            <div><p className="eyebrow">CONSTRUCTION & BUILT ENVIRONMENT</p><h3 id="construction-heading">Experience across<br/><em>construction projects.</em></h3></div>
            <p>Explore selected construction and infrastructure work, alongside dedicated project planning, coordination and delivery support.</p>
          </div>
          <a className="construction-portfolio-card" href="https://ezekiel-ayodeji-construction-portfo.vercel.app/" target="_blank" rel="noreferrer" aria-label="Explore the construction portfolio">
            <div className="construction-portfolio-image">
              <img src="https://ezekiel-ayodeji-construction-portfo.vercel.app/assets/construction-profile-cover.jpg" alt="Construction project featured on the construction portfolio homepage" loading="lazy"/>
              <span className="construction-image-label">CONSTRUCTION PORTFOLIO</span>
            </div>
            <div className="construction-portfolio-copy">
              <span className="eyebrow">CONSTRUCTION PROJECT EXPERIENCE</span>
              <h4>Selected construction projects.</h4>
              <span className="construction-portfolio-link">View construction portfolio <span aria-hidden="true">↗</span></span>
            </div>
          </a>
        </section>

        <section className="capability-section" id="capabilities">
          <div className="capability-heading">
            <div><p className="eyebrow">CAPABILITIES</p><h3>From the first question<br/><em>to work that moves.</em></h3></div>
            <p>ERA brings product thinking, delivery discipline and practical project experience together. The focus is on making complex work easier to understand, organise and move forward.</p>
          </div>
          <div className="capability-grid">
            <article className="capability-card">
              <span className="capability-index">01 / PRODUCT & CUSTOMER</span>
              <h4>Find the right thing to build</h4>
              <p>Understand the people, problems and opportunities before committing time and resources.</p>
              <ul className="capability-list"><li>Product discovery and user research</li><li>Product strategy and MVP definition</li><li>Feature prioritisation and roadmapping</li><li>Customer journeys, CRM and retention</li><li>Sportsbook and iGaming product support</li></ul>
            </article>
            <article className="capability-card">
              <span className="capability-index">02 / DELIVERY & OPERATIONS</span>
              <h4>Make the work actionable</h4>
              <p>Translate decisions into clear requirements, ownership, plans and visible progress.</p>
              <ul className="capability-list"><li>PRDs, FRS and acceptance criteria</li><li>Backlog and sprint coordination</li><li>Project plans, schedules and milestones</li><li>Risk, dependency and QA coordination</li><li>Stakeholder alignment and reporting</li></ul>
            </article>
            <article className="capability-card">
              <span className="capability-index">03 / CONSTRUCTION PROJECTS</span>
              <h4>Bring structure to project work</h4>
              <p>Use practical construction and infrastructure project experience to support planning and coordination.</p>
              <ul className="capability-list"><li>Project scope and delivery planning</li><li>Work breakdown and milestone tracking</li><li>Resource and stakeholder coordination</li><li>Risk and issue monitoring</li><li>Progress reporting and handover support</li></ul>
            </article>
          </div>
          <div className="capability-tools-panel">
            <div className="capability-tools-heading">
              <div><span className="capability-index">THE ERA TOOLKIT</span><h4>Tools chosen for the work.</h4></div>
              <p>A practical mix for planning, design, collaboration, delivery, analytics and customer engagement.</p>
            </div>
            <div className="tool-directory-grid">
              {toolGroups.map(group => <article className="tool-directory-group" key={group.title}>
                <h5>{group.title}</h5>
                <div className="tool-logo-list">{group.tools.map(tool => <ToolLogo key={tool.name} tool={tool}/>)}</div>
              </article>)}
            </div>
          </div>
          <div className="capability-bottom">
            <p className="capability-statement"><strong>Tools serve the work. Good judgement, clear decisions and practical follow-through make the difference.</strong></p>
            <a href="/discuss">Talk through what you are working on <ArrowUpRight size={15}/></a>
          </div>
        </section>

        <div className="showcase-heading" id="work">
          <div><p className="eyebrow">WORK IN PRACTICE</p><h3>Different products.<br/><em>Real delivery challenges.</em></h3></div>
          <p>These examples show the kind of product decisions, delivery work and operational thinking ERA can support. Each project is at a different stage, and the status shown reflects that.</p>
        </div>
        <div className="work-sample-grid work-carousel">
          {workSamples.map((sample) => <article className="work-sample project-card" key={sample.code}>
            <div className="project-card-topline"><span className="project-number">{sample.code}</span><span className="project-type">{sample.type}</span><span className="sample-status">{sample.status}</span></div>
            <div className="project-card-body">
              <div className="project-overview">
                <p className="project-category">CASE NOTE</p>
                <h4 className="work-sample-title">{sample.title}</h4>
                <p className="project-description">{sample.desc}</p>
                <div className="project-role"><span>MY CONTRIBUTION</span><p>{sample.role}</p></div>
              </div>
              <div className="project-details">
                <p className="project-work-label">WORK AND DELIVERABLES</p>
                <div className="project-work">{sample.work.map((line,index)=><div className="project-work-row" key={line}><span>0{index+1}</span><p>{line}</p></div>)}</div>
                <div className="sample-tags">{sample.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
            </div>
          </article>)}
        </div>
        <p className="showcase-footnote"><ShieldCheck size={15}/> Project stages are stated as accurately as possible. Some work is still being tested or developed, and planned features are not presented as live features.</p>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-shell approach-grid">
          <div className="approach-heading">
            <p className="eyebrow light-eyebrow">HOW ERA WORKS</p>
            <h2>Understand first.<br/>Agree the work.<br/><em>Stay accountable.</em></h2>
            <p>No borrowed playbook or unnecessary process. The approach is shaped around the problem, the team, the available time and what a useful result needs to look like.</p>
            <a className="light-link" href="/discuss">Let’s put that into practice <ArrowUpRight size={16}/></a>
          </div>
          <div className="principle-list">
            {principles.map(([title, body], i) => <div className="principle" key={title}><span className="principle-num">0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight className="principle-arrow" size={18}/></div>)}
          </div>
        </div>
      </section>

      <section className="section-shell section-pad deliverables-section" id="deliverables">
        <div className="section-heading">
          <div><p className="eyebrow">PRACTICAL OUTPUTS</p><h2>Useful work you<br/><em>can take forward.</em></h2></div>
          <p className="heading-aside">Depending on the engagement, this may include documents, plans and working agreements that the team can use after the initial work is complete.</p>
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
          <div><p className="eyebrow">WORKING WITH ERA</p><h2>No guesswork about<br/><em>where things stand.</em></h2></div>
          <div className="trust-points">
            <article><span>01</span><div><h3>Agreed scope</h3><p>We define what is included, what is not and what a useful outcome looks like before work begins.</p></div></article>
            <article><span>02</span><div><h3>Decisions in the open</h3><p>Important choices, assumptions and changes are documented so people are not left guessing.</p></div></article>
            <article><span>03</span><div><h3>Visible progress</h3><p>You know what has moved, what is blocked and what needs attention next.</p></div></article>
            <article><span>04</span><div><h3>A useful handover</h3><p>Work is organised so the team can understand what has been decided and continue with confidence.</p></div></article>
            <article><span>05</span><div><h3>Room for what comes next</h3><p>Where ongoing support is useful, we agree the next phase clearly so improvements and delivery do not lose momentum.</p></div></article>
          </div>
        </div>
      </section>

      <section className="product-room-strip" id="product-room">
        <div className="section-shell product-room-inner">
          <div className="product-room-copy">
            <p className="eyebrow">IDEAS, CONVERSATIONS & PRACTICAL PRODUCT THINKING</p>
            <h2>Product Room <em>with Era.</em></h2>
            <p>Honest conversations and practical perspectives on product thinking, customer experience, growth, iGaming and the realities of getting work delivered.</p>
            <a href="https://www.youtube.com/@EraProductRoom" target="_blank" rel="noreferrer">Visit the YouTube channel <ArrowUpRight size={15}/></a>
          </div>
          <div className="product-room-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/epiyGrltK8Y?rel=0"
              title="Product Room with Era intro"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-shell about-grid">
          <div className="about-label"><p className="eyebrow">ABOUT THE PRACTICE</p><span className="about-index">ERA / PRODUCT & PROJECT</span></div>
          <div className="about-content">
            <h2>Product decisions<br/>and delivery support<br/><em>grounded in practice.</em></h2>
            <p className="about-lede">ERA is an independent product and project practice for businesses that need thoughtful product work and dependable delivery support.</p>
            <p>The work covers product discovery, requirements, customer journeys, prioritisation and delivery coordination, alongside construction consultation, briefs, BOQs, drawing preparation and HSE guidance. Support can be brought in for a defined piece of work or continued across planning, implementation and improvement.</p>
            <p>The practice brings together more than a decade of project and construction management experience with product management work across fintech, e-commerce and iGaming. That mix supports both digital product delivery and practical construction work, with attention to real constraints, clear responsibilities and work that can be checked.</p>
            <div className="strength-tags"><span>PRODUCT STRATEGY</span><span>REQUIREMENTS CLARITY</span><span>AGILE DELIVERY</span><span>PROJECT LEADERSHIP</span><span>STAKEHOLDER ALIGNMENT</span></div>
          </div>
        </div>
      </section>

      <section className="portfolio-cta">
        <div className="section-shell portfolio-inner">
          <div><p className="eyebrow light-eyebrow">SEE THE WORK IN PRACTICE</p><h2>See how the<br/><em>work takes shape.</em></h2><p>For a closer look at selected product work, responsibilities and project experience, visit the portfolio.</p></div>
          <a className="portfolio-button" href={portfolioUrl} target="_blank" rel="noreferrer"><span>Explore my portfolio</span><span className="portfolio-arrow"><MoveUpRight size={22}/></span></a>
          <span className="portfolio-watermark">ERA</span>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-copy"><p className="eyebrow">START A CONVERSATION</p><h2>Have something<br/>to <em>move forward?</em></h2><p>Whether the need is clear or still taking shape, start with a little context. ERA can help establish the right scope, the next step and whether the support is a good fit.</p></div>
        <div className="contact-panel"><MessageCircle size={25} strokeWidth={1.4}/><h3>Let’s talk about the work.</h3><p>Choose the way that works best for you. You can book a call, send a WhatsApp message or connect with me on LinkedIn.</p><button className="button button-dark" type="button" onClick={() => setContactOpen(true)}>Get in touch <ArrowUpRight size={17}/></button><span className="contact-footnote">ERA PRODUCT & PROJECT</span></div>
      </section>

      {contactOpen && <div className="contact-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setContactOpen(false); }}><section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title"><button className="contact-modal-close" type="button" aria-label="Close contact options" onClick={() => setContactOpen(false)}><X size={20}/></button><p className="eyebrow">GET IN TOUCH</p><h2 id="contact-modal-title">Let’s start with a conversation.</h2><p className="contact-modal-intro">You can book a short introductory call, message me directly or connect professionally. Choose whichever feels easiest.</p><button className="contact-option contact-option-button" type="button" onClick={() => { setContactOpen(false); setBookingOpen(true); }}><span className="contact-option-icon"><CalendarDays/></span><span><strong>Book an introductory call</strong><small>Choose a convenient time for a 30-minute conversation.</small></span><ArrowUpRight/></button><a className="contact-option" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="contact-option-icon"><MessageCircle/></span><span><strong>Message me on WhatsApp</strong><small>Send a quick message and tell me what you have in mind.</small></span><ArrowUpRight/></a><a className="contact-option" href={linkedinUrl} target="_blank" rel="noreferrer"><span className="contact-option-icon"><Linkedin/></span><span><strong>Connect on LinkedIn</strong><small>View my profile or start a professional conversation.</small></span><ArrowUpRight/></a><a className="contact-modal-email" href="mailto:Olusola40@gmail.com"><Mail size={15}/> Prefer email? Olusola40@gmail.com</a></section></div>}

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

      <footer className="site-footer">
        <div className="section-shell footer-main"><BrandMark/><p>Product strategy.<br/>Customer experience.<br/>Project and construction delivery.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT, PROJECT & CONSTRUCTION SUPPORT</span><a href={portfolioUrl} target="_blank" rel="noreferrer">PORTFOLIO <ArrowUpRight size={12}/></a><a href="/discuss">DISCUSS A PROJECT <ArrowUpRight size={12}/></a></div>
      </footer>
    </main>
  );
}
