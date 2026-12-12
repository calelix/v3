import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { cache } from "react"

import { ParentLink } from "@/components/parent-link"
import { PostTableOfContents } from "@/components/post-table-of-contents"
import { getBlogCategories, getBlogPost } from "@/lib/blog-posts"
import { blogSlugPath } from "@/lib/blog-slug"

const publicationDate = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" })

type BlogPostPageProps = { params: Promise<{ category: string; slug: string }> }

const getPublishedPost = cache(async (category: string, slug: string) => {
  const entry = (await getBlogCategories()).find((item) => item.slug === category)
  const post = entry?.posts.find((item) => {
    const segment = blogSlugPath(item.slug)
    return encodeURIComponent(segment) === slug || segment === slug
  })

  if (!entry || !post) notFound()

  return { entry, post }
})

export async function generateStaticParams() {
  const categories = await getBlogCategories()

  return categories.flatMap(({ slug: category, posts }) =>
    posts.map(({ slug }) => ({ category, slug: blogSlugPath(slug) }))
  )
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { category, slug } = await params
  const { entry, post } = await getPublishedPost(category, slug)

  return {
    title: `${post.title} | JGPARK`,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      siteName: "JGPARK",
      publishedTime: post.publishedAt,
      section: entry.name,
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { category, slug } = await params
  const { entry, post } = await getPublishedPost(category, slug)

  const { default: Post, __blogOutline: blogOutline } = await getBlogPost(entry.slug, post.slug)

  return (
    <main className="min-h-svh px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-16 xl:py-22">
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
        <div className="relative mt-8 sm:mt-10">
          <PostTableOfContents
            key={`${entry.slug}/${post.slug}`}
            articleId="blog-post-content"
            chapters={blogOutline}
          />
          <article id="blog-post-content" className="typeset typeset-docs [&_h2]:scroll-mt-20 [&_h3]:scroll-mt-20">
            <Post />
          </article>
        </div>
      </div>
    </main>
  )
}
