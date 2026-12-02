import { Building2, MapPin } from "lucide-react";
import { leadership, officeAddressLines, officeMapUrl } from "@/lib/data";

export function Leadership() {
  return (
    <section className="section company-section light" id="leadership" aria-labelledby="leadership-title">
      <div className="wrap company-grid">
        <div>
          <p className="eyebrow">NEXALUME SOLUTIONS</p>
          <h2 id="leadership-title">Company leadership</h2>
          <ul className="leadership-list">
            {leadership.map(({ name, role, initials }) => (
              <li key={name}>
                <span className="leader-initials" aria-hidden="true">{initials}</span>
                <div><h3>{name}</h3><p>{role}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <section className="office-panel" id="office" aria-labelledby="office-title">
          <Building2 size={27} aria-hidden="true" />
          <h3 id="office-title">Jaipur office</h3>
          <address>
            {officeAddressLines.map((line) => <span key={line}>{line}</span>)}
          </address>
          <a className="button button-outline" href={officeMapUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={17} aria-hidden="true" /> Search address in Apple Maps
          </a>
        </section>
      </div>
    </section>
  );
}
