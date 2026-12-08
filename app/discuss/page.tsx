"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle, Linkedin, CalendarDays } from "lucide-react";
import { useState } from "react";
import BookingModal from "../components/BookingModal";
import ThemeToggle from "../components/ThemeToggle";

const email = "Olusola40@gmail.com";
const whatsapp = "https://wa.me/2349015934337";
const linkedin = "https://www.linkedin.com/in/ayodeji-ezekiel-olusola/";

const topics = [
  "I have a product idea and need help shaping it",
  "I need product strategy or discovery support",
  "I need help with requirements or technical delivery",
  "I need project or operational management support",
  "I want to improve an existing product or process",
  "I am exploring a collaboration",
  "Something else"
];

export default function DiscussPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Project discussion enquiry — ERA Product & Project");
    const body = encodeURIComponent(
      `Hello Olusola,\n\nI'd like to discuss: ${topic}\n\nA little about what I have in mind:\n${details}\n\nName: ${name}\nEmail: ${workEmail}\nCompany: ${company || "Not provided"}\n\nSent from the ERA Product & Project website.`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <header className="site-header">
        <div className="nav-wrap">
          <Link className="brand" href="/"><span className="brand-symbol">ERA<span>.</span></span><span className="brand-caption">PRODUCT & PROJECT</span></Link>
          <nav className="main-nav"><Link href="/#services">Services</Link><Link href="/#approach">How I work</Link><Link href="/#about">About</Link><Link className="nav-contact" href="/">Back to home <ArrowUpRight size={15}/></Link></nav>
          <ThemeToggle />
        </div>
      </header>
      <section className="section-shell discuss-page">
        <div className="discuss-intro">
          <p className="eyebrow"><span className="eyebrow-line"/> LET’S TALK ABOUT THE WORK</p>
          <h1>What would you like<br/>to <em>move forward?</em></h1>
          <p>You do not need to have a full brief or a finished plan before getting in touch. Start by telling me what you are working on, what is proving difficult or what you would like to achieve. A little context will help us make the first conversation useful.</p>
        </div>
        <div className="discuss-layout">
          <aside className="discuss-aside">
            <h2>A useful first conversation starts with understanding.</h2>
            <p>I’ll read what you share and use it to understand the situation before suggesting a next step. If it looks like a good fit, we can arrange a call and talk through the details.</p>
            <ul>
              <li>There is no need to have every answer yet.</li>
              <li>You can share an early idea or an existing challenge.</li>
              <li>We can work out the right kind of support together.</li>
            </ul>
            <p style={{marginTop:24}}>Prefer to speak directly?</p>
            <a className="contact-option" href={whatsapp} target="_blank" rel="noreferrer"><span className="contact-option-icon"><MessageCircle/></span><span><strong>WhatsApp</strong><small>Send a direct message.</small></span><ArrowUpRight/></a>
            <a className="contact-option" href={linkedin} target="_blank" rel="noreferrer"><span className="contact-option-icon"><Linkedin/></span><span><strong>LinkedIn</strong><small>Connect professionally.</small></span><ArrowUpRight/></a>
            <button className="contact-option contact-option-button" type="button" onClick={() => setBookingOpen(true)}><span className="contact-option-icon"><CalendarDays/></span><span><strong>Book a call</strong><small>Arrange a 30-minute introduction.</small></span><ArrowUpRight/></button>
          </aside>
          <form className="discuss-form" onSubmit={submitEnquiry}>
            <h2>Tell me a little about it.</h2>
            <p>Share only what you are comfortable sharing. The more context you provide, the easier it is to understand what you need.</p>
            <div className="discuss-fields">
              <label>Your name<input required value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="How should I address you?"/></label>
              <label>Your email<input required type="email" value={workEmail} onChange={e => setWorkEmail(e.target.value)} autoComplete="email" placeholder="you@company.com"/></label>
              <label>Company or organisation <span style={{fontWeight:400,color:"#7a817b"}}>(optional)</span><input value={company} onChange={e => setCompany(e.target.value)} autoComplete="organization" placeholder="Your organisation"/></label>
            </div>
            <label className="discuss-topic">What would you like to discuss?
              <select value={topic} onChange={e => setTopic(e.target.value)}>{topics.map(item => <option key={item}>{item}</option>)}</select>
            </label>
            <label className="discuss-message">A little more detail<textarea required rows={6} maxLength={2000} value={details} onChange={e => setDetails(e.target.value)} placeholder="What are you trying to do? What is getting in the way? What would a useful outcome look like?"/></label>
            <button className="button button-dark discuss-submit" type="submit">Send enquiry <ArrowUpRight size={17}/></button>
            <p className="discuss-privacy">This opens your email app with the details you entered, ready for you to review and send. Nothing is submitted or stored by this website.</p>
          </form>
        </div>
        <Link className="discuss-back" href="/"><ArrowLeft size={15}/> Back to ERA Product & Project</Link>
      </section>
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <footer className="site-footer"><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT MANAGEMENT & PROJECT DELIVERY SERVICES</span><a href={linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={12}/></a></div></footer>
    </main>
  );
}
