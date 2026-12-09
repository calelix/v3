import Link from "next/link"
import { notFound } from "next/navigation"

import { blogCategories } from "@/lib/blog-posts"

export function generateStaticParams() {
  return blogCategories.map(({ slug }) => ({ category: slug }))
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const entry = blogCategories.find(({ slug }) => slug === category)

  if (!entry) notFound()

  return (
    <main className="min-h-svh px-[clamp(1.25rem,5vw,4rem)] py-[clamp(2rem,7svh,5.5rem)]">
      <div className="relative mx-auto w-full max-w-4xl">
        <div className="mb-2 flex w-fit items-center xl:absolute xl:top-0 xl:right-full xl:mr-12 xl:mb-0">
          <Link
            href="/blog"
            className="inline-flex min-h-8 items-start rounded-sm font-emphasis text-sm font-semibold whitespace-nowrap text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
          >
            서재로
          </Link>
        </div>
        <h1 className="font-emphasis">{entry.name}</h1>
      </div>
    </main>
  )
}
