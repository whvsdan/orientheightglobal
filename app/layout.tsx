import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { LoadingIndicator } from "@/components/loading-indicator"
import { ThemeToggle } from "@/components/theme-toggle"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "OrientHeight - Global Citizenship & Investment Solutions",
  description:
    "Transform your lifestyle with elite citizenship programs designed to give you and your family unmatched global mobility and freedom.",
  generator: "v0.app",
  keywords:
    "global citizenship, second citizenship, residency programs, investment migration, tax optimization, real estate investment",
  authors: [{ name: "OrientHeight" }],
  openGraph: {
    title: "OrientHeight - Global Citizenship & Investment Solutions",
    description:
      "Transform your lifestyle with elite citizenship programs designed to give you and your family unmatched global mobility and freedom.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/images/orientheight-logo.png", sizes: "32x32", type: "image/png" },
      { url: "/images/orientheight-logo.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/images/orientheight-logo.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/images/orientheight-logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body className="font-sans antialiased">
        <LoadingIndicator />
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
