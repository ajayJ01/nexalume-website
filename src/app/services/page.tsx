import { makePageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageIntro } from "@/components/sections/PageIntro";
import { capabilities } from "@/lib/capabilities";

export const metadata = makePageMetadata({
  title: "Services | Nexalume Solutions",
  description: "Explore AI assistants, custom software, and cloud automation services from Nexalume Solutions.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main">
      <PageIntro label="Services" title="AI, software, and automation services" description="Choose a starting point based on the problem your team needs to solve. Each engagement begins by outlining the workflow and agreeing on what the first release should do." links={capabilities.map(({ id, title }) => ({ label: title, href: `#${id}` }))} />
      <div className="section light catalogue">
        <div className="wrap detail-stack">
          {capabilities.map(({ icon: Icon, title, description, deliverables, id, when, firstRelease }) => {
            return (
              <section className="detail-card catalogue-card" id={id} key={id}>
                <div>
                  <span className="feature-icon"><Icon size={24} aria-hidden="true" /></span>
                  <h2>{title}</h2>
                  <p>{description}</p>
                  <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className="page-actions"><Link href={`/services/${id}`}>View service details</Link></div>
                </div>
                <div className="detail-notes">
                  <h3>When it fits</h3><p>{when}</p>
                  <h3>A practical first release</h3><p>{firstRelease}</p>
                </div>
              </section>
            );
          })}
          <div className="page-actions">
            <Link className="button button-primary" href="/contact#start-project">Discuss a project</Link>
            <Link href="/use-cases">Explore example projects</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
