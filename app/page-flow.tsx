"use client"

import Link from "next/link"
import { ArcherContainer, ArcherElement } from "react-archer"

import { cn } from "@/lib/utils"

type PageFlowProps = {
  currentLabel?: string
  highlightCurrent?: boolean
  labelledBy?: string
  linkClassName?: string
  links: { href: string; label: string }[]
}

export function PageFlow({
  currentLabel = "Home",
  highlightCurrent = true,
  labelledBy = "explore-heading",
  linkClassName = "text-muted-foreground hover:text-foreground",
  links,
}: PageFlowProps) {
  return (
    <nav
      aria-labelledby={labelledBy}
      ref={(nav) => {
        nav?.querySelector("svg")?.setAttribute("aria-hidden", "true")
      }}
    >
      <ArcherContainer
        strokeColor="color-mix(in oklab, var(--foreground) 40%, transparent)"
        strokeWidth={1}
        strokeDasharray="3 3"
        lineStyle="curve"
      >
        <div className="flex items-start gap-8">
          <ArcherElement
            id="current-page"
            relations={links.map(({ href }) => ({ targetId: href, sourceAnchor: "right", targetAnchor: "left" }))}
          >
            <span
              aria-current="page"
              className={cn(
                "inline-flex h-9 shrink-0 items-center pe-3 text-sm",
                highlightCurrent ? "text-amber-700 dark:text-brand" : "text-zinc-700 dark:text-muted-foreground"
              )}
            >
              {currentLabel}
            </span>
          </ArcherElement>
          <ul className="grid min-w-0 gap-2">
            {links.map(({ href, label }) => (
              <li key={href}>
                <ArcherElement id={href}>
                  <Link
                    href={href}
                    className={cn(
                      "inline-flex min-h-9 max-w-full items-center px-2 text-sm wrap-anywhere break-keep transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                      linkClassName
                    )}
                  >
                    {label}
                  </Link>
                </ArcherElement>
              </li>
            ))}
          </ul>
        </div>
      </ArcherContainer>
    </nav>
  )
}
