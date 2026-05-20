import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CPM Environmental Inc – Environmental Remediation & Construction Management",
  description:
    "CPM Environmental Inc. (Cooper Pugeda Management) – California's trusted leader in environmental remediation, asbestos & lead abatement, demolition and construction management since 1993. San Francisco, Sacramento, Central Valley.",
  keywords:
    "asbestos abatement, lead abatement, environmental remediation, mold remediation, selective demolition, construction management, San Francisco, California, CPM Environmental",
  openGraph: {
    title: "CPM Environmental Inc",
    description: "California's trusted environmental remediation and construction management company since 1993.",
    type: "website",
    url: "https://cpmenvironmental.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
