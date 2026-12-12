import { readFile } from "node:fs/promises"
import { join } from "node:path"

import matter from "gray-matter"
import type { ComponentType } from "react"

type Heading = { id: string; title: string }
export type BlogChapter = Heading & { sections: Heading[] }

const postModules = import.meta.glob<{ default: ComponentType; __blogOutline: BlogChapter[] }>([
  "/content/*/*.mdx",
  // Turbopack interprets ? in imported filenames as a query and cannot resolve them.
  "!/content/*/*[?]*.mdx",
])

export const blogCategories = [
  {
    slug: "building",
    name: "제작하기",
    description: "흥미로운 무언가를 만들어 보고 있습니다.",
  },
  {
    slug: "thinking",
    name: "생각하기",
    description: "크고 작은 일을 생각해 보고 있습니다.",
  },
  {
    slug: "reading",
    name: "열람하기",
    description: "궁금한 마음으로 조금씩 읽어 보고 있습니다.",
  },
] as const

function publicationDate(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z)?$/.test(value)) return

  const date = new Date(value)
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value.slice(0, 10)) return
  return date.toISOString()
}

export async function getBlogCategories() {
  return Promise.all(
    blogCategories.map(async (category) => {
      const prefix = `/content/${category.slug}/`
      const posts = await Promise.all(
        Object.keys(postModules)
          .filter((path) => path.startsWith(prefix))
          .map(async (path) => {
            const source = await readFile(
              join(process.cwd(), "content", category.slug, path.slice(prefix.length)),
              "utf8"
            )
            const opening = /^\uFEFF?---[ \t]*\r?\n/.exec(source)
            if (!opening) return
            const closing = /^---[ \t]*(?:\r?\n|$)/m.exec(source.slice(opening[0].length))
            if (!closing) return
            const header = source.slice(0, opening[0].length + closing.index + closing[0].length)
            const frontmatter: unknown = matter(header, { language: "yaml" }).data
            if (
              !frontmatter ||
              typeof frontmatter !== "object" ||
              !("status" in frontmatter) ||
              frontmatter.status !== "published"
            )
              return
            const title = "title" in frontmatter ? frontmatter.title : undefined
            const publishedAt = publicationDate("publishedAt" in frontmatter ? frontmatter.publishedAt : undefined)
            if (typeof title !== "string" || !title.trim() || !publishedAt) {
              throw new Error(
                `Invalid blog post metadata in ${path}. Expected title and a quoted publishedAt date or UTC ISO timestamp.`
              )
            }
            const description =
              "description" in frontmatter && typeof frontmatter.description === "string"
                ? frontmatter.description.trim() || undefined
                : undefined
            return {
              slug: path.slice(prefix.length, -".mdx".length),
              title,
              publishedAt,
              description,
              showOnHome: !("showOnHome" in frontmatter) || frontmatter.showOnHome !== false,
            }
          })
      )
      const published = posts.filter((post) => post !== undefined)
      published.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug))
      return { ...category, posts: published }
    })
  )
}

export async function getBlogPost(category: string, slug: string) {
  return postModules[`/content/${category}/${slug}.mdx`]()
}
