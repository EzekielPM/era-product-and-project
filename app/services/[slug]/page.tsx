import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock3, Layers3, MessageCircle } from "lucide-react";
import ThemeToggle from "../../components/ThemeToggle";
import PackagePicker from "../PackagePicker";
import { services, serviceBySlug } from "../serviceData";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  return <main className="services-page">
    <header className="site-header"><div className="nav-wrap">
      <Link className="brand" href="/"><span className="brand-symbol">ERA<span>.</span></span><span className="brand-caption">PRODUCT & PROJECT</span></Link>
      <nav className="main-nav services-nav"><Link href="/services">All services</Link><Link href="/#work">Selected work</Link><Link href="/discuss">Get in touch</Link></nav>
      <ThemeToggle />
    </div></header>
    <section className="section-shell service-detail-shell">
      <Link className="services-back" href="/services"><ArrowLeft size={15}/> All services</Link>
      <div className="service-detail-hero">
        <p className="eyebrow">{service.number} / ERA SERVICE</p>
        <h1>{service.title.split(" & ").length > 1 ? <>{service.title.split(" & ")[0]} &amp;<br/><em>{service.title.split(" & ").slice(1).join(" & ")}</em></> : <>{service.title}</>}</h1>
        <p>{service.intro}</p>
        <div className="service-detail-actions"><Link className="button button-dark" href={`/request?service=${service.slug}`}>Request this service <ArrowUpRight size={16}/></Link><Link className="button button-outline" href={`/discuss?service=${service.slug}`}><MessageCircle size={16}/> Discuss this scope</Link></div>
      </div>
      <div className="service-detail-layout">
        <div className="service-detail-main">
          <section className="service-detail-panel"><p className="eyebrow">A GOOD FIT WHEN</p><h2>What this service helps with</h2><ul className="service-detail-list">{service.bestFor.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul></section>
          <section className="service-detail-panel"><p className="eyebrow">EXPECTED OUTPUTS</p><h2>What you can expect</h2><div className="service-output-grid">{service.deliverables.map((item,index) => <article key={item}><span>0{index+1}</span><p>{item}</p></article>)}</div></section>
          <section className="service-detail-panel service-template-panel"><p className="eyebrow">ENGAGEMENT TEMPLATES</p><h2>Choose a starting point.</h2><p className="service-template-intro">These are flexible engagement shapes, not fixed-price plans. We will confirm the exact scope, outputs and fee after understanding the work.</p><PackagePicker service={service}/><div className="service-scope-boundaries"><p className="eyebrow">SCOPE BOUNDARIES</p><p>{service.note}</p></div><div className="service-custom-scope"><p>Need something outside these starting points?</p><Link className="button button-outline" href={`/request?service=${service.slug}&package=custom`}>Request a customised scope <ArrowUpRight size={15}/></Link></div></section>
        </div>
        <aside className="service-detail-aside">
          <div className="service-duration-card"><span className="service-aside-icon"><Clock3 size={22}/></span><p className="eyebrow">TYPICAL DURATION</p><h2>{service.duration}</h2><small>Indicative only. Confirmed after the initial brief.</small></div>
          <div className="service-duration-card"><span className="service-aside-icon"><Layers3 size={22}/></span><p className="eyebrow">AVAILABLE TEMPLATES</p><h2>Starter · Standard · Pro</h2><small>We can adapt the engagement to the size and stage of the work.</small></div>
          <div className="service-aside-note"><h3>Not sure where to start?</h3><p>Share a little context and we can identify the most useful first step together.</p><Link href="/discuss">Talk through your project <ArrowUpRight size={15}/></Link></div>
        </aside>
      </div>
      <div className="service-detail-bottom"><p>Ready to move this work forward?</p><Link className="button button-dark" href={`/request?service=${service.slug}`}>Request this service <ArrowUpRight size={16}/></Link></div>
    </section>
    <footer className="site-footer"><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ERA Product & Project</span><span>PRODUCT MANAGEMENT & PROJECT DELIVERY SERVICES</span><Link href="/services">EXPLORE SERVICES <ArrowUpRight size={12}/></Link></div></footer>
  </main>;
}
