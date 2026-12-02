import { ClipboardCheck, Inbox, MapPin, Route, Search, Users } from "lucide-react";
import { capabilities } from "./capabilities";

export const navigation = [
  {
    label: "Services",
    href: "/services",
    links: capabilities.map(({ id, icon, title, menuDescription }) => ({
      icon,
      label: title,
      href: `/services/${id}`,
      description: menuDescription,
    })),
  },
  {
    label: "Use cases",
    href: "/use-cases",
    links: [
      { icon: Search, label: "Knowledge assistant", href: "/use-cases#knowledge-assistant", description: "Answers backed by company documents" },
      { icon: ClipboardCheck, label: "Purchase approvals", href: "/use-cases#purchase-approvals", description: "Route and track requests" },
      { icon: Inbox, label: "Customer portal", href: "/use-cases#customer-portal", description: "Self-service request tracking" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    links: [
      { icon: Route, label: "How we work", href: "/company#approach", description: "From scope to handover" },
      { icon: Users, label: "Leadership", href: "/company#leadership", description: "Meet our directors" },
      { icon: MapPin, label: "Jaipur office", href: "/company#office", description: "Address and directions" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

