import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Archivo, Anton } from "next/font/google"
import "./globals.css"
import Script from "next/script"


const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
})

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AgencyReading — Independent magazines, delivered",
  description:
    "A bold newsstand for the endlessly curious. Buy single issues of the best independent magazines across tech, news, food, design, travel, art, business, and music.",
  generator: "v0.app",
  icons: {
    icon: "/covers/favicon.png",
    apple: "/covers/favicon.png",
  },
}
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f8f6ef",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${archivo.variable} ${anton.variable}`}>
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9880287056176748"
     crossorigin="anonymous"></script>
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
