"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Clock3, Layers3, Compass, Target, Route, HardHat } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import { services } from "./serviceData";

const icons = [Compass, Layers3, Target, Route, HardHat];

export default function ServicesPage() {
  return <main className="services-page">
    <header className="site-header"><div className="nav-wrap">
      <Link className="brand" href="/"><span className="brand-symbol">ERA<span>.</span></span><span className="brand-caption">PRODUCT & PROJECT</span></Link>
      <nav className="main-nav services-nav"><Link href="/">Home</Link><Link href="/#work">Selected work</Link><Link href="/discuss">Get in touch</Link></nav>
      <ThemeToggle />
    </div></header>
    <section className="section-shell services-page-shell">
      <Link className="services-back" href="/"><ArrowLeft size={15}/> Back to home</Link>
      <div className="services-page-intro">
        <p className="eyebrow">WORK WITH ERA</p>
        <h1>Select a <em>service.</em></h1>
        <p>Choose the kind of support you need. Each service page explains the scope, typical duration, expected outputs and engagement templates so you can make an informed start.</p>
      </div>
      <div className="services-selector-grid">
        {services.map((service, index) => {
          const Icon = icons[index];
          return <Link className="services-selector-card" href={`/services/${service.slug}`} key={service.slug}>
            <div className="services-selector-top"><span>{service.number} / SERVICE</span><span className="services-selector-icon"><Icon size={23}/></span></div>
            <h2>{service.title}</h2><p>{service.short}</p>
            <div className="services-selector-meta"><span><Clock3 size={15}/> {service.duration.split(",")[0]}</span><span><Layers3 size={15}/> 3 templates</span></div>
            <span className="services-selector-cta">View service details <ArrowUpRight size={16}/></span>
          </Link>;
        })}
      </div>
      <div className="services-selector-foot"><Check size={17}/><p>Not sure which service fits? <Link href="/discuss">Tell me what you are trying to achieve</Link> and we can work out the right starting point.</p></div>
    </section>
    <footer className="site-footer"><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT MANAGEMENT & PROJECT DELIVERY SERVICES</span><Link href="/discuss">START A CONVERSATION <ArrowUpRight size={12}/></Link></div></footer>
  </main>;
}
