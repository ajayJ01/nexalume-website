import { makePageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/sections/Contact";
import { Leadership } from "@/components/sections/Leadership";
import { ProjectFAQ } from "@/components/sections/ProjectFAQ";
import { WorkflowPreview } from "@/components/sections/WorkflowPreview";
import { approach, capabilities } from "@/lib/capabilities";

export const metadata = makePageMetadata({
  title: "Nexalume Solutions | AI & Software Engineering in Jaipur",
  description: "Nexalume Solutions builds AI assistants, web products, and workflow automation for businesses from Jaipur, India.",
  path: "/",
});

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">SOFTWARE ENGINEERING IN JAIPUR</p>
            <h1 id="hero-title">Software built around <em>how you work.</em></h1>
            <p className="hero-description">Nexalume builds custom web apps, AI assistants, and automations for the work your team does every day.</p>
            <div className="actions">
              <Link href="/contact#start-project" className="button button-primary">Discuss your project</Link>
              <Link href="/services" className="button button-outline">Explore services</Link>
            </div>
          </div>
          <div className="hero-photo">
            <Image src="/nexalume-workbench.webp" alt="" fill preload sizes="(max-width: 860px) 94vw, 52vw" />
          </div>
        </div>
      </section>

      <section className="section light home-services" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-heading">
            <div><h2 id="services-title">What we build</h2></div>
            <p>Bring us a workflow that takes too long, a product you want to launch, or an internal tool your team has outgrown.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map(({ icon: Icon, id, title, description, deliverables }) => (
              <article className="capability" key={title}>
                <span className="feature-icon"><Icon aria-hidden="true" size={24} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="page-actions"><Link href={`/services/${id}`} aria-label={`View service details for ${title}`}>View service details</Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section work" id="portfolio" aria-labelledby="work-title">
        <div className="wrap split work-section">
          <div>
            <p className="eyebrow">PROJECT EXAMPLES</p>
            <h2 id="work-title">What could we build for you?</h2>
            <p className="section-intro">Explore three example projects, from the first workflow to what we’d verify before launch.</p>
            <div className="actions"><Link href="/use-cases" className="button button-outline">View use cases</Link></div>
          </div>
          <WorkflowPreview />
        </div>
      </section>

      <section className="section light" id="about" aria-labelledby="approach-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">HOW WE WORK</p>
            <h2 id="approach-title">From first conversation<br /> to handover.</h2>
            <p className="section-intro">Nexalume Solutions is an AI and software engineering company based in Jaipur. We work with you to define a useful first release and carry it through to launch.</p>
          </div>
          <ol className="approach-list">
            {approach.map(({ title, detail }) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
          </ol>
        </div>
      </section>
      <Leadership />
      <ProjectFAQ />
      <Contact />
    </main>
  );
}
