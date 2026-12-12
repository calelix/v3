"use client"

import { useEffect, useRef, useState } from "react"

import type { BlogChapter } from "@/lib/blog-posts"

const tableOfContentsLabel = "On This Page"
const desktopQuery = "(min-width: 88rem) and (hover: hover) and (pointer: fine)"

function sectionId(hash: string) {
  const fragment = hash.slice(1)
  try {
    return decodeURIComponent(fragment)
  } catch {
    return fragment
  }
}

function measureSections(elements: HTMLElement[], articleTop: number) {
  return elements.map((element) => ({
    id: element.id,
    offset:
      element.getBoundingClientRect().top - articleTop - (parseFloat(getComputedStyle(element).scrollMarginTop) || 0),
  }))
}

type SectionPosition = { id: string; offset: number }
type ViewportPosition = { scrollY: number; maxScroll: number; articleStart: number }

function resolvePostSection(
  sections: SectionPosition[],
  { scrollY, maxScroll, articleStart }: ViewportPosition,
  selectedId?: string
) {
  const selected = selectedId ? sections.find(({ id }) => id === selectedId) : undefined
  if (selected) {
    const reachableOffset = Math.max(0, Math.min(articleStart + selected.offset, maxScroll))
    if (Math.abs(scrollY - reachableOffset) <= 1) return { id: selected.id, selectionReached: true }
  }

  const atEnd = maxScroll > 1 && scrollY >= maxScroll - 1
  const current = atEnd ? sections.at(-1) : sections.findLast(({ offset }) => articleStart + offset <= scrollY + 1)
  return { id: (current ?? sections[0])?.id, selectionReached: false }
}

export function PostTableOfContents({ articleId, chapters }: { articleId: string; chapters: BlogChapter[] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const article = document.getElementById(articleId)
    const nav = navRef.current
    if (!article || !nav || !chapters.length) return

    const desktop = window.matchMedia(desktopQuery)

    const subscribe = (selectedId?: string) => {
      const elements = chapters
        .flatMap((chapter) => [chapter, ...chapter.sections])
        .flatMap(({ id }) => {
          const element = document.getElementById(id)
          return element && article.contains(element) ? [element] : []
        })
      const listeners = new AbortController()
      const { signal } = listeners
      let frame = 0
      let positions: SectionPosition[] | undefined

      const scheduleUpdate = () => {
        if (signal.aborted || frame) return
        frame = requestAnimationFrame(() => {
          frame = 0
          const scrollY = window.scrollY
          const articleTop = article.getBoundingClientRect().top
          positions ??= measureSections(elements, articleTop)
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
          const result = resolvePostSection(
            positions,
            { scrollY, maxScroll, articleStart: scrollY + articleTop },
            selectedId
          )
          if (!result.selectionReached) selectedId = undefined
          setActiveId(result.id)
        })
      }

      const invalidateLayout = () => {
        positions = undefined
        scheduleUpdate()
      }

      const readFragment = () => {
        selectedId = sectionId(window.location.hash)
        scheduleUpdate()
      }

      nav.addEventListener(
        "click",
        (event) => {
          const modified = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
          if (event.defaultPrevented || event.button || modified) return
          const link = event.target instanceof Element ? event.target.closest("a[href^='#']") : null
          if (!(link instanceof HTMLAnchorElement)) return
          selectedId = sectionId(link.hash)
          scheduleUpdate()
        },
        { signal }
      )
      window.addEventListener("scroll", scheduleUpdate, { passive: true, signal })
      window.addEventListener("resize", invalidateLayout, { signal })
      window.addEventListener("hashchange", readFragment, { signal })
      window.addEventListener("pageshow", readFragment, { signal })
      const observer = new ResizeObserver(invalidateLayout)
      observer.observe(article)

      scheduleUpdate()
      return () => {
        listeners.abort()
        observer.disconnect()
        cancelAnimationFrame(frame)
      }
    }

    let unsubscribe = desktop.matches ? subscribe(sectionId(window.location.hash)) : undefined
    const handleDesktopChange = () => {
      unsubscribe?.()
      unsubscribe = desktop.matches ? subscribe() : undefined
    }

    desktop.addEventListener("change", handleDesktopChange)
    return () => {
      desktop.removeEventListener("change", handleDesktopChange)
      unsubscribe?.()
    }
  }, [articleId, chapters])

  useEffect(() => {
    const list = navRef.current?.querySelector<HTMLOListElement>(".post-toc-list")
    const active = list?.querySelector<HTMLAnchorElement>('a[aria-current="location"]')
    if (!list || !active) return

    const revealActive = () => {
      if (list.contains(document.activeElement) && document.activeElement !== active) return
      if (list.clientHeight === 0 || list.clientHeight >= list.scrollHeight) return
      const viewport = list.getBoundingClientRect()
      const item = active.getBoundingClientRect()
      if (item.top < viewport.top) list.scrollTop += item.top - viewport.top
      else if (item.bottom > viewport.bottom) list.scrollTop += item.bottom - viewport.bottom
    }

    revealActive()
    const observer = new ResizeObserver(revealActive)
    observer.observe(list)
    return () => observer.disconnect()
  }, [activeId])

  if (!chapters.length) return null

  return (
    <div className="post-toc-rail">
      <nav ref={navRef} aria-label={tableOfContentsLabel} className="post-toc-rail-nav">
        <p className="post-toc-title">{tableOfContentsLabel}</p>
        <ol className="post-toc-list">
          {chapters.map(({ id, title, sections }) => (
            <li key={id}>
              <a
                className="py-0.5"
                href={`#${encodeURIComponent(id)}`}
                aria-current={id === activeId ? "location" : undefined}
              >
                {title}
              </a>
              {sections.length > 0 && (
                <ol>
                  {sections.map(({ id, title }) => (
                    <li key={id}>
                      <a
                        className="py-0.5"
                        href={`#${encodeURIComponent(id)}`}
                        aria-current={id === activeId ? "location" : undefined}
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  )
}
