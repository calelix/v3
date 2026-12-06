import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata = {
  title: "갤러리",
  description: "일상의 순간을 담는 사진 갤러리",
}

export default function MomentsPage() {
  return (
    <main className="min-h-svh px-[clamp(1.25rem,5vw,4rem)] py-[clamp(2rem,7svh,5.5rem)]">
      <div className="mx-auto w-full max-w-4xl">
        <Breadcrumb aria-label="Breadcrumb" className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>JGPARK</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>갤러리</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1>갤러리</h1>
        <p className="mt-6 text-sm text-muted-foreground">아직 사진이 없습니다.</p>
      </div>
    </main>
  )
}
