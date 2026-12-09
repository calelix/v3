import Link from "next/link"
import type { ComponentProps } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function HomeLink({ children = "집으로", className, ...props }: Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      {...props}
      href="/"
      className={cn(
        buttonVariants({ variant: "secondary", size: "lg" }),
        "rounded-md font-emphasis text-sm font-semibold",
        className
      )}
    >
      {children}
    </Link>
  )
}
