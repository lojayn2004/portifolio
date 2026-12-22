import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { Providers } from "@/components/Providers";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: {
    default: `${portfolio.name} — ${portfolio.role}`,
    template: `%s · ${portfolio.name}`,
  },
  description: portfolio.tagline,
  keywords: [
    "Lojayn Elkashif",
    "Backend Developer",
    "C#",
    ".NET",
    "ASP.NET Core",
    "FastAPI",
    "RAG",
    "CrewAI",
    "Cairo University",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: portfolio.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${portfolio.name} — ${portfolio.role}`,
    description: portfolio.tagline,
    siteName: `${portfolio.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.name} — ${portfolio.role}`,
    description: portfolio.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0d0e" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f6" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Tiny inline script executed before paint to prevent theme & CRT flash (FOUC).
 * Dark mode is the default unless the visitor previously chose light mode.
 */
const THEME_INIT_SCRIPT = `
(function() {
  try {
    var theme = localStorage.getItem('portfolio-theme');
    var root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme === 'light' ? 'light' : 'dark');
    var crt = localStorage.getItem('portfolio-crt');
    root.setAttribute('data-crt', crt === 'off' ? 'off' : 'on');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-bg text-fg antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-accent-fg"
        >
          Skip to content
        </a>
        <Providers>
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
