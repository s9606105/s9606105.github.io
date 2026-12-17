import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { contact, profile, siteUrl } from "@/lib/content";
import "./globals.css";

/**
 * Fonts are self-hosted, not pulled from Google at build time.
 *
 * `next/font/google` downloads the font files during `next build`. That
 * makes every build depend on fonts.googleapis.com being reachable from
 * wherever the build runs — and the first Docker build on the server failed
 * for exactly that reason. Vendoring the same three variable woff2 files
 * (latin subset, SIL OFL) into `src/app/fonts/` removes the network call
 * entirely: builds are reproducible, work offline, and visitors' browsers
 * never contact Google either.
 */
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Ting builds retrieval and data systems — RAG, local LLMs, vector search, and the schema decisions that make them scale — while leading a mixed senior/junior engineering team.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ting — Architect / Senior Software Engineer",
    template: "%s — Ting",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    siteName: profile.name,
    title: "Ting — Architect / Senior Software Engineer",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ting — Architect / Senior Software Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      // 內容以英文為主、中文為輔（Ting 平常溝通的方式），標成 zh-Hant 會讓
      // 螢幕閱讀器用中文發音引擎唸這些英文句子，搜尋引擎也可能誤判語系。
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full" suppressHydrationWarning>
        {/* Structured data: lets search engines render a richer result when
            someone googles Ting by name, rather than a plain blue link. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.role,
              description: profile.summary,
              url: siteUrl,
              email: `mailto:${contact.email}`,
              sameAs: [contact.github, contact.linkedin],
              knowsAbout: [
                "Retrieval-Augmented Generation",
                "Vector Search",
                "Local LLM Inference",
                "Data Platform Architecture",
                "Multi-Tenant SaaS",
                "Application Security",
              ],
            }),
          }}
        />
        {/*
          跳到主內容連結。target 是個 <div> 不是 <main>——大多數頁面元件自己
          已經 return 一個 <main>，這裡再包一層 <main> 會變成巢狀 <main>，
          對螢幕閱讀器是無效的地標結構。div + tabIndex 只是拿來當 focus
          落點，本身沒有語意，真正的地標仍然是各頁面自己的 <main>。
        */}
        <a href="#main-content" className="skip-link">
          skip to content
        </a>
        <Nav />
        <div id="main-content" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
