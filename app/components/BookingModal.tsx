"use client";

import { useEffect, useMemo, useState } from "react";
import { X, CalendarDays, CheckCircle2 } from "lucide-react";

const ACCESS_KEY = "1bf6e5a3-d33c-4793-b644-f2f74fded580";
const HOURS = [9,10,11,12,13,14,15,16,17];
const TOPICS = ["Product idea or strategy", "Product requirements and delivery", "Project or operational management", "Existing product improvement", "Collaboration", "Something else"];
const DOW = ["Mo","Tu","We","Th","Fr","Sa","Su"];
const toUtc = (y:number,m:number,d:number,h:number) => new Date(Date.UTC(y,m,d,h-1));
const lagosToday = (now:Date) => { const l = new Date(now.getTime()+3600000); return {y:l.getUTCFullYear(),m:l.getUTCMonth(),d:l.getUTCDate()}; };
const key = (y:number,m:number,d:number) => `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
type Slot = {start:Date; hour:number};
type Day = {y:number;m:number;d:number;slots:Slot[]};
function buildDays(now:Date) {
 const map = new Map<string,Day>(); const t=lagosToday(now); const earliest=now.getTime()+12*3600000;
 for(let i=0;i<=28;i++){const date=new Date(Date.UTC(t.y,t.m,t.d+i));const y=date.getUTCFullYear(),m=date.getUTCMonth(),d=date.getUTCDate();const wd=date.getUTCDay();if(wd===0||wd===6)continue;
 const slots=HOURS.map(hour=>({start:toUtc(y,m,d,hour),hour})).filter(s=>s.start.getTime()>=earliest);if(slots.length)map.set(key(y,m,d),{y,m,d,slots});}
 return map;
}
const localTime=(d:Date)=>d.toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"});
const lagosTime=(d:Date)=>d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Africa/Lagos"});
const lagosDate=(d:Date)=>d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"Africa/Lagos"});
const localDate=(d:Date)=>d.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"});

export default function BookingModal({open,onClose}:{open:boolean;onClose:()=>void}) {
 const [now,setNow]=useState<Date|null>(null);
 const [view,setView]=useState<{y:number;m:number}|null>(null);
 const [dayKey,setDayKey]=useState<string|null>(null);
 const [slot,setSlot]=useState<Slot|null>(null);
 const [form,setForm]=useState({name:"",email:"",company:"",linkedin:"",topic:"",intro:""});
 const [state,setState]=useState<"idle"|"sending"|"sent"|"error">("idle");
 const [touched,setTouched]=useState(false);
 useEffect(()=>{if(open){const n=new Date();setNow(n);const t=lagosToday(n);setView({y:t.y,m:t.m});}},[open]);
 useEffect(()=>{if(!open)return;const esc=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose()};window.addEventListener("keydown",esc);document.body.style.overflow="hidden";return()=>{window.removeEventListener("keydown",esc);document.body.style.overflow="";};},[open,onClose]);
 const days=useMemo(()=>now?buildDays(now):new Map<string,Day>(),[now]);
 const firstKey=days.keys().next().value as string|undefined;
 let last:Day|undefined;days.forEach(d=>{last=d;});
 const day=dayKey?days.get(dayKey):undefined;
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace(/_/g," ");
 const errors={name:!form.name.trim(),email:!/^\S+@\S+\.\S+$/.test(form.email),topic:!form.topic,intro:form.intro.trim().length<10,time:!slot};
 const valid=!Object.values(errors).some(Boolean);
 const grid:(Day|{y:number;m:number;d:number;off:true}|null)[]=[];
 if(view){const first=new Date(Date.UTC(view.y,view.m,1));const lead=(first.getUTCDay()+6)%7;const count=new Date(Date.UTC(view.y,view.m+1,0)).getUTCDate();for(let i=0;i<lead;i++)grid.push(null);for(let d=1;d<=count;d++)grid.push(days.get(key(view.y,view.m,d))??{y:view.y,m:view.m,d,off:true});}
 const canPrev=!!(view&&firstKey&&(view.y*12+view.m)>(Number(firstKey.slice(0,4))*12+Number(firstKey.slice(5,7))-1));
 const canNext=!!(view&&last&&(view.y*12+view.m)<(last.y*12+last.m));
 const move=(n:number)=>view&&setView({y:view.y+Math.floor((view.m+n)/12),m:(view.m+n+12)%12});
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setTouched(true);if(!valid||!slot)return;setState("sending");
 const requested=`${lagosDate(slot.start)} ${lagosTime(slot.start)} Lagos (${localDate(slot.start)} ${localTime(slot.start)} ${zone||"local time"})`;
 try{const res=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:ACCESS_KEY,subject:`New call request: ${form.name}${form.company?` (${form.company})`:""}`,from_name:"ERA Product & Project · Book a call",replyto:form.email,Name:form.name,Email:form.email,Company:form.company||"–",LinkedIn:form.linkedin||"–",Topic:form.topic,"Requested time":requested,"Their intro":form.intro})});const json=await res.json().catch(()=>({}));setState(res.ok&&json.success!==false?"sent":"error");}catch{setState("error");}}
 if(!open)return null;
 return <div className="booking-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
  <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
   <header className="booking-modal-head"><div><p className="eyebrow"><span className="eyebrow-line"/> BOOK A CONVERSATION</p><h2 id="booking-title">Let’s find a time to talk.</h2><p>A 30-minute introductory call. Choose a date and time that works for you.</p></div><button type="button" className="booking-close" onClick={onClose} aria-label="Close booking"><X/></button></header>
   {state==="sent"&&slot?<div className="booking-success"><CheckCircle2 size={36}/><h3>Thanks, {form.name.split(" ")[0]}.</h3><p>Your request for {localDate(slot.start)} at {localTime(slot.start)} your time ({lagosTime(slot.start)} in Lagos) has been sent. I’ll confirm by email within a day.</p><button className="button button-dark" onClick={onClose}>Close</button></div>:
   <form className="booking-form" onSubmit={submit} noValidate>
    <div className="booking-fields">
     <label>Your name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoComplete="name"/></label>
     <label>Work email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} autoComplete="email"/></label>
     <label>Company <span>(optional)</span><input value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/></label>
     <label>LinkedIn <span>(optional)</span><input value={form.linkedin} onChange={e=>setForm({...form,linkedin:e.target.value})} placeholder="linkedin.com/in/…"/></label>
    </div>
    <label className="booking-topic">What would you like to discuss?<select value={form.topic} onChange={e=>setForm({...form,topic:e.target.value})}><option value="">Choose a topic</option>{TOPICS.map(t=><option key={t}>{t}</option>)}</select></label>
    <label className="booking-intro">A short introduction<textarea rows={3} maxLength={500} value={form.intro} onChange={e=>setForm({...form,intro:e.target.value})} placeholder="A little about what you're working on and what you'd like to discuss."/></label>
    <div className="booking-calendar-wrap"><div className="booking-calendar"><div className="booking-calendar-head"><b>Choose a date</b><span><button type="button" onClick={()=>move(-1)} disabled={!canPrev}>‹</button>{view?new Date(Date.UTC(view.y,view.m,1)).toLocaleDateString(undefined,{month:"long",year:"numeric",timeZone:"UTC"}):"Loading"}<button type="button" onClick={()=>move(1)} disabled={!canNext}>›</button></span></div><div className="booking-days">{DOW.map(d=><span key={d}>{d}</span>)}{grid.map((c,i)=>c===null?<i key={i}/>: "off" in c?<button key={i} type="button" disabled className="off">{c.d}</button>:<button key={i} type="button" className={dayKey===key(c.y,c.m,c.d)?"selected":""} onClick={()=>{setDayKey(key(c.y,c.m,c.d));setSlot(null);}}>{c.d}</button>)}</div></div>
     <div className="booking-slots"><b>{day?localDate(day.slots[0].start):"Available times"} <small>· {zone||"your time"}</small></b>{day?day.slots.map(s=><button key={s.hour} type="button" className={slot?.hour===s.hour?"selected":""} onClick={()=>setSlot(s)}>{localTime(s.start)}<small>{lagosTime(s.start)} Lagos</small></button>):<p>Select a highlighted weekday to see available times.</p>}</div></div>
    <p className="booking-note">{state==="error"?"Something went wrong. Please try again or email Olusola40@gmail.com.":touched&&!valid?"Please complete the highlighted details and select a time.":slot?`${localDate(slot.start)} · ${localTime(slot.start)} your time · 30 minutes`:"Times are shown in your local time zone. Available weekdays, 9am–5pm Lagos time."}</p>
    <button type="submit" className="button button-dark booking-submit" disabled={state==="sending"}>{state==="sending"?"Sending request…":"Send booking request"} <CalendarDays size={16}/></button>
    <p className="booking-disclaimer">This is a booking request, not an instant calendar confirmation. I’ll confirm the time by email within one day.</p>
   </form>}
  </section>
 </div>;
}
