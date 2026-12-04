import {
  Brain,
  Cloud,
  Code2,
  Rocket,
  type LucideIcon,
} from "lucide-react";

const officeStreet = "9/132, Vaishali Nagar";
const officeCity = "Jaipur, Rajasthan 302021, India";

export const officeAddressLines = [
  `Basement, ${officeStreet}`,
  "Near Rajawat Manor, Chitrakoot",
  officeCity,
];

export const siteConfig = {
  name: "Nexalume Solutions",
  domain: "https://nexalume.in",
  tagline: "Building Intelligent Technology for Tomorrow.",
  email: "hello@nexalume.in",
  phone: "+91 86195 06356",
  whatsapp: "918619506356",
  address: officeAddressLines.join(", "),
};

export const officeMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${officeStreet}, Chitrakoot, ${officeCity}`)}`;

export const leadership = [
  { name: "Ajay Jakhar", role: "Director & CEO", initials: "AJ" },
  { name: "Harish Saini", role: "Director", initials: "HS" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export const trustedCompanies = [
  "GreenLeaf Retail",
  "SkillBridge Academy",
  "MediCare Plus",
  "UrbanBuild",
  "SwiftLogix",
  "DigiMart India",
];

export const stats = [
  { value: 50, suffix: "+", label: "Projects" },
  { value: 30, suffix: "+", label: "Clients" },
];

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  services: string[];
  gradient: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "ai",
    title: "AI Solutions",
    description:
      "Smart AI products that help your business work faster and smarter.",
    icon: Brain,
    gradient: "from-blue-600/20 to-cyan-500/20",
    services: [
      "Generative AI",
      "AI Chatbots",
      "LLM Applications",
      "RAG Solutions",
      "Machine Learning",
    ],
  },
  {
    id: "software",
    title: "Software Development",
    description:
      "Beautiful, fast web and mobile apps built for real-world growth.",
    icon: Code2,
    gradient: "from-violet-600/20 to-blue-500/20",
    services: [
      "Web Development",
      "Mobile Apps",
      "SaaS Products",
      "Custom Software",
      "API Integrations",
    ],
  },
  {
    id: "automation",
    title: "Automation & Cloud",
    description:
      "Reliable cloud setup and automation that scales with your business.",
    icon: Cloud,
    gradient: "from-cyan-600/20 to-emerald-500/20",
    services: [
      "Cloud Solutions",
      "DevOps",
      "Enterprise Automation",
      "Cyber Security",
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description: "Understand your goals and plan the right solution.",
    icon: Brain,
  },
  {
    step: "02",
    title: "Build",
    description: "Design and develop with weekly progress updates.",
    icon: Code2,
  },
  {
    step: "03",
    title: "Launch",
    description: "Deploy, test, and go live with confidence.",
    icon: Rocket,
  },
];

export const portfolioItems = [
  {
    title: "NexaMind Platform",
    category: "AI Platform",
    description: "AI dashboard for managing models and workflows.",
    tags: ["Next.js", "OpenAI"],
  },
  {
    title: "HealthSync Pro",
    category: "Healthcare",
    description: "Telemedicine app with smart symptom support.",
    tags: ["React", "FastAPI"],
  },
];

export const testimonials = [
  {
    quote:
      "Nexalume built our AI chatbot in 5 weeks. Our support team now saves hours every day.",
    author: "Rajesh Kumar",
    role: "Founder, FinServe Technologies",
    avatar: "RK",
  },
  {
    quote:
      "Our school management app was delivered on time with a clean design. Parents and teachers love using it.",
    author: "Priya Sharma",
    role: "Director, SkillBridge Academy",
    avatar: "PS",
  },
  {
    quote:
      "They automated our inventory and billing workflow. What used to take a full day now finishes in an hour.",
    author: "Amit Patel",
    role: "Owner, GreenLeaf Retail",
    avatar: "AP",
  },
  {
    quote:
      "Professional team from Jaipur. Clear updates every week and the final product exceeded our expectations.",
    author: "Neha Gupta",
    role: "Co-Founder, DigiMart India",
    avatar: "NG",
  },
];

export const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We build AI solutions, web & mobile apps, automation systems, and cloud infrastructure for startups and growing businesses.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Simple projects take 4-6 weeks. Larger apps typically take 2-4 months with weekly updates.",
  },
  {
    question: "How can I get started?",
    answer:
      "Fill the contact form or call us. We offer a free discovery call to understand your needs.",
  },
];

export const footerLinks = {
  services: [
    "AI Solutions",
    "Web Development",
    "Mobile Apps",
    "Cloud & DevOps",
    "Automation",
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
