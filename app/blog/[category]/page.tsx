import Link from "next/link"
import { notFound } from "next/navigation"

import { blogCategories, getBlogCategories } from "@/lib/blog-posts"
import { blogSlugPath } from "@/lib/blog-slug"

import { PostDescription } from "./post-description"

const publicationDate = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" })

export function generateStaticParams() {
  return blogCategories.map(({ slug }) => ({ category: slug }))
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const entry = (await getBlogCategories()).find(({ slug }) => slug === category)

  if (!entry) notFound()

  return (
    <div className="min-h-svh px-[clamp(1.25rem,5vw,4rem)] py-[clamp(2rem,7svh,5.5rem)]">
      <div className="relative mx-auto w-full max-w-4xl">
        <div className="mb-2 flex w-fit items-center xl:absolute xl:top-0 xl:right-full xl:mr-12 xl:mb-0">
          <Link
            href="/blog"
            className="inline-flex min-h-8 items-start rounded-sm font-emphasis text-sm font-semibold whitespace-nowrap text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
          >
            서재로
          </Link>
        </div>
        <main className="grid gap-10 sm:gap-14">
          <header className="grid gap-3">
            <h1 className="font-emphasis">{entry.name}</h1>
            <p className="leading-relaxed text-muted-foreground">{entry.description}</p>
          </header>
          {entry.posts.length === 0 ? (
            <p className="text-sm wrap-anywhere break-keep text-muted-foreground">아직 공개된 글이 없습니다.</p>
          ) : (
            <ul className="grid gap-6 sm:gap-8">
              {entry.posts.map((post) => {
                const id = `post-${encodeURIComponent(post.slug)}`
                return (
                  <li key={post.slug}>
                    <div className="grid min-w-0 gap-1">
                      <Link
                        href={`/blog/${entry.slug}/${encodeURIComponent(blogSlugPath(post.slug))}`}
                        aria-describedby={post.description ? `${id}-date ${id}-description` : `${id}-date`}
                        className="inline-flex min-h-8 w-fit max-w-full min-w-11 items-end rounded-sm font-emphasis text-base font-semibold wrap-anywhere break-keep text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
                      >
                        <span className="min-w-0">{post.title}</span>
                      </Link>
                      <time
                        id={`${id}-date`}
                        dateTime={post.publishedAt}
                        className="text-xs whitespace-nowrap text-muted-foreground"
                      >
                        {publicationDate.format(new Date(post.publishedAt))}
                      </time>
                      {post.description && <PostDescription id={`${id}-description`} description={post.description} />}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </main>
      </div>
    </div>
  )
}
