import { ChevronUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Brand } from "./Brand";
import { capabilities } from "@/lib/capabilities";
import { officeAddressLines, officeMapUrl, siteConfig } from "@/lib/data";

const emailHref = `mailto:${siteConfig.email}`;
const phoneHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;
const whatsappHref = `https://wa.me/${siteConfig.whatsapp}`;

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>Custom software, AI, and workflow automation from Jaipur.</p>
            <div className="footer-contact" aria-label="Contact details">
              <a href={emailHref}><Mail size={17} aria-hidden="true" /> {siteConfig.email}</a>
              <a href={phoneHref}><Phone size={17} aria-hidden="true" /> {siteConfig.phone}</a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp</a>
            </div>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <div className="footer-links">
              <h2>Services</h2>
              <Link href="/services">All services</Link>
              {capabilities.map(({ id, title }) => <Link key={id} href={`/services/${id}`}>{title}</Link>)}
            </div>
            <div className="footer-links">
              <h2>Company</h2>
              <Link href="/company">About Nexalume</Link>
              <Link href="/company#leadership">Leadership</Link>
              <Link href="/use-cases">Use cases</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
          <div className="footer-office">
            <div className="footer-office-title">
              <MapPin size={19} aria-hidden="true" />
              <h2>Jaipur office</h2>
            </div>
            <address>
              {officeAddressLines.map((line) => <span key={line}>{line}</span>)}
            </address>
            <a href={officeMapUrl} target="_blank" rel="noopener noreferrer">Search address in Apple Maps</a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {siteConfig.name}</small>
          <a href="#site-top">Back to top <ChevronUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
