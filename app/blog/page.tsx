import type { Metadata } from "next"
import Link from "next/link"

import { getBlogCategories } from "@/lib/blog-posts"
import { blogSlugPath } from "@/lib/blog-slug"

const publicationDate = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" })

export const metadata: Metadata = {
  title: "서재 | JGPARK",
  description: "작업과 관심사에 관한 글",
}

export default async function BlogPage() {
  const categories = await getBlogCategories()
  const recentPosts = categories
    .flatMap((category) => category.posts.filter((post) => post.showOnHome).map((post) => ({ ...post, category })))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3)

  return (
    <div className="min-h-svh px-[clamp(1.25rem,5vw,4rem)] py-[clamp(2rem,7svh,5.5rem)]">
      <div className="relative mx-auto w-full max-w-4xl">
        <div className="mb-2 flex w-fit items-center xl:absolute xl:top-0 xl:right-full xl:mr-12 xl:mb-0">
          <Link
            href="/"
            className="inline-flex min-h-8 items-start rounded-sm font-emphasis text-sm font-semibold whitespace-nowrap text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
          >
            집으로
          </Link>
        </div>
        <main className="grid gap-8 sm:gap-10">
          <header className="grid gap-3">
            <h1 className="font-emphasis">서재</h1>
            <p>작업과 관심사에 관한 글을 작성하고 있습니다.</p>
          </header>
          {recentPosts.length > 0 && (
            <section aria-labelledby="recent-posts" className="grid gap-4">
              <h2 id="recent-posts" className="font-emphasis text-lg font-semibold">
                최근 글
              </h2>
              <ul>
                {recentPosts.map((post) => (
                  <li key={`${post.category.slug}/${post.slug}`} className="border-b border-border">
                    <Link
                      href={`/blog/${post.category.slug}/${encodeURIComponent(blogSlugPath(post.slug))}`}
                      className="group grid min-h-11 min-w-0 gap-1 rounded-sm py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      <span className="font-emphasis text-base font-semibold wrap-anywhere break-keep underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] group-hover:decoration-foreground/60 group-focus-visible:decoration-foreground/60 motion-reduce:transition-none">
                        {post.title}
                      </span>
                      <span className="flex flex-wrap gap-x-3 text-xs text-muted-foreground">
                        <span>{post.category.name}</span>
                        <time dateTime={post.publishedAt}>{publicationDate.format(new Date(post.publishedAt))}</time>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="grid gap-8 sm:gap-10">
            {categories.map((category) => (
              <section key={category.slug} aria-labelledby={`category-${category.slug}`} className="grid gap-2.5">
                <div className="grid gap-0.5 wrap-anywhere break-keep">
                  <h2
                    id={`category-${category.slug}`}
                    className="scroll-mt-6 font-emphasis text-lg leading-[1.375rem] font-semibold"
                  >
                    <Link
                      href={`/blog/${category.slug}`}
                      className="inline-flex min-h-8 min-w-11 items-start rounded-sm underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
                    >
                      {category.name}
                    </Link>
                  </h2>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
