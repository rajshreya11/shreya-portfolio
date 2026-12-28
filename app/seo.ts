import type { Metadata } from "next";
const configured =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);
export const origin = configured
  ? new URL(configured).origin
  : "http://localhost:3000";
export function pageMeta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const images = [
    {
      url: "/share.png",
      width: 1200,
      height: 630,
      alt: "Shreya Raj, Software Developer, beside a four-layer software system",
    },
  ];
  return {
    title,
    description,
    alternates: configured ? { canonical: path } : undefined,
    openGraph: {
      type: "website",
      siteName: "Shreya Raj",
      url: configured ? path : undefined,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
