import Link from "next/link"
import { notFound } from "next/navigation"

import { getBlogCategories, getBlogPost } from "@/lib/blog-posts"
import { blogSlugPath } from "@/lib/blog-slug"

const publicationDate = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" })

export default async function BlogPostPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const entry = (await getBlogCategories()).find((item) => item.slug === category)
  const post = entry?.posts.find((item) => {
    const segment = blogSlugPath(item.slug)
    return encodeURIComponent(segment) === slug || segment === slug
  })

  if (!entry || !post) notFound()

  const Post = await getBlogPost(entry.slug, post.slug)

  return (
    <main className="min-h-svh px-[clamp(1.25rem,5vw,4rem)] py-[clamp(2rem,7svh,5.5rem)]">
      <div className="relative mx-auto w-full max-w-4xl">
        <div className="mb-2 flex w-fit items-center xl:absolute xl:top-0 xl:right-full xl:mr-12 xl:mb-0">
          <Link
            href={`/blog/${entry.slug}`}
            className="inline-flex min-h-8 items-start rounded-sm font-emphasis text-sm font-semibold whitespace-nowrap text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
          >
            {entry.name}로
          </Link>
        </div>
        <header className="grid gap-2">
          <h1 className="font-emphasis">{post.title}</h1>
          <time dateTime={post.publishedAt} className="text-xs text-muted-foreground">
            {publicationDate.format(new Date(post.publishedAt))}
          </time>
          {post.description && (
            <p className="text-sm leading-relaxed wrap-anywhere break-keep text-muted-foreground">{post.description}</p>
          )}
        </header>
        <article className="typeset typeset-docs mt-8 sm:mt-10">
          <Post />
        </article>
      </div>
    </main>
  )
}
