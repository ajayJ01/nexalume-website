"use client";

import { type FormEvent, useSyncExternalStore } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

const subscribeToClientReady = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const canComposeDraft = useSyncExternalStore(subscribeToClientReady, clientReady, serverReady);
  const email = `mailto:${siteConfig.email}`;
  const phone = `tel:${siteConfig.phone.replace(/\s/g, "")}`;
  const whatsapp = `https://wa.me/${siteConfig.whatsapp}`;

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = [
      "Hi Nexalume, I’d like to discuss a project.",
      `Name: ${String(data.get("name")).trim()}`,
      `Email: ${String(data.get("email")).trim()}`,
      `Area of interest: ${data.get("service")}`,
      "",
      String(data.get("message")).trim(),
    ].join("\n");

    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter instanceof HTMLButtonElement && submitter.value === "whatsapp") {
      window.open(`${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      return;
    }

    window.location.href = `${email}?subject=${encodeURIComponent("New project inquiry")}&body=${encodeURIComponent(message)}`;
  }

  return (
    <section className={`section contact${standalone ? " contact-standalone light" : ""}`} id="contact" aria-labelledby="contact-title">
      <div className="wrap split contact-grid">
        <div id="get-in-touch">
          <h2 id="contact-title">{standalone ? "Direct contact" : "Tell us what you want to build."}</h2>
          {!standalone && <p className="section-intro">Share what you’re working on and where you need help. We’ll use that to plan the first conversation.</p>}
          <address className="contact-links">
            <a href={email}><Mail size={19} aria-hidden="true" />{siteConfig.email}</a>
            <a href={phone}><Phone size={19} aria-hidden="true" />{siteConfig.phone}</a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" />Chat on WhatsApp</a>
            <Link href="/company#office"><MapPin size={19} aria-hidden="true" />Find our Jaipur office</Link>
          </address>
        </div>
        <section className="contact-form" id="start-project" aria-labelledby="project-brief-title">
          <h3 id="project-brief-title">Project brief</h3>
          {canComposeDraft ? (
            <form method="post" onSubmit={openDraft} aria-labelledby="project-brief-title" aria-describedby="contact-note">
              <div className="form-row">
                <label htmlFor="name">Your name<input id="name" name="name" autoComplete="name" maxLength={100} pattern=".*\S.*" required /></label>
                <label htmlFor="email">Work email<input id="email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
              </div>
              <label htmlFor="service">What can we help with?
                <select id="service" name="service" defaultValue="Not sure yet">
                  <option>Not sure yet</option>
                  <option>AI & knowledge systems</option>
                  <option>Web & software products</option>
                  <option>Automation & cloud</option>
                </select>
              </label>
              <label htmlFor="message">Project details
                <textarea id="message" name="message" rows={5} maxLength={1000} required placeholder="What would you like to build or improve?" onChange={(event) => event.currentTarget.setCustomValidity(event.currentTarget.value.trim() ? "" : "Please enter a short description of your project.")} />
              </label>
              <div className="actions">
                <button className="button button-primary" type="submit" value="email">Open email draft</button>
                <button className="button button-outline" type="submit" value="whatsapp">Open in WhatsApp</button>
              </div>
              <p id="contact-note">Review and send the draft from your email app or WhatsApp.</p>
            </form>
          ) : (
            <p className="contact-fallback">
              Share your project by <a href={email}>email</a> or <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
