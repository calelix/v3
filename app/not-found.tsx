import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "404 | JGPARK",
}

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-[clamp(1.25rem,5vw,4rem)] py-[clamp(2rem,7svh,5.5rem)]">
      <div className="grid w-full max-w-4xl justify-items-center gap-4 text-center break-keep">
        <h1 className="font-emphasis">404</h1>
        <p className="font-emphasis text-base leading-7 font-semibold">페이지를 찾을 수 없어요.</p>
        <svg aria-hidden="true" className="h-14 w-16 text-foreground/40" viewBox="0 0 64 56" fill="none">
          <path d="M32 1C32 12 13 12 13 25S32 38 32 50" stroke="currentColor" strokeDasharray="3 3" />
          <path d="M28 49L32 56L36 49Z" fill="currentColor" />
        </svg>
        <Link
          href="/"
          aria-label="잠시 쉬어가기, 홈으로"
          className={cn(
            buttonVariants({ variant: "secondary", size: "lg" }),
            "rounded-md font-emphasis text-sm font-semibold"
          )}
        >
          잠시 쉬어가기
        </Link>
      </div>
    </main>
  )
}
