export function blogSlugPath(slug: string) {
  if (slug && slug !== "." && slug !== ".." && !slug.startsWith("~") && !/[#?%\\]/.test(slug)) return slug

  return `~${Buffer.from(slug).toString("base64url")}`
}
