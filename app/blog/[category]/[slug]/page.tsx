import { notFound } from "next/navigation"

import { ParentLink } from "@/components/parent-link"
import { getBlogCategories, getBlogPost } from "@/lib/blog-posts"
import { blogSlugPath } from "@/lib/blog-slug"

const publicationDate = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" })

export async function generateStaticParams() {
  const categories = await getBlogCategories()

  return categories.flatMap(({ slug: category, posts }) =>
    posts.map(({ slug }) => ({ category, slug: blogSlugPath(slug) }))
  )
}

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
        <ParentLink href={`/blog/${entry.slug}`}>{entry.name}로</ParentLink>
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
