import type { Metadata } from "next";
import { siteConfig } from "./data";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
};

const defaultImage = {
  url: "/nexalume-workbench.webp",
  alt: "Editorial image of a software design session",
};

export function makePageMetadata({ title, description, path, image = defaultImage }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_IN",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
