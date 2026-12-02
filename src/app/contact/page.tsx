import { makePageMetadata } from "@/lib/metadata";
import { Contact } from "@/components/sections/Contact";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProjectFAQ } from "@/components/sections/ProjectFAQ";

export const metadata = makePageMetadata({
  title: "Contact | Nexalume Solutions",
  description: "Discuss your project with Nexalume Solutions by email, phone, or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main">
      <PageIntro label="Contact" title="Discuss your project" description="Tell us what you want to improve, who will use it, and which tools you use today. A short description is enough to start the conversation." links={[{ label: "Project brief", href: "#start-project" }, { label: "Direct contact", href: "#get-in-touch" }, { label: "Common questions", href: "#faq-title" }]} />
      <Contact standalone />
      <ProjectFAQ />
    </main>
  );
}
