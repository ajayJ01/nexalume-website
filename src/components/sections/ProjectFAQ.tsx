import { Plus } from "lucide-react";

const questions = [
  { question: "Can you build on top of our existing tools?", answer: "Yes. We start by reviewing the APIs, data access, and permissions available in your current tools, then scope the integration around those constraints." },
  { question: "What should I bring to the first conversation?", answer: "A short description of the problem, the people affected, and any systems already involved is enough. Share a target date or budget range if you have one." },
  { question: "Can we start with a prototype?", answer: "Yes. We can scope a small prototype around one workflow and agree on what needs to be true before investing in a larger build." },
];

export function ProjectFAQ() {
  return (
    <section className="section faq light" aria-labelledby="faq-title">
      <div className="wrap split">
        <div><p className="eyebrow">FAQ</p><h2 id="faq-title">Before we start.</h2></div>
        <div>
          {questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}<Plus size={20} aria-hidden="true" /></summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
