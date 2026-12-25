"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowLeft,ArrowRight,Check,ShieldCheck,Paperclip} from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import {services} from "../services/serviceData";

const names:Record<string,string>={starter:"Starter",standard:"Standard",pro:"Pro",custom:"Request a Customised Scope"};
const descriptions:Record<string,string>={starter:"A focused review and practical next steps.",standard:"A structured engagement with documented outputs.",pro:"Broader support extending into coordinated delivery.",custom:"A tailored engagement based on your objectives and constraints."};
const specific:Record<string,[string,string][]>={
"product-management-strategy":[["Product stage","Idea, discovery, MVP, launched, scaling..."],["Target users","Who will use the product?"],["Product objectives","What should the product achieve?"],["Discovery or strategy needs","Research, validation, MVP scope, roadmap..."]],
"technical-product-delivery":[["Existing PRD or FRS","What requirements documents already exist?"],["Available documentation","User flows, designs, API specs, backlog..."],["Technical dependencies","Integrations, platforms, APIs, third-party services..."],["Delivery stage","Discovery, design, development, QA, live..."]],
"customer-acquisition-crm-retention":[["CRM platform","HubSpot, Salesforce, Zoho, spreadsheets, none..."],["Customer segments","Who are your main customer groups?"],["Acquisition channels","Referrals, search, social, paid, partnerships..."],["Growth challenges","Conversion, onboarding, engagement, retention..."]],
"project-operations-igaming":[["Project or operation type","Project delivery, process improvement, sportsbook..."],["Operating model","Teams, locations, workflows, responsibilities..."],["iGaming vertical (if relevant)","Sportsbook, casino, payments, player support..."],["Teams involved","Product, trading, payments, support, engineering..."],["Operational challenges","Bottlenecks, delays, hand-offs, visibility..."]],
"construction-project-support":[["Construction project type","Residential, commercial, renovation, infrastructure..."],["Project location","City, state and country."],["Construction stage","Concept, design, pre-construction, active, close-out..."],["Available drawings and documents","Architectural, structural, services, BOQ, schedule..."]]
};
const steps=["Project information","Engagement expectations","Contact information","Supporting information","Review and submit"];
const blank={clientType:"",businessName:"",stage:"",description:"",objective:"",support:"",answers:{} as Record<string,string>,startDate:"",duration:"",engagement:"",arrangement:"",deadline:"",outcome:"",deliverables:"",exclusions:"",name:"",email:"",organisation:"",phone:"",jobTitle:"",contactMethod:"Email",links:"",comments:""};
export default function RequestPage(){
 const [step,setStep]=useState<number>(0),[serviceSlug,setServiceSlug]=useState<string>(""),[pack,setPack]=useState<string>("custom"),[v,setV]=useState<typeof blank>(blank),[files,setFiles]=useState<File[]>([]),[busy,setBusy]=useState<boolean>(false),[error,setError]=useState<string>(""),[reference,setReference]=useState<string>(""),[notificationSent,setNotificationSent]=useState<boolean>(false),[honeypot,setHoneypot]=useState<string>(""),[idempotencyKey]=useState<string>(()=>crypto.randomUUID());
 const service=services.find(x=>x.slug===serviceSlug);
 useEffect(()=>{const params=new URLSearchParams(window.location.search);const selectedService=params.get("service");const selectedPackage=params.get("package");if(selectedService&&services.some(x=>x.slug===selectedService))setServiceSlug(selectedService);if(selectedPackage&&["starter","standard","pro","custom"].includes(selectedPackage))setPack(selectedPackage);},[]);
 const set=<K extends keyof typeof blank>(key:K,value:(typeof blank)[K])=>setV(old=>({...old,[key]:value}));
 const setAnswer=(key:string,value:string)=>setV(old=>({...old,answers:{...old.answers,[key]:value}}));
 const go=(n:number)=>{setError("");setStep(n);window.scrollTo({top:0,behavior:"smooth"});};
 function next(){if(step===0&&(!service||!v.description.trim()||!v.objective.trim()))return setError("Choose a service and complete the project description and main objective.");if(step===2&&(!v.name.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)))return setError("Enter your name and a valid email address.");go(Math.min(4,step+1));}
 async function submit(){
  if(!service){setError("Choose a service before submitting.");return;}
  setBusy(true);setError("");
  try{
   const data=new FormData();
   data.append("payload",JSON.stringify({serviceSlug,serviceTitle:service.title,packageKey:pack,packageName:names[pack],website:honeypot,idempotencyKey,projectInformation:{clientType:v.clientType,businessName:v.businessName,currentStage:v.stage,description:v.description,mainObjective:v.objective,specificSupport:v.support,serviceAnswers:v.answers},engagementExpectations:{startDate:v.startDate,expectedDuration:v.duration,engagementType:v.engagement,workingArrangement:v.arrangement,deadline:v.deadline,desiredOutcome:v.outcome,expectedDeliverables:v.deliverables,exclusions:v.exclusions},contactInformation:{fullName:v.name,email:v.email,organisation:v.organisation,phone:v.phone,jobTitle:v.jobTitle,contactMethod:v.contactMethod},supportingInformation:{links:v.links,additionalComments:v.comments}}));
   files.forEach(f=>data.append("files",f));
   const supabaseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;const publishableKey=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;if(!supabaseUrl||!publishableKey)throw new Error("The request service is not configured yet. Please contact ERA directly.");
   const res=await fetch(`${supabaseUrl}/functions/v1/submit-service-request`,{method:"POST",headers:{apikey:publishableKey},body:data});
   const result=await res.json();if(!res.ok||!result.ok)throw new Error(result.error||"Submission failed.");
   const requestReference=String(result.requestReference||"ERA service request");
   const notificationBody=[
    "A new service request has been submitted through the ERA website.",
    "",
    "Request reference: "+requestReference,
    "Service: "+service.title,
    "Package: "+names[pack],
    "Name: "+v.name,
    "Email: "+v.email,
    "Organisation: "+(v.organisation||"Not provided"),
    "Phone: "+(v.phone||"Not provided"),
    "Project: "+v.description,
    "Main objective: "+v.objective,
    "Specific support: "+(v.support||"Not provided"),
    "Preferred start: "+(v.startDate||"Not specified"),
    "Duration: "+(v.duration||"Not specified"),
    "Engagement: "+(v.engagement||"Not specified"),
    "Working arrangement: "+(v.arrangement||"Not specified"),
    "Links: "+(v.links||"None"),
    "Attachments: "+(files.map(file=>file.name).join(", ")||"None"),
    "",
    "Open the ERA Supabase service_requests record using the request reference to review the complete submitted details and secure attachment paths."
   ].join("\n");
   try{
    const notice=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"1bf6e5a3-d33c-4793-b644-f2f74fded580",subject:"New ERA service request: "+requestReference,from_name:"ERA Product & Project · Service request",replyto:v.email,Name:v.name,Email:v.email,"Request reference":requestReference,Service:service.title,Package:names[pack],message:notificationBody})});
    const noticeResult=await notice.json().catch(()=>({}));
    setNotificationSent(Boolean(notice.ok&&noticeResult.success!==false));
   }catch{setNotificationSent(false);}
   setReference(requestReference);
  }catch(e){setError(e instanceof Error?e.message:"We could not submit your request. Please try again.");}finally{setBusy(false);}
 }
 return <main className="request-page">
 <header className="site-header"><div className="nav-wrap"><Link className="brand" href="/"><span className="brand-symbol">ERA<span>.</span></span><span className="brand-caption">PRODUCT & PROJECT</span></Link><nav className="main-nav services-nav"><Link href="/services">All services</Link><Link href="/discuss">Discuss the scope</Link></nav><ThemeToggle/></div></header>
 <section className="section-shell request-shell"><Link className="services-back" href={service?"/services/"+service.slug:"/services"}><ArrowLeft size={15}/> {service?"Back to service":"Browse services"}</Link>
 {reference?<div className="request-success"><span className="request-success-icon"><Check size={28}/></span><p className="eyebrow">REQUEST RECEIVED</p><h1>Your request has been <em>received.</em></h1><p>Thank you. Your request is with ERA for review. If clarification is needed, you will be contacted using the details provided.</p><p className="request-notification-status">{notificationSent?"An email notification has been sent to the ERA team.":"Your request is safely recorded. The email notification could not be sent, so please quote the reference below if you contact ERA directly."}</p><div className="request-reference"><small>YOUR REQUEST REFERENCE</small><strong>{reference}</strong></div><p className="request-disclaimer">This acknowledges receipt only. It is not a booking confirmation or confirmation of engagement. Scope, availability and fees will be agreed before work begins.</p><Link className="button button-dark" href="/">Return to homepage <ArrowRight size={16}/></Link></div>
 :<>
 <div className="request-intro"><p className="eyebrow">WORK WITH ERA / SERVICE REQUEST</p><h1>Tell me about the <em>work.</em></h1><p>Choose a package or request a customised scope. Share the context and what you need in five short steps.</p></div>
 <div className="request-layout"><aside className="request-sidebar"><p className="eyebrow">YOUR REQUEST</p><div className="request-selected-service"><strong>{service?.title||"Choose a service"}</strong><small>{names[pack]}</small></div><ol className="request-steps">{steps.map((x,i)=><li key={x} className={step===i?"active":step>i?"complete":""}><span>{step>i?<Check size={14}/>:i+1}</span>{x}</li>)}</ol><div className="request-privacy"><ShieldCheck size={18}/><p>Your information and attachments are submitted securely and reviewed before any engagement is confirmed.</p></div></aside>
 <div className="request-form-panel"><label className="request-honeypot" aria-hidden="true">Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e=>setHoneypot(e.target.value)}/></label><div className="request-step-heading"><span>STEP 0{step+1} OF 05</span><h2>{steps[step]}</h2><p>{["Start with the project and service you need.","Tell me how you would like the work arranged.","Share the best way to contact you.","Add useful links or supporting documents.","Check your details before submitting."][step]}</p></div>
 {step===0&&<div className="request-fields">
 <label>Service you need<select value={serviceSlug} onChange={e=>{setServiceSlug(e.target.value);set("answers",{});}}><option value="">Choose a service</option>{services.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}</select></label>
 <fieldset><legend>Choose an engagement starting point</legend><div className="request-package-options">{Object.keys(names).map(k=><button type="button" key={k} className={pack===k?"selected":""} onClick={()=>setPack(k)}><strong>{names[k]}</strong><small>{descriptions[k]}</small></button>)}</div></fieldset>
 <div className="request-two-col"><label>Who are you?<select value={v.clientType} onChange={e=>set("clientType",e.target.value)}><option value="">Select client type</option>{["Individual","Founder / business owner","Company / organisation","Agency / consultancy","Contractor / project team"].map(x=><option key={x}>{x}</option>)}</select></label><label>Business or project name<input value={v.businessName} onChange={e=>set("businessName",e.target.value)} placeholder="Name of business or project"/></label></div>
 <label>Current project stage<select value={v.stage} onChange={e=>set("stage",e.target.value)}><option value="">Choose current stage</option>{["Early idea / planning","Discovery / requirements","Design / preparation","Development / active delivery","Launched / operational","Improvement / scaling","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Describe the project or business <b className="request-required">*</b><textarea rows={4} value={v.description} onChange={e=>set("description",e.target.value)} placeholder="What are you working on? Give a short overview."/></label>
 <label>Main challenge or objective <b className="request-required">*</b><textarea rows={3} value={v.objective} onChange={e=>set("objective",e.target.value)} placeholder="What are you trying to solve or achieve?"/></label>
 <label>What specific support do you need?<textarea rows={3} value={v.support} onChange={e=>set("support",e.target.value)} placeholder="Tell me what you would like ERA to help with."/></label>
 {serviceSlug&&<section className="request-conditional"><p className="eyebrow">SERVICE-SPECIFIC DETAILS</p>{(specific[serviceSlug]||[]).map(([label,placeholder],i)=><label key={label}>{label}<textarea rows={2} value={v.answers["q"+i]||""} onChange={e=>setAnswer("q"+i,e.target.value)} placeholder={placeholder}/></label>)}</section>}
 </div>}
 {step===1&&<div className="request-fields"><div className="request-two-col"><label>Preferred start date<input type="date" value={v.startDate} onChange={e=>set("startDate",e.target.value)}/></label><label>Expected duration, if known<input value={v.duration} onChange={e=>set("duration",e.target.value)} placeholder="e.g. 3 weeks"/></label></div>
 <label>Type of engagement<select value={v.engagement} onChange={e=>set("engagement",e.target.value)}><option value="">Choose an option</option>{["One-off engagement","Ongoing support","Not sure yet"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Preferred working arrangement<select value={v.arrangement} onChange={e=>set("arrangement",e.target.value)}><option value="">Choose an option</option>{["Remote","Hybrid","On-site (where applicable)","Flexible / to be discussed"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Important deadlines or milestones<textarea rows={2} value={v.deadline} onChange={e=>set("deadline",e.target.value)} placeholder="Dates, launch milestones, dependencies..."/></label>
 {pack==="custom"&&<section className="request-conditional"><p className="eyebrow">CUSTOMISED SCOPE</p><label>What outcome would you like to achieve?<textarea rows={3} value={v.outcome} onChange={e=>set("outcome",e.target.value)} placeholder="Describe the outcome that would make this successful."/></label><label>Specific deliverables you expect<textarea rows={3} value={v.deliverables} onChange={e=>set("deliverables",e.target.value)} placeholder="Documents, activities or outputs you have in mind."/></label><label>Anything to exclude from the scope?<textarea rows={2} value={v.exclusions} onChange={e=>set("exclusions",e.target.value)} placeholder="Optional exclusions or boundaries."/></label></section>}</div>}
 {step===2&&<div className="request-fields"><div className="request-two-col"><label>Full name <b className="request-required">*</b><input autoComplete="name" value={v.name} onChange={e=>set("name",e.target.value)} placeholder="Your full name"/></label><label>Email address <b className="request-required">*</b><input type="email" autoComplete="email" value={v.email} onChange={e=>set("email",e.target.value)} placeholder="you@company.com"/></label></div><div className="request-two-col"><label>Organisation<input value={v.organisation} onChange={e=>set("organisation",e.target.value)} placeholder="Company or organisation"/></label><label>Phone / WhatsApp<input value={v.phone} onChange={e=>set("phone",e.target.value)} placeholder="+234..."/></label></div><div className="request-two-col"><label>Job title<input value={v.jobTitle} onChange={e=>set("jobTitle",e.target.value)} placeholder="Your role (optional)"/></label><label>Preferred contact method<select value={v.contactMethod} onChange={e=>set("contactMethod",e.target.value)}><option>Email</option><option>Phone</option><option>WhatsApp</option></select></label></div></div>}
 {step===3&&<div className="request-fields"><label>Website, product or project links<textarea rows={3} value={v.links} onChange={e=>set("links",e.target.value)} placeholder="Add relevant links, one per line."/></label><label className="request-upload"><span><Paperclip size={18}/> Supporting documents</span><small>PDF, Word, Excel, PowerPoint, JPG or PNG. Up to 3 files, 10 MB each.</small><input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png" onChange={e=>setFiles(Array.from(e.target.files||[]).slice(0,3))}/>{files.length>0&&<small>{files.map(f=>f.name).join(" · ")}</small>}</label><label>Additional comments<textarea rows={4} value={v.comments} onChange={e=>set("comments",e.target.value)} placeholder="Anything else that would help me understand the request?"/></label></div>}
 {step===4&&<div className="request-review">{[
 ["Service and package",service?.title+" · "+names[pack],0],
 ["Project information",[
  v.clientType,v.businessName,v.stage,
  v.description&&"Project: "+v.description,
  v.objective&&"Objective: "+v.objective,
  v.support&&"Support needed: "+v.support,
  ...Object.entries(v.answers).filter(([,value])=>value.trim()).map(([key,value])=>(specific[serviceSlug]?.[Number(key.replace("q",""))]?.[0]||"Additional detail")+": "+value)
 ].filter(Boolean).join("\n")||"No project information added.",0],
 ["Engagement expectations",[v.startDate&&"Preferred start: "+v.startDate,v.duration&&"Duration: "+v.duration,v.engagement,v.arrangement,v.deadline&&"Deadlines: "+v.deadline,v.outcome&&"Desired outcome: "+v.outcome,v.deliverables&&"Expected deliverables: "+v.deliverables,v.exclusions&&"Exclusions: "+v.exclusions].filter(Boolean).join("\n")||"No preferences added.",1],
 ["Contact information",[v.name,v.email,v.organisation,v.phone,v.jobTitle,v.contactMethod&&"Preferred contact: "+v.contactMethod].filter(Boolean).join("\n"),2],
 ["Supporting information",[v.links&&"Links: "+v.links,v.comments&&"Comments: "+v.comments,files.length+" attachment(s): "+(files.map(file=>file.name).join(", ")||"none")].filter(Boolean).join("\n"),3]
 ].map(([title,content,target])=><section key={String(title)}><div><h3>{title}</h3><button type="button" onClick={()=>go(Number(target))}>Edit</button></div><p>{content}</p></section>)}<p className="request-disclaimer">Submitting sends a request for review. It does not confirm a booking, price or engagement. Scope and fees will be agreed separately.</p></div>}
 {error&&<p className="request-error" role="alert">{error}</p>}<div className="request-form-actions">{step>0&&<button type="button" className="button button-outline" onClick={()=>go(step-1)}>Back</button>}{step<4?<button type="button" className="button button-dark" onClick={next}>Continue <ArrowRight size={16}/></button>:<button type="button" className="button button-dark" disabled={busy} onClick={submit}>{busy?"Submitting...":"Submit service request"} <ArrowRight size={16}/></button>}</div>
 </div></div></>}
 </section><footer className="site-footer"><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT MANAGEMENT & PROJECT DELIVERY SERVICES</span><Link href="/services">EXPLORE SERVICES</Link></div></footer></main>;
}