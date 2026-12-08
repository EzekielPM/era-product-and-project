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
    intro: "I turn business needs and product decisions into clear work that designers, developers and testers can understand and deliver.",
    items: ["Product requirements documents (PRDs)", "User stories and acceptance criteria", "Backlog and sprint organisation", "Developer, designer and QA coordination"],
    outcome: "Shared understanding and better-controlled product delivery."
  },
  {
    number: "03",
    icon: Target,
    title: "Customer Acquisition, CRM & Retention",
    intro: "I help businesses make the customer journey clearer, from first contact and sign-up through engagement, repeat use and retention.",
    items: ["Customer acquisition journeys and funnel review", "CRM planning and customer segmentation", "Lifecycle communication and campaign journeys", "Engagement, loyalty and retention improvements"],
    outcome: "A more joined-up customer journey, with clearer ways to attract and keep customers."
  },
  {
    number: "04",
    icon: Route,
    title: "Project, Operations & iGaming Support",
    intro: "I organise complex work and support product and operational teams, including businesses in sportsbook and iGaming.",
    items: ["Project plans, schedules and delivery milestones", "Sportsbook product flows and customer journeys", "Promotions, bonus and CRM experience planning", "Workstream coordination, reporting and process improvement"],
    outcome: "Clear ownership, coordinated delivery and customer experiences that are easier to manage."
  }
];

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
  { title: "Analytics, CRM and integrations", tools: [
    { name: "Google Analytics", slug: "googleanalytics", colour: "E37400" }, { name: "Paystack", initials: "P" },
    { name: "Flutterwave", initials: "F" }, { name: "Firebase", slug: "firebase", colour: "FFCA28" },
    { name: "Zapier", slug: "zapier", colour: "FF4A00" }, { name: "Make", slug: "make", colour: "6D00CC" },
    { name: "Microsoft Excel", slug: "microsoftexcel", colour: "217346" }, { name: "Google Docs", slug: "googledocs", colour: "4285F4" },
    { name: "Microsoft Word", slug: "microsoftword", colour: "2B579A" }
  ]}
];

