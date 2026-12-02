import { makePageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { PageIntro } from "@/components/sections/PageIntro";

export const metadata = makePageMetadata({
  title: "Use Cases | Nexalume Solutions",
  description: "Illustrative AI and software project scopes for knowledge search, procurement approvals, and customer portals.",
  path: "/use-cases",
});

const examples = [
  {
    id: "knowledge-assistant",
    title: "Internal knowledge assistant",
    challenge: "Employees search policies, operating guides, and old chat threads to answer questions about routine procedures.",
    scope: "Index a defined library of approved documents and let employees ask questions in plain language. Show the cited source for each answer and flag questions the library cannot resolve.",
    checks: ["Test common questions against answers reviewed by policy owners.", "Check what happens when source material is missing or out of date.", "Verify that each role sees only documents it can access."],
  },
  {
    id: "purchase-approvals",
    title: "Purchase request approvals",
    challenge: "Requests arrive by email and chat, so managers lose track of what is pending and finance needs to confirm decisions manually.",
    scope: "Capture each request in one form, route it to the appropriate approver, and send approved records to finance. Give requesters a status view and record changes to the approval decision.",
    checks: ["Test approval routing at each spending threshold.", "Confirm that requests can be returned for missing details.", "Check what happens if a finance handoff needs to be retried."],
  },
  {
    id: "customer-portal",
    title: "Customer service portal",
    challenge: "Customers have to contact the service team whenever they need to check an open request or submit a supporting document.",
    scope: "Create a signed-in portal where customers can open a request, attach documents, and see status updates. Give staff a queue for ownership, follow-up, and resolution.",
    checks: ["Verify that customers can access only their own requests.", "Complete an intake-to-resolution walkthrough with staff.", "Check notifications and document uploads on a phone."],
  },
];

export default function UseCasesPage() {
  return (
    <main id="main">
      <PageIntro label="Use cases" title="Example projects, from problem to first release" description="These illustrative scopes show what we would build first and what we would test before launch." links={examples.map(({ id, title }) => ({ label: title, href: `#${id}` }))} />
      <div className="section light catalogue">
        <div className="wrap detail-stack">
          {examples.map(({ id, title, challenge, scope, checks }) => (
            <section className="detail-card catalogue-card case-card" id={id} key={id}>
              <div>
                <h2>{title}</h2>
                <p>{challenge}</p>
                <h3>First release</h3>
                <p>{scope}</p>
              </div>
              <div className="detail-notes">
                <h3>What to verify</h3>
                <ul>{checks.map((check) => <li key={check}>{check}</li>)}</ul>
              </div>
            </section>
          ))}
          <div className="page-actions">
            <Link href="/contact#start-project" className="button button-primary">Share your use case</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
