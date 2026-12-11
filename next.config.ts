import createMDX from "@next/mdx"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  pageExtensions: ["tsx", "ts", "jsx", "js", "mdx"],
}

export default createMDX({ options: { remarkPlugins: ["remark-frontmatter", "remark-gfm"] } })(nextConfig)
