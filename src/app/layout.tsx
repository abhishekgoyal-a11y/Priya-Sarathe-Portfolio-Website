import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://priya-sarathe.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Priya Sarathe | Senior QA Analyst | BFSI · Capital Markets · Insurance · Telecom",
    template: "%s | Priya Sarathe",
  },
  description:
    "Portfolio of Priya Sarathe — Senior QA Analyst with 12+ years delivering software testing across BFSI, Insurance (Humana), Capital Markets (Morgan Stanley GTRS / RDRS, PRISM, Old Mutual Wealth), Healthcare, and Telecom (VMO2, Starhub, Telefónica O2). ISTQB + TOSCA L1 & L2 certified.",
  keywords: [
    "Priya Sarathe",
    "Senior QA Analyst",
    "QA Test Manager",
    "Senior QA Lead",
    "ISTQB",
    "TOSCA",
    "TOSCA L1",
    "TOSCA L2",
    "Tosca Automation",
    "Selenium",
    "ATF",
    "SIT",
    "UAT",
    "Regression Testing",
    "Functional Testing",
    "GUI Testing",
    "Mobile Testing",
    "API Testing",
    "Database Testing",
    "Salesforce Testing",
    "Quality Center",
    "QTest",
    "JIRA",
    "Confluence",
    "Master Test Plan",
    "Impact Analysis",
    "Test Exit Report",
    "RTM",
    "Requirement Traceability Matrix",
    "CAB",
    "PRB",
    "Release Sign-off",
    "SQL Server",
    "Toad",
    "Azure",
    "GCP",
    "UNIX",
    "AS400",
    "Agile",
    "Scrum",
    "Waterfall",
    "BFSI",
    "Insurance",
    "Capital Markets",
    "Healthcare",
    "Telecom",
    "Humana",
    "Morgan Stanley",
    "GTRS",
    "RDRS",
    "PRISM",
    "Old Mutual Wealth",
    "VMO2",
    "Virgin Media O2",
    "Starhub",
    "Telefónica O2",
    "Tech Mahindra",
    "Capgemini",
    "Sogeti",
    "Capita",
    "Pune",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Priya Sarathe | Senior QA Analyst | BFSI · Capital Markets",
    description:
      "Portfolio of Priya Sarathe — 12+ years in Senior QA across BFSI, Capital Markets, Insurance, Healthcare, and Telecom.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Priya Sarathe | Senior QA Analyst",
    description:
      "12+ years in BFSI, Capital Markets, Insurance, Healthcare, and Telecom QA.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Senior QA Analyst",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Tech Mahindra",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Rajiv Gandhi Technical University, Bhopal",
  },
  knowsAbout: [
    "QA Analysis",
    "Test Management",
    "SIT",
    "UAT",
    "Regression Testing",
    "Tosca",
    "Selenium",
    "ATF",
    "Quality Center",
    "QTest",
    "JIRA",
    "Master Test Plan",
    "Impact Analysis",
    "RTM",
    "CAB",
    "PRB",
    "BFSI",
    "Insurance",
    "Capital Markets",
    "Healthcare",
    "Telecom",
    "Humana",
    "Morgan Stanley GTRS",
    "Morgan Stanley RDRS",
    "PRISM",
    "Old Mutual Wealth",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
