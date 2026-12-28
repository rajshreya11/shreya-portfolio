import "./globals.css";
import UI from "./UI";
import { github, linkedin } from "./data";
import { origin } from "./seo";
export const metadata = {
  metadataBase: new URL(origin),
  title: "Page not found | Shreya Raj",
  icons: { icon: "/sr.svg", apple: "/apple.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top">
        <noscript>
          <style>
            {".demo,.flow,.layerKeys,.caption,button{display:none!important}"}
          </style>
        </noscript>
        <UI />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <span>Shreya Raj</span>
          <a href="/recruiter">Recruiter View ↗</a>
          <a href="#top">Back to top ↑</a>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shreya Raj",
              jobTitle: "Software Developer",
              sameAs: [github, linkedin],
            }),
          }}
        />
      </body>
    </html>
  );
}