function ToolLogo({ tool }: { tool: { name: string; slug?: string; colour?: string; initials?: string } }) {
  const [failed, setFailed] = useState(false);
  return <span className="tool-badge">
    <span className="tool-logo">{tool.slug && !failed ? <img src={`https://cdn.simpleicons.org/${tool.slug}/${tool.colour ?? "789582"}`} alt="" loading="lazy" onError={() => setFailed(true)} /> : <b>{tool.initials ?? tool.name.slice(0,2).toUpperCase()}</b>}</span>
    <span>{tool.name}</span>
  </span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["Services", "#services"], ["How we work", "#approach"], ["Tools", "#capabilities"], ["Product Room", "#product-room"]];

  return (
    <main id="home">
      <header className="site-header">
        <div className="nav-wrap">
          <BrandMark />
          <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
            <a className="nav-portfolio" href={portfolioUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>Explore portfolio <ArrowUpRight size={14}/></a>
            <button className="nav-contact" type="button" onClick={() => { closeMenu(); setContactOpen(true); }}>Get in touch <ArrowUpRight size={15}/></button>
          </nav>
          <ThemeToggle />
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow">INDEPENDENT PRODUCT & PROJECT PRACTICE</div>
          <h1>Good ideas need<br/><em>clear direction.</em></h1>
          <p className="hero-lede">I help businesses define the right products, organise complex work and bring teams together to deliver with purpose.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="/discuss">Discuss a project <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#services">Explore services <ArrowDown size={16}/></a>
          </div>
          <div className="hero-signature">ERA PRODUCT & PROJECT</div>
        </div>
        <div className="hero-art workspace-art" aria-label="Illustrated product and project workspace showing priorities, roadmap and delivery progress">
          <div className="workspace-topbar">
            <div className="workspace-brand"><span className="workspace-mark">E</span><span>PROJECT OVERVIEW</span></div>
            <span className="workspace-period">DELIVERY SPACE / 01</span>
          </div>
          <div className="workspace-content">
            <div className="workspace-heading">
              <div><span className="workspace-kicker">PRODUCT DIRECTION</span><h3>From idea to delivery</h3><p>A clear view of what matters next.</p></div>
              <span className="workspace-state"><i/> IN PROGRESS</span>
            </div>
            <div className="workspace-stats">
              <div><span>PROJECT FOCUS</span><strong>01</strong><small>Clear priorities</small></div>
              <div><span>ROADMAP</span><strong>04</strong><small>Planned stages</small></div>
              <div><span>NEXT STEP</span><strong>02</strong><small>Actions agreed</small></div>
            </div>
            <div className="workspace-lower">
              <div className="workspace-roadmap">
                <div className="workspace-section-title"><strong>Delivery roadmap</strong><span>VIEW PLAN ↗</span></div>
                <div className="roadmap-item complete"><i/><div><strong>Understand the problem</strong><small>Discovery and direction</small></div><b>DONE</b></div>
                <div className="roadmap-item active"><i/><div><strong>Define the right work</strong><small>Scope and priorities</small></div><b>NOW</b></div>
                <div className="roadmap-item"><i/><div><strong>Build and validate</strong><small>Team delivery and feedback</small></div></div>
              </div>
              <div className="workspace-priorities">
                <div className="workspace-section-title"><strong>Current priorities</strong><span>03 ITEMS</span></div>
                <div className="priority-line"><i/> Agree the outcome</div>
                <div className="priority-line"><i/> Align the team</div>
                <div className="priority-line"><i/> Track what moves</div>
                <div className="workspace-progress"><div><span>DELIVERY CLARITY</span><b>ON TRACK</b></div><span className="progress-track"><i/></span></div>
              </div>
            </div>
          </div>
          <div className="workspace-foot"><span>THOUGHTFUL PRODUCT WORK</span><span>DISCIPLINED PROJECT DELIVERY</span></div>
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
          <div><p className="eyebrow">WHAT I CAN HELP WITH</p><h2>The right support<br/><em>for the work ahead.</em></h2></div>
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


        <section className="capability-section" id="capabilities">
          <div className="capability-heading">
            <div><p className="eyebrow">THE THINKING AND TOOLS BEHIND THE WORK</p><h3>Clearer decisions.<br/><em>More confident delivery.</em></h3></div>
            <p>Good product work is more than a list of features. It means understanding what is getting in the way, choosing a sensible response and helping the right people take it forward. These are the skills and tools I bring to that work.</p>
          </div>
          <div className="capability-grid">
            <article className="capability-card">
              <span className="capability-index">01 / UNDERSTAND THE NEED</span>
              <h4>Work out what is worth solving</h4>
              <p>Get closer to the people, business goals and practical constraints behind the request before deciding what to build or change.</p>
              <div className="capability-tags">
                {["Product discovery","User research","Problem definition","Customer pain points","Stakeholder interviews","Product strategy","Opportunity assessment","Jobs to Be Done","Design thinking","Root-cause analysis"].map(item=><span key={item}>{item}</span>)}
              </div>
            </article>
            <article className="capability-card">
              <span className="capability-index">02 / SHAPE THE SOLUTION</span>
              <h4>Give the team a clear way forward</h4>
              <p>Turn business needs into a focused product direction, clear requirements and decisions the team can understand and act on.</p>
              <div className="capability-tags">
                {["MVP definition","Feature prioritisation","User stories","Acceptance criteria","PRDs and FRS","User journeys","Requirements analysis","Roadmapping","RICE","MoSCoW","Kano Model"].map(item=><span key={item}>{item}</span>)}
              </div>
            </article>
            <article className="capability-card">
              <span className="capability-index">03 / ORGANISE DELIVERY</span>
              <h4>Keep work visible and moving</h4>
              <p>Bring people, priorities and dependencies together so progress is easier to follow and issues are raised early.</p>
              <div className="capability-tags">
                {["Agile and Scrum","Backlog management","Sprint planning","Project scheduling","Milestone tracking","Risk management","Stakeholder alignment","QA coordination","Process improvement","Release planning"].map(item=><span key={item}>{item}</span>)}
              </div>
            </article>
            <article className="capability-card capability-tools">
              <span className="capability-index">04 / THE TOOLS I USE</span>
              <h4>Practical tools for real work</h4>
              <p>I choose tools around the work at hand, whether that means planning a product, mapping an experience, documenting a decision or coordinating delivery.</p>
              <div className="tool-groups">
                {toolGroups.map(group => <div key={group.title}><b>{group.title}</b><div className="tool-logo-list">{group.tools.map(tool => <ToolLogo key={tool.name} tool={tool}/>)}</div></div>)}
              </div>
            </article>
          </div>
          <div className="capability-bottom">
            <p><strong>The point is not the software.</strong> It is better decisions, shared understanding and work that keeps moving.</p>
            <a href="/discuss">Talk through what you are working on <ArrowUpRight size={15}/></a>
          </div>
        </section>

        <div className="showcase-heading">
          <div><p className="eyebrow">SELECTED WORK</p><h3>Real product challenges.<br/><em>Practical delivery work.</em></h3></div>
          <p>A few examples of the product and delivery challenges I have worked on. They offer context for my approach, without pretending every engagement or product journey looks the same.</p>
        </div>
        <div className="work-sample-grid work-carousel">
          {workSamples.map((sample) => <article className="work-sample project-card" key={sample.code}>
            <div className="project-card-topline"><span className="project-number">{sample.code}</span><span className="project-type">{sample.type}</span><span className="sample-status">{sample.status}</span></div>
            <div className="project-card-body">
              <div className="project-overview">
                <p className="project-category">SELECTED WORK</p>
                <h4>{sample.category}</h4>
                <h5 className="work-sample-title">{sample.title}</h5>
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
            <p className="eyebrow light-eyebrow">MY CONVICTION</p>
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
          <div><p className="eyebrow">THE OUTPUT, NOT JUST THE ACTIVITY</p><h2>Clear thinking.<br/><em>Tangible work.</em></h2></div>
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
          <div><p className="eyebrow">WHAT YOU CAN EXPECT</p><h2>A working relationship<br/><em>built on clarity.</em></h2></div>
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
          <div className="about-label"><p className="eyebrow">A LITTLE ABOUT ME</p><span className="about-index">ERA / 2026</span></div>
          <div className="about-content">
            <h2>Product thinking.<br/>Project discipline.<br/><em>A practical mindset.</em></h2>
            <p className="about-lede">ERA Product & Project is an independent practice helping businesses bring product ideas, customer journeys and complex delivery work into clearer focus.</p>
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
        <div className="contact-copy"><p className="eyebrow">START A CONVERSATION</p><h2>Have something<br/>to <em>move forward?</em></h2><p>You may already know exactly what you need, or you may just know that something is not working as well as it should. Either is a good place to start. Share a little context and we can work out whether I can help.</p></div>
        <div className="contact-panel"><MessageCircle size={25} strokeWidth={1.4}/><h3>Let’s talk about the work.</h3><p>Choose the way that works best for you. You can book a call, send a WhatsApp message or connect with me on LinkedIn.</p><button className="button button-dark" type="button" onClick={() => setContactOpen(true)}>Get in touch <ArrowUpRight size={17}/></button><span className="contact-footnote">ERA PRODUCT & PROJECT</span></div>
      </section>

      {contactOpen && <div className="contact-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setContactOpen(false); }}><section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title"><button className="contact-modal-close" type="button" aria-label="Close contact options" onClick={() => setContactOpen(false)}><X size={20}/></button><p className="eyebrow">GET IN TOUCH</p><h2 id="contact-modal-title">Let’s start with a conversation.</h2><p className="contact-modal-intro">You can book a short introductory call, message me directly or connect professionally. Choose whichever feels easiest.</p><button className="contact-option contact-option-button" type="button" onClick={() => { setContactOpen(false); setBookingOpen(true); }}><span className="contact-option-icon"><CalendarDays/></span><span><strong>Book an introductory call</strong><small>Choose a convenient time for a 30-minute conversation.</small></span><ArrowUpRight/></button><a className="contact-option" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="contact-option-icon"><MessageCircle/></span><span><strong>Message me on WhatsApp</strong><small>Send a quick message and tell me what you have in mind.</small></span><ArrowUpRight/></a><a className="contact-option" href={linkedinUrl} target="_blank" rel="noreferrer"><span className="contact-option-icon"><Linkedin/></span><span><strong>Connect on LinkedIn</strong><small>View my profile or start a professional conversation.</small></span><ArrowUpRight/></a><a className="contact-modal-email" href="mailto:Olusola40@gmail.com"><Mail size={15}/> Prefer email? Olusola40@gmail.com</a></section></div>}

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

      <footer className="site-footer">
        <div className="section-shell footer-main"><BrandMark/><p>Clarity in thinking.<br/>Structure in planning.<br/>Confidence in delivery.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT MANAGEMENT & PROJECT DELIVERY SERVICES</span><a href={portfolioUrl} target="_blank" rel="noreferrer">PORTFOLIO <ArrowUpRight size={12}/></a><a href="/discuss">DISCUSS A PROJECT <ArrowUpRight size={12}/></a></div>
      </footer>
    </main>
  );
}
