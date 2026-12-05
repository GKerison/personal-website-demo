import type { Metadata } from "next"
import { Inter, Newsreader } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { site } from "@/content/site"

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-heading",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

const description =
  "Portfolio of a photographer working across portraits, editorial stories and landscape — available for commissions and portrait sittings."

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description,
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.role}`,
    description,
    siteName: site.name,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description,
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", inter.variable, newsreader.variable)}
    >
      <body>{children}</body>
    </html>
  )
}
