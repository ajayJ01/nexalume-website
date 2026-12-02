import { Command } from "lucide-react";
import Link from "next/link";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link className="brand" href="/" aria-label="Nexalume, home" onNavigate={onNavigate}>
      <span className="brand-icon" aria-hidden="true"><Command size={20} strokeWidth={2.5} /></span>
      <span>Nexa<span className="brand-accent">lume</span><small>SOLUTIONS</small></span>
    </Link>
  );
}
