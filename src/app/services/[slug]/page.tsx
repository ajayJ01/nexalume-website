import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/sections/PageIntro";
import { capabilities } from "@/lib/capabilities";
import { makePageMetadata } from "@/lib/metadata";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return capabilities.map(({ id }) => ({ slug: id }));
}

export const dynamicParams = false;

function getService(slug: string) {
  const service = capabilities.find(({ id }) => id === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = getService((await params).slug);
  return makePageMetadata({
    title: `${service.title} | Nexalume Solutions`,
    description: service.description,
    path: `/services/${service.id}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const service = getService((await params).slug);

  return (
    <main id="main">
      <PageIntro
        label={service.title}
        title={service.title}
        description={service.description}
        parent={{ label: "Services", href: "/services" }}
        links={[{ label: "What we can build", href: "#scope-title" }, { label: "A practical first release", href: "#first-release-title" }, { label: "Plan the project", href: "#planning-title" }]}
      />
      <section className="section light" aria-labelledby="scope-title">
        <div className="wrap service-scope">
          <div>
            <h2 id="scope-title">What we can build</h2>
            <div className="service-workstreams">
              {service.workstreams.map(({ title, detail }) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>
          <aside className="detail-notes service-first-release" aria-labelledby="first-release-title">
            <h3 id="first-release-title">A practical first release</h3>
            <p>{service.firstRelease}</p>
            <Link href={service.example.href}>Example project · {service.example.label}</Link>
          </aside>
        </div>
      </section>
      <section className="section company-section light" aria-labelledby="planning-title">
        <div className="wrap">
          <h2 id="planning-title">Plan the project</h2>
          <div className="detail-card service-planning">
            <div>
              <h3>What to bring to the first call</h3>
              <ul>{service.readiness.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h3>What to verify before launch</h3>
              <ul>{service.acceptance.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          <div className="page-actions">
            <Link href="/contact#start-project" className="button button-primary">Discuss your project</Link>
            <Link href="/services">See all services</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
