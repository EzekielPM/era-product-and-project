"use client";
import {useState} from "react";
import Link from "next/link";
import {ArrowUpRight,Check,X} from "lucide-react";
import type {Service} from "./serviceData";

const labels:Record<string,string[]> = {
"product-management-strategy":["Get Clarity","Define Your Product","Move Into Delivery"],
"technical-product-delivery":["Delivery Readiness","Requirements & Documentation","Technical Delivery Coordination"],
"customer-acquisition-crm-retention":["Customer Journey Review","CRM & Customer Growth Strategy","CRM Implementation & Growth Support"],
"project-operations-igaming":["Project & Operations Review","Project & Operations Management","Project Delivery & Operational Support"],
"construction-project-support":["Construction Project Review","Construction Project Planning & Management","Construction Project Delivery Support"]
};
const durations:Record<string,string[]> = {
"product-management-strategy":["1–2 working days","2–4 weeks","4–6 weeks initially"],
"technical-product-delivery":["2–4 working days","1–3 weeks","3–6 weeks initially"],
"customer-acquisition-crm-retention":["3–5 working days","2–4 weeks","4–8 weeks initially"],
"project-operations-igaming":["3–5 working days","2–4 weeks","4–8 weeks initially"],
"construction-project-support":["3–5 working days","2–4 weeks","4–8 weeks initially"]
};
export default function PackagePicker({service}:{service:Service}){
 const [active,setActive]=useState<number|null>(null);
 const names=labels[service.slug]||["Starter","Standard","Pro"];
 const href=(i:number)=>"/request?service="+service.slug+"&package="+["starter","standard","pro"][i];
 return <>
 <div className="service-template-grid">{service.packages.map((pack,i)=><button type="button" className={"service-template-card service-package-button "+(i===1?"featured":"")} key={pack.name} onClick={()=>setActive(i)}><span className="service-template-label">{["STARTER","STANDARD","PRO"][i]}</span><h3>{names[i]}</h3><p>{pack.description}</p><span className="service-package-duration">{durations[service.slug]?.[i]}</span><span className="service-package-open">View package details <ArrowUpRight size={14}/></span></button>)}</div>
 {active!==null&&<div className="package-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setActive(null);}}><section className="package-modal" role="dialog" aria-modal="true" aria-labelledby="package-modal-title"><button className="package-modal-close" type="button" aria-label="Close package details" onClick={()=>setActive(null)}><X size={19}/></button><p className="eyebrow">{["STARTER","STANDARD","PRO"][active]} PACKAGE</p><h2 id="package-modal-title">{names[active]}</h2><p className="package-modal-description">{packDescription(service.slug,active)}</p><div className="package-modal-meta"><span>Typical duration</span><strong>{durations[service.slug]?.[active]}</strong></div><h3>What this includes</h3><ul>{packageIncludes(service.slug,active).map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><p className="package-modal-note">Indicative scope. The final deliverables, timeline and fee are agreed after reviewing your request.</p><Link className="button button-dark" href={href(active)}>Select this package <ArrowUpRight size={16}/></Link></section></div>}
 </>;
}
function packDescription(slug:string,index:number){
 const d:Record<string,string[]> = {
 "product-management-strategy":[
  "A focused consultation to understand the product challenge, review supplied information and identify practical priorities. This is not a full product audit.",
  "Turn an idea or product challenge into a clear, documented and prioritised plan covering users, goals, MVP scope, requirements, journeys and roadmap.",
  "Support the team from an agreed product plan into coordinated execution through backlog preparation, sprint planning support, cross-functional coordination and progress reviews. This is delivery coordination, not full-time product ownership."
 ],
 "technical-product-delivery":[
  "Review an existing idea, feature or set of requirements to identify ambiguity, gaps, dependencies and delivery risks.",
  "Translate agreed scope into structured product and functional requirements, user stories, acceptance criteria, flows and handover documentation.",
  "Coordinate requirements clarification and delivery across product, design, engineering and QA against the agreed scope. This does not include coding, design production, testing execution or deployment."
 ],
 "customer-acquisition-crm-retention":[
  "Review acquisition, onboarding, engagement and customer touchpoints to identify journey friction and conversion or retention gaps.",
  "Develop customer segmentation, lifecycle, acquisition, onboarding, CRM and retention strategy with workflows, KPIs and tool recommendations.",
  "Support CRM configuration, lifecycle workflow setup, campaign coordination and performance optimisation. Media buying, creative production and full-time sales or support are excluded."
 ],
 "project-operations-igaming":[
  "Review a project or operating process, identify bottlenecks, risks and priorities, and assess relevant sportsbook or casino workflows where applicable.",
  "Establish a practical execution or operations plan with scope, work breakdown, milestones, responsibilities, process documentation and risk tracking.",
  "Coordinate delivery and operational improvement, including relevant iGaming workflows, payments and player journeys. This does not include trading, gambling operations, financial custody or regulatory sign-off."
 ],
 "construction-project-support":[
  "Review available project documents, objectives, timelines, milestones, risks and coordination gaps.",
  "Prepare a structured construction project plan, work breakdown, schedule, resource and responsibility framework, risk register and monitoring approach.",
  "Provide agreed delivery monitoring, contractor and stakeholder coordination, progress reporting, issue escalation and close-out or handover support. Site supervision and specialist professional services are separately scoped."
 ]
 };
 return d[slug]?.[index]||"A scoped engagement tailored to the work.";
}
function packageIncludes(slug:string,index:number){
 const d:Record<string,string[][]> = {
 "product-management-strategy":[
  ["Initial consultation and preparation","Discussion of product idea, objectives and current challenges","Review of supplied product information","Identify key problems and opportunities","Written consultation summary, recommendations and prioritised next steps"],
  ["Discovery and stakeholder discussions","Target user and problem definition","Product goals and success measures","MVP scope and prioritised features","User journeys, PRD and roadmap or release recommendations"],
  ["Everything in Define Your Product","Detailed feature breakdown and delivery-ready backlog","User stories and acceptance criteria","Sprint planning support and design/engineering/QA coordination","Stakeholder updates, decision tracking, progress, risk and dependency reviews"]
 ],
 "technical-product-delivery":[
  ["Review existing idea, feature or requirements","Identify ambiguity, gaps and open questions","Review technical dependencies and delivery risks","Requirements review summary and recommended next actions"],
  ["Requirements discovery and clarification","PRD and/or functional requirements specification","User stories and acceptance criteria","User flows, business rules and exception scenarios","Traceability/coverage checklist and handover notes"],
  ["Everything in Requirements & Documentation","Backlog and task breakdown; sprint planning and prioritisation support","Cross-functional coordination and implementation clarification","Acceptance criteria and QA test-scenario review","Progress, blocker, dependency and stakeholder reporting"]
 ],
 "customer-acquisition-crm-retention":[
  ["Review acquisition, onboarding and customer touchpoints","Review current CRM practices and communication","Identify journey friction and conversion/retention gaps","Journey review, gap analysis and prioritised recommendations"],
  ["Everything in Customer Journey Review","Customer segmentation and audience profiling","Lifecycle mapping and acquisition/conversion strategy","Onboarding, CRM communication and retention workflows","KPIs, CRM tool/integration recommendations and re-engagement plan"],
  ["Everything in CRM & Customer Growth Strategy","CRM platform configuration support","Customer database and segment organisation","Lifecycle workflow and automated communication coordination","Campaign planning, pipeline structure, performance monitoring and optimisation"]
 ],
 "project-operations-igaming":[
  ["Consultation and review of project or operational challenge","Review processes, workflows and responsibilities","Identify bottlenecks, gaps, risks and priorities","For iGaming, initial review of sportsbook/casino and player journey processes","Review summary and recommended next steps"],
  ["Everything in Project & Operations Review","Scope, objectives, work breakdown and milestones","Resource and responsibility coordination planning","Process maps, operational documentation and reporting templates","Risk, issue and dependency register"],
  ["Everything in Project & Operations Management","Task, milestone and dependency monitoring","Team and stakeholder coordination, progress reporting and escalation","Process implementation support and performance reviews","Where relevant: sportsbook/casino operations coordination, onboarding/retention, promotions, withdrawals/payments and cross-team issue tracking"]
 ],
 "construction-project-support":[
  ["Consultation and review of available project documents","Clarify project objectives, scope and current stage","Review timelines, milestones and coordination gaps","Identify risks and preliminary resource requirements","Review summary, timeline observations and next steps"],
  ["Everything in Construction Project Review","Project scope and deliverables definition","Work breakdown structure and schedule/milestones","Resource, activity and contractor coordination planning","Risk register, documentation and monitoring/reporting framework"],
  ["Everything in Construction Project Planning & Management","Activity and milestone monitoring","Contractor and stakeholder coordination","Progress reporting, schedule risk and issue escalation","Agreed site progress review/coordination and close-out/handover support"]
 ]
 };
 return d[slug]?.[index]||[];
}
