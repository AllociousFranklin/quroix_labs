import "./globals.css";
import { Navigation } from "./Navigation";
import Script from "next/script";
import { SchemaMarkup } from "./components/SchemaMarkup";
import { Inter, Space_Grotesk } from 'next/font/google';

const sfProText = Inter({
  subsets: ['latin'],
  variable: '--font-sf-text',
  display: 'swap',
});

const sfProDisplay = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sf-display',
  display: 'swap',
});

const causten = Inter({
  subsets: ['latin'],
  variable: '--font-causten',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://quroixlabs.com'),
  title: {
    default: "Quroix Labs | Engineering Technology That Moves Business Forward",
    template: "%s | Quroix Labs",
  },
  description: "Quroix Labs is an elite AI automation agency architecting autonomous AI agents, intelligent workflows, and custom software. Utilizing the proprietary FlowPilot engine and AgentCore Framework for enterprise-grade automation.",
  keywords: ["AI Automation Agency", "Autonomous AI Agents", "Intelligent Workflows", "FlowPilot engine", "AgentCore Framework", "Enterprise AI Architecture", "RAG pipeline architecture", "LLM orchestration", "n8n integration", "business automation", "custom software development", "AI agents for enterprise", "workflow automation", "Quroix Labs"],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Quroix Labs | Engineering Technology That Moves Business Forward",
    description: "Architecting autonomous AI agents and intelligent workflows for the global enterprise. 50+ projects delivered, 10,000+ hours of manual labor replaced.",
    images: [{ url: "/images/quroixlabs.png", width: 1200, height: 630, alt: "Quroix Labs - Engineering Technology That Moves Business Forward" }],
    url: 'https://quroixlabs.com',
    siteName: 'Quroix Labs',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@quroixlabs',
    creator: '@quroixlabs',
    title: "Quroix Labs | Engineering Technology That Moves Business Forward",
    description: "Architecting autonomous AI agents and intelligent workflows for the global enterprise.",
    images: ["/images/quroixlabs.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
  category: 'technology',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Removed blocking Google Fonts link */}

        {/* Critical Hero CSS */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .hero-h1 {
                font-family: 'Inter', sans-serif;
                font-size: 3rem;
                line-height: 1;
                letter-spacing: -0.025em;
                font-weight: 500;
                color: white;
              }
              @media (min-width: 1024px) {
                .hero-h1 {
                  font-size: 4.5rem;
                }
              }
            `,
          }}
        />

        {/* Removed deferred preconnects to prevent Lighthouse unused connection warnings */}

        <SchemaMarkup />
      </head>
      <body className={`${sfProText.variable} ${sfProDisplay.variable} ${causten.variable}`}>
        <Navigation />
        {children}

        {/* Google Analytics (GA4) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PKD0WX02BV"
          strategy="afterInteractive"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PKD0WX02BV');
            `,
          }}
        />
      </body>
    </html>
  );
}
