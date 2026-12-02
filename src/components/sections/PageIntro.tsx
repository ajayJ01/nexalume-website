import Image from "next/image";
import Link from "next/link";

type IntroLink = { label: string; href: string };

export function PageIntro({ label, title, description, parent, links, image }: {
  label: string;
  title: string;
  description: string;
  parent?: IntroLink;
  links?: IntroLink[];
  image?: string;
}) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="wrap page-intro-grid">
        <div className="page-intro-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {parent && <><span aria-hidden="true">/</span><Link href={parent.href}>{parent.label}</Link></>}
            <span aria-hidden="true">/</span><span aria-current="page">{label}</span>
          </nav>
          <h1 id="page-title">{title}</h1>
          <p>{description}</p>
        </div>
        {image && <div className="page-intro-image"><Image src={image} alt="" fill preload sizes="(max-width: 780px) 90vw, 38vw" /></div>}
        {links && (
          <nav className="page-index" aria-label="On this page">
            <p>On this page</p>
            <ul>
              {links.map(({ label: text, href }) => <li key={href}><a href={href}>{text}</a></li>)}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
