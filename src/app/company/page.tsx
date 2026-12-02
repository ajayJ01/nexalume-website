import { makePageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Leadership } from "@/components/sections/Leadership";
import { PageIntro } from "@/components/sections/PageIntro";

export const metadata = makePageMetadata({
  title: "Company & Leadership | Nexalume Solutions",
  description: "Meet the directors of Nexalume Solutions and find out how the Jaipur-based company scopes and delivers software projects.",
  path: "/company",
  image: { url: "/nexalume-jaali.webp", alt: "Jaipur-inspired sandstone lattice" },
});

export default function CompanyPage() {
  return (
    <main id="main">
      <PageIntro label="Company" title="Nexalume Solutions" description="We’re a Jaipur-based AI and software engineering company. We help businesses plan and build software around the workflows their teams use every day." image="/nexalume-jaali.webp" />
      <section className="section light" id="approach" aria-labelledby="approach-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">PROJECT DELIVERY</p>
            <h2 id="approach-title">How we work</h2>
            <p className="section-intro">We start by understanding the people, systems, and decisions behind a workflow. That gives us a shared basis for deciding what to build first.</p>
            <div className="page-actions"><Link href="/contact">Talk to our team</Link></div>
          </div>
          <ol className="approach-list">
            <li><h3>Discovery and scope</h3><p>Review the current workflow, identify who owns each step, and agree on the first release, its dependencies, and how we’ll evaluate it.</p></li>
            <li><h3>Build and review</h3><p>Build in increments and review working software with the people who will use it. Use those reviews to check assumptions while the scope is still manageable.</p></li>
            <li><h3>Release and handover</h3><p>Prepare the deployment, verify agreed workflows, and document how to operate the system and where to look when something needs attention.</p></li>
          </ol>
        </div>
      </section>
      <Leadership />
    </main>
  );
}
