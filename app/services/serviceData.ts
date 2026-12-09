export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  intro: string;
  bestFor: string[];
  deliverables: string[];
  duration: string;
  packages: { name: string; description: string; includes: string[] }[];
  note: string;
};

export const services: Service[] = [
  {
    slug: "product-management-strategy", number: "01", title: "Product Management & Strategy",
    short: "Turn an idea or an existing product challenge into a clear direction and a prioritised plan.",
    intro: "Practical product support from early discovery through strategy, MVP definition and roadmap planning. We start by understanding the customer problem, business context and constraints before deciding what should be built or improved.",
    bestFor: ["Founders shaping a new product or MVP", "Teams that need clearer product priorities", "Businesses reviewing an existing product or customer experience"],
    deliverables: ["Discovery summary and problem definition", "Product goals, opportunity areas and success measures", "MVP scope and prioritised feature list", "Product roadmap and release considerations"],
    duration: "Typically 2–6 weeks, depending on discovery depth and stakeholder availability.",
    packages: [
      { name: "Starter", description: "A focused product clarity engagement.", includes: ["Problem and opportunity review", "Initial recommendations", "Prioritised next steps"] },
      { name: "Standard", description: "A structured product definition engagement.", includes: ["Discovery and requirements workshops", "MVP scope and prioritisation", "Product brief and roadmap"] },
      { name: "Pro", description: "Extended support from definition into delivery.", includes: ["Everything in Standard", "Delivery planning and backlog support", "Regular reviews and decision tracking"] }
    ],
    note: "Pro delivery is delivery coordination, not full-time product ownership. Engineering implementation is not included. Research recruitment and specialist design or engineering services must be separately scoped."
  },
  {
    slug: "technical-product-delivery", number: "02", title: "Technical Product Delivery",
    short: "Translate product decisions into clear requirements and coordinated delivery.",
    intro: "Support for teams that need product requirements translated into actionable work across design, development and QA. The focus is on reducing ambiguity, keeping decisions visible and helping everyone understand what is being delivered and why.",
    bestFor: ["Teams preparing to build an MVP or new feature", "Products with unclear requirements or backlogs", "Businesses coordinating multiple delivery contributors"],
    deliverables: ["PRD or functional requirements documentation", "User stories and acceptance criteria", "Prioritised backlog and sprint-ready tasks", "Delivery milestones, dependencies and review notes"],
    duration: "Typically 2–8 weeks, depending on product complexity and delivery involvement.",
    packages: [
      { name: "Starter", description: "Clarify a feature or a small delivery scope.", includes: ["Requirements review", "User stories and acceptance criteria", "Open questions and dependencies"] },
      { name: "Standard", description: "Prepare a defined body of work for delivery.", includes: ["PRD or FRS", "Prioritised backlog", "Delivery plan and team handover"] },
      { name: "Pro", description: "Ongoing product delivery coordination.", includes: ["Everything in Standard", "Sprint and stakeholder coordination", "Progress, risk and decision reviews"] }
    ],
    note: "This service does not include coding, UI/UX design production, manual or automated testing execution, technical architecture sign-off, deployment or infrastructure management unless separately agreed."
  },
  {
    slug: "customer-acquisition-crm-retention", number: "03", title: "Customer Acquisition, CRM & Retention",
    short: "Improve how customers discover, join, use and return to your product.",
    intro: "A customer-journey-focused service for businesses looking to improve acquisition, onboarding, engagement and retention. We review the experience across key touchpoints and identify practical improvements to the journey.",
    bestFor: ["Digital products with onboarding or conversion friction", "Businesses building a CRM or lifecycle communication plan", "Teams looking to improve engagement and repeat usage"],
    deliverables: ["Customer journey and funnel review", "Acquisition and onboarding opportunity map", "CRM segmentation and lifecycle communication plan", "Retention experiments and prioritised recommendations"],
    duration: "Typically 2–6 weeks, depending on data availability and the number of journeys reviewed.",
    packages: [
      { name: "Starter", description: "Review one priority customer journey.", includes: ["Journey walkthrough", "Friction and opportunity notes", "Recommended quick wins"] },
      { name: "Standard", description: "Build a structured acquisition or retention plan.", includes: ["Journey and funnel review", "Segment and lifecycle recommendations", "Prioritised improvement plan"] },
      { name: "Pro", description: "Support a wider customer lifecycle improvement.", includes: ["Everything in Standard", "Experiment planning", "Review cadence and optimisation support"] }
    ],
    note: "This service does not include paid advertising or media buying, graphic design or creative production, bulk messaging platform fees, CRM subscription costs, full-time sales or customer support, or guaranteed acquisition, revenue or retention results."
  },
  {
    slug: "project-operations-igaming", number: "04", title: "Project, Operations & iGaming Support",
    short: "Bring structure, ownership and visibility to complex work and customer-facing operations.",
    intro: "Project and operational support for teams managing interdependent work, process improvements or sportsbook and iGaming product experiences. The work is shaped around the operating context, customer journey and delivery constraints.",
    bestFor: ["Teams coordinating cross-functional projects", "Businesses reviewing operational processes", "Sportsbook and iGaming teams shaping customer-facing journeys"],
    deliverables: ["Project plan, milestones and responsibility mapping", "Process review and improvement recommendations", "Sportsbook and iGaming journey or feature requirements", "Status reporting, risk and dependency tracking"],
    duration: "Typically 2–8 weeks for a defined engagement; ongoing support can be agreed separately.",
    packages: [
      { name: "Starter", description: "Bring clarity to a specific project or process.", includes: ["Current-state review", "Key risks and dependencies", "Recommended next actions"] },
      { name: "Standard", description: "Set up a practical delivery or operations plan.", includes: ["Project or process plan", "Milestones and ownership", "Reporting and review structure"] },
      { name: "Pro", description: "Extended coordination and specialist product support.", includes: ["Everything in Standard", "Ongoing coordination", "iGaming journey and feature support where relevant"] }
    ],
    note: "This service does not include construction execution or site supervision, financial custody or payment processing, sportsbook trading or odds management, gambling operations, regulatory or legal sign-off, responsible-gambling certification, or guaranteed completion or performance."
  },
  {
    slug: "construction-project-support", number: "05", title: "Construction Project Support",
    short: "Practical planning, documentation and coordination support for construction work.",
    intro: "Construction project support shaped around the project stage and the information available. The focus is on planning, coordination, progress monitoring, reporting and close-out support.",
    bestFor: ["Property owners preparing for construction or renovation", "Contractors organising project information and quantities", "Teams that need planning or documentation support"],
    deliverables: ["Construction project execution plan and work breakdown structure", "Schedule, milestones and resource/responsibility framework", "Risk register, progress reports and coordination records", "Project close-out and handover checklist"],
    duration: "Typically 3–5 working days for a review, 2–4 weeks for planning, or 4–8 weeks for delivery support; extended support is agreed separately.",
    packages: [
      { name: "Starter", description: "A focused review or consultation.", includes: ["Initial project discussion", "Review of available information", "Written recommendations or brief"] },
      { name: "Standard", description: "A defined documentation package.", includes: ["Agreed BOQ, drawing or planning scope", "Preparation based on supplied documents", "One review and revision cycle"] },
      { name: "Pro", description: "Broader project preparation support.", includes: ["Everything in Standard as applicable", "Additional coordination and review", "Expanded documentation schedule"] }
    ],
    note: "This service does not include architectural or structural design, engineering calculations or professional certification, quantity surveying or independent cost certification, approvals or permits, labour or materials procurement, full-time site supervision, health and safety certification, or responsibility for contractor workmanship. Site visits, physical supervision and specialist professional services must be separately scoped."
  }
];

export const serviceBySlug = (slug: string) => services.find((service) => service.slug === slug);
