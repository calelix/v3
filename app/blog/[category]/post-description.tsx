"use client"

import { useEffect, useRef, useState } from "react"

export function PostDescription({ id, description }: { id: string; description: string }) {
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const paragraph = paragraphRef.current
    if (!paragraph || expanded) return

    const measure = () => setOverflows(paragraph.scrollWidth > paragraph.clientWidth)
    const observer = new ResizeObserver(measure)

    observer.observe(paragraph)
    document.fonts.addEventListener("loadingdone", measure)

    return () => {
      observer.disconnect()
      document.fonts.removeEventListener("loadingdone", measure)
    }
  }, [description, expanded])

  return (
    <>
      <p
        ref={paragraphRef}
        id={id}
        className={
          expanded ? "text-sm wrap-anywhere break-keep text-muted-foreground" : "truncate text-sm text-muted-foreground"
        }
      >
        {description}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-controls={id}
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="inline-flex min-h-8 w-fit items-center rounded-sm text-xs text-muted-foreground underline decoration-foreground/25 underline-offset-[2.5px] hover:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground pointer-coarse:min-h-11"
        >
          {expanded ? "설명 접기" : "설명 펼치기"}
        </button>
      )}
    </>
  )
}
