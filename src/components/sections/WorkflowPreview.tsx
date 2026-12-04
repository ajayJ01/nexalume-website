"use client";

import Link from "next/link";
import { CircleCheck, FileText, Inbox, Search } from "lucide-react";
import { useState } from "react";

const examples = [
  {
    label: "AI search",
    icon: Search,
    title: "Ask your company handbook",
    input: "How do I onboard a new vendor?",
    output: "Collect their registration details, assign an approver, and submit the vendor form.",
    note: "Source: Vendor onboarding guide, section 2",
    href: "/use-cases#knowledge-assistant",
  },
  {
    label: "Customer portal",
    icon: Inbox,
    title: "Track a service request",
    input: "SR-1042 · Update billing details",
    output: "Your request is with the billing team. The next update will appear here.",
    note: "Status: In review",
    href: "/use-cases#customer-portal",
  },
  {
    label: "Approvals",
    icon: CircleCheck,
    title: "Route a purchase request",
    input: "Annual software renewal · ₹48,000",
    output: "The request has been assigned to the department manager for approval.",
    note: "Next step: Finance review after approval",
    href: "/use-cases#purchase-approvals",
  },
];

export function WorkflowPreview() {
  const [selected, setSelected] = useState(0);
  const { title, input, output, note, href, icon: Icon } = examples[selected];

  return (
    <section className="workflow-preview" aria-labelledby="preview-title">
      <div className="preview-top">
        <h2 id="preview-title">Try an example</h2>
        <span>Sample data</span>
      </div>
      <div className="preview-options" role="group" aria-label="Example workflows">
        {examples.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {label}
          </button>
        ))}
      </div>
      <div className="preview-result" aria-live="polite" key={selected}>
        <div className="preview-result-title"><Icon size={20} aria-hidden="true" /><h3>{title}</h3></div>
        <p className="preview-input">{input}</p>
        <p>{output}</p>
        <div className="preview-source"><FileText size={16} aria-hidden="true" />{note}</div>
      </div>
      <Link className="preview-link" href={href}>Read the project scope</Link>
    </section>
  );
}
