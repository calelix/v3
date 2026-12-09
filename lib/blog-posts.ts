import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"

export const blogCategories = [
  {
    slug: "building",
    name: "제작하기",
    description: "무언가를 만들면서 무엇을 고민했고 어떤 선택을 했는지 기록한다.",
  },
  {
    slug: "thinking",
    name: "생각하기",
    description: "혼자 앉아 떠오른 질문이나 생각을 글로 풀어낸다.",
  },
  {
    slug: "reading",
    name: "열람하기",
    description: "다른 사람이 쓴 글이나 책에서 마음에 남은 대목과, 거기서 이어진 내 생각을 담는다.",
  },
] as const

function isPublicationDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const date = new Date(value)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

async function readPost(directory: string, slug: string) {
  const metadataPath = join(directory, `${slug}.json`)
  const source = await readFile(metadataPath, "utf8")
  let metadata: unknown
  try {
    metadata = JSON.parse(source)
  } catch (cause) {
    throw new Error(`Invalid blog post JSON in ${metadataPath}`, { cause })
  }

  if (
    !metadata ||
    typeof metadata !== "object" ||
    !("title" in metadata) ||
    typeof metadata.title !== "string" ||
    !metadata.title.trim() ||
    !("publishedAt" in metadata) ||
    !isPublicationDate(metadata.publishedAt)
  ) {
    throw new Error(`Invalid blog post metadata in ${metadataPath}. Expected title and publishedAt (YYYY-MM-DD).`)
  }

  return { slug, title: metadata.title, publishedAt: metadata.publishedAt }
}

/** Publishes MDX files that have a sibling JSON file containing their title and publication date. */
export function getBlogCategories() {
  return Promise.all(
    blogCategories.map(async (category) => {
      const directory = join(process.cwd(), "content", category.slug)
      const entries = await readdir(directory, { withFileTypes: true })
      const files = new Set(entries.filter((entry) => entry.isFile()).map((entry) => entry.name))
      const slugs = [...files].filter((file) => file.endsWith(".mdx")).map((file) => file.slice(0, -".mdx".length))
      const publishedSlugs = slugs.filter((slug) => files.has(`${slug}.json`))
      const posts = await Promise.all(publishedSlugs.map((slug) => readPost(directory, slug)))
      posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug))

      return { ...category, posts }
    })
  )
}
