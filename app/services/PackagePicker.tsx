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
 <div className="service-template-grid">{service.packages.map((pack,i)=><button type="button" className={"service-template-card service-package-button "+(i===1?"featured":"")} key={pack.name} onClick={()=>setActive(i)}><span className="service-template-label">{i===1?"COMMON STARTING POINT":"OPTION 0"+(i+1)}</span><h3>{names[i]}</h3><p>{pack.description}</p><span className="service-package-duration">{durations[service.slug]?.[i]}</span><span className="service-package-open">View package details <ArrowUpRight size={14}/></span></button>)}</div>
 {active!==null&&<div className="package-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setActive(null);}}><section className="package-modal" role="dialog" aria-modal="true" aria-labelledby="package-modal-title"><button className="package-modal-close" type="button" aria-label="Close package details" onClick={()=>setActive(null)}><X size={19}/></button><p className="eyebrow">ENGAGEMENT OPTION 0{active+1}</p><h2 id="package-modal-title">{names[active]}</h2><p className="package-modal-description">{packDescription(service.slug,active)}</p><div className="package-modal-meta"><span>Typical duration</span><strong>{durations[service.slug]?.[active]}</strong></div><h3>What this includes</h3><ul>{packageIncludes(service.slug,active).map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><p className="package-modal-note">Indicative scope. The final deliverables, timeline and fee are agreed after reviewing your request.</p><Link className="button button-dark" href={href(active)}>Select this package <ArrowUpRight size={16}/></Link></section></div>}
 </>;
}
function packDescription(slug:string,index:number){
 const d:Record<string,string[]> = {
 "product-management-strategy":["A focused consultation to understand the product challenge, review supplied information and identify practical priorities.","Turn the product opportunity into a clear, documented and prioritised plan for discovery, MVP and roadmap.","Support the team from an agreed product plan into coordinated delivery, with clear decisions and progress visibility."],
 "technical-product-delivery":["Review existing requirements and identify ambiguity, gaps, dependencies and delivery risks.","Translate agreed scope into structured requirements and documentation for design, engineering and QA.","Coordinate requirements clarification and cross-functional delivery against the agreed scope."],
 "customer-acquisition-crm-retention":["Review acquisition, onboarding and customer touchpoints to identify friction and retention gaps.","Develop customer segmentation, lifecycle, CRM and retention strategy with measurable priorities.","Support CRM configuration, lifecycle workflow coordination and ongoing optimisation."],
 "project-operations-igaming":["Review a project or operating process and identify bottlenecks, risks and priorities.","Establish a practical project execution or operations plan, milestones and responsibilities.","Coordinate delivery and operational improvement, including relevant sportsbook or iGaming workflows."],
 "construction-project-support":["Review project information, objectives, timelines and coordination risks.","Prepare a structured project plan, work breakdown, schedule and monitoring framework.","Provide agreed delivery monitoring, coordination, progress reporting and close-out support."]
 };
 return d[slug]?.[index]||"A scoped engagement tailored to the work.";
}
function packageIncludes(slug:string,index:number){
 const d:Record<string,string[][]> = {
 "product-management-strategy":[["Initial consultation and review of supplied product information","Clarify objectives, challenges and opportunities","Written consultation summary and prioritised next steps"],["Discovery and stakeholder discussions","Target users, problem definition and product goals","MVP scope, feature priorities, user journeys, PRD and roadmap"],["Everything in Define Your Product","Delivery-ready backlog, user stories and acceptance criteria","Sprint planning support, cross-team coordination and progress reviews"]],
 "technical-product-delivery":[["Review existing idea, feature or requirements","Identify gaps, open questions, dependencies and risks","Written review summary and recommended actions"],["Requirements discovery and clarification","PRD/FRS, user stories and acceptance criteria","User flows, business rules, exceptions and handover notes"],["Everything in Requirements & Documentation","Backlog breakdown and sprint coordination","Clarification, QA acceptance notes, risk and status reporting"]],
 "customer-acquisition-crm-retention":[["Review acquisition, onboarding and customer touchpoints","Identify journey friction and conversion/retention gaps","Recommendations and prioritised opportunities"],["Customer segmentation and lifecycle mapping","Acquisition, onboarding, CRM and retention strategy","Workflows, KPIs and CRM tool recommendations"],["Everything in CRM & Customer Growth Strategy","CRM configuration and lifecycle workflow support","Campaign coordination, performance monitoring and optimisation"]],
 "project-operations-igaming":[["Review project objectives, workflows and operational challenges","Identify bottlenecks, gaps, risks and priorities","Review summary and recommended next steps"],["Scope, objectives, work breakdown and milestones","Responsibility, risk and process mapping","Operational documentation and reporting templates"],["Everything in Project & Operations Management","Delivery and stakeholder coordination","Progress, escalation and relevant iGaming workflow reviews"]],
 "construction-project-support":[["Review available project documents and objectives","Assess timelines, milestones and coordination risks","Review summary and recommended next steps"],["Project scope, work breakdown and schedule","Resource and responsibility coordination planning","Risk register, reporting templates and monitoring framework"],["Everything in Construction Project Planning & Management","Agreed progress reviews and stakeholder coordination","Delivery reports, issue tracking and close-out/handover checklist"]]
 };
 return d[slug]?.[index]||[];
}