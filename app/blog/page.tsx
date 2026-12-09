import { RiInbox2Line } from "@remixicon/react"
import type { Metadata } from "next"
import Link from "next/link"

import { getBlogCategories } from "@/lib/blog-posts"

export const metadata: Metadata = {
  title: "서재 | JGPARK",
  description: "작업과 관심사에 관한 글",
}

const publicationDate = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeZone: "UTC" })
const visiblePostCount = 3

type BlogPost = Awaited<ReturnType<typeof getBlogCategories>>[number]["posts"][number]

function PostList({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className="divide-y border-t">
      {posts.map((post) => (
        <li
          key={post.slug}
          className="grid gap-x-3 gap-y-0.5 py-2.5 min-[30rem]:grid-cols-[5.5rem_minmax(0,1fr)] min-[30rem]:items-baseline"
        >
          <span className="font-medium wrap-anywhere break-keep text-foreground">{post.title}</span>
          <time
            dateTime={post.publishedAt}
            className="text-xs whitespace-nowrap text-muted-foreground tabular-nums min-[30rem]:order-first"
          >
            {publicationDate.format(new Date(post.publishedAt))}
          </time>
        </li>
      ))}
    </ul>
  )
}

export default async function BlogPage() {
  const categories = await getBlogCategories()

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
        <main>
          <header>
            <h1 className="font-emphasis">서재</h1>
          </header>
          <div className="mt-8 sm:mt-10">
            {categories.map((category) => (
              <section
                key={category.slug}
                aria-labelledby={`category-${category.slug}`}
                className="grid gap-3 border-t py-6"
              >
                <div className="grid gap-1 wrap-anywhere break-keep">
                  <h2 id={`category-${category.slug}`} className="scroll-mt-6 font-emphasis text-lg font-semibold">
                    <Link
                      href={`/blog/${category.slug}`}
                      className="inline-flex min-h-8 min-w-11 items-center rounded-sm underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
                    >
                      {category.name}
                    </Link>
                  </h2>
                  <p>{category.description}</p>
                </div>
                {category.posts.length === 0 ? (
                  <p className="text-muted-foreground">
                    <span className="flex items-start gap-2 wrap-anywhere break-keep">
                      <RiInbox2Line aria-hidden="true" className="mt-[calc((1lh-1rem)/2)] size-4 shrink-0" />
                      아직 작성된 글이 없습니다.
                    </span>
                  </p>
                ) : (
                  <PostList posts={category.posts.slice(0, visiblePostCount)} />
                )}
              </section>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
