import { Asta_Sans, Grandiflora_One } from "next/font/google"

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

const astaSans = Asta_Sans({
  subsets: ["latin"],
  variable: "--font-asta-sans",
  fallback: ["sans-serif"],
  adjustFontFallback: false,
})

const grandifloraOne = Grandiflora_One({
  weight: "400",
  variable: "--font-grandiflora-one",
  preload: false,
  fallback: [],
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
      className={cn("antialiased", astaSans.variable, grandifloraOne.variable, "font-sans")}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
