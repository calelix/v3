import { Courier_Prime } from "next/font/google"
import localFont from "next/font/local"

import "./globals.css"
import favicon from "./favicon.svg"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export const metadata = {
  icons: {
    icon: {
      url: favicon.src,
      type: "image/svg+xml",
    },
  },
}

const hahmlet = localFont({
  src: "./fonts/hahmlet-hangul.woff2",
  weight: "100 900",
  variable: "--font-hahmlet",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF, U+FFA0-FFDC",
    },
  ],
})

const fontMono = Courier_Prime({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-courier-prime",
  adjustFontFallback: false,
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", hahmlet.variable)}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
