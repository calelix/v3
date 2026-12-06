import { RiGithubFill, RiMailLine } from "@remixicon/react"
import Image from "next/image"

import { cn } from "@/lib/utils"

import { PageFlow } from "./page-flow"

export const metadata = {
  title: "JGPARK",
  description: "JGPARK's Personal Website",
}

const pageLinks = [
  { href: "/blog", label: "블로그" },
  { href: "/moments", label: "갤러리" },
]

export default function Page() {
  return (
    <main className="min-h-svh px-[clamp(1.25rem,5vw,4rem)] py-[clamp(2rem,7svh,5.5rem)]">
      <div className="mx-auto w-full max-w-4xl">
        <section
          className={cn(
            "grid gap-[clamp(1rem,4vw,1.5rem)]",
            "min-[45rem]:grid-cols-[minmax(0,1fr)_auto]",
            "min-[45rem]:gap-x-[clamp(2rem,5vw,4rem)] min-[45rem]:gap-y-[clamp(1rem,2vw,1.5rem)]"
          )}
        >
          <h1 className="min-[45rem]:self-end">JGPARK</h1>
          <div className="grid gap-[clamp(0.75rem,1.5vw,1rem)] wrap-anywhere break-keep min-[45rem]:self-start">
            <p className="leading-7">
              제가 만드는 서비스가 사용자에게 어떤 가치를 전하는지, 그 가치를 전달하는 과정에서 우리를 불필요하게
              번거롭게 하거나 어렵게 만드는 요소는 무엇인지에 늘 관심이 있습니다. 사용자에게 닿아 실제로 쓰이고 작은
              도움이라도 될 때 비로소 기여했다고 느낍니다.
            </p>
            <p className="leading-7">
              소설을 읽는 것을 좋아하고 카페에 앉아 공부하며 생각을 정리하는 시간을 즐깁니다. 혼자 깊이 집중하는 순간을
              좋아하면서도, 때로는 대화를 통해 생각이 확장되는 경험을 소중하게 여깁니다.
            </p>
            <nav aria-label="Links" lang="en" className="-ms-1.5 flex gap-1">
              <a
                href="mailto:jgpark7281@gmail.com"
                aria-label="Send email"
                className="inline-flex size-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <RiMailLine aria-hidden="true" className="size-5" />
              </a>
              <a
                href="https://github.com/calelix"
                aria-label="GitHub profile"
                className="inline-flex size-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <RiGithubFill aria-hidden="true" className="size-5" />
              </a>
            </nav>
          </div>
          <div
            className={cn(
              "w-[clamp(8rem,36vw,10.5rem)] max-w-full drop-shadow-[0_1px_3px] drop-shadow-black/18 dark:drop-shadow-white/20",
              "min-[45rem]:col-start-2 min-[45rem]:row-span-2 min-[45rem]:row-start-1",
              "min-[45rem]:w-[clamp(10.5rem,18vw,12.5rem)] min-[45rem]:self-center"
            )}
          >
            <Image
              className="h-auto w-full mask-[radial-gradient(ellipse_70%_83%_at_50%_17%,#000_82%,transparent)]"
              src="/JGPARK.png"
              alt="Profile photo of JGPARK"
              width={1254}
              height={1254}
              sizes="(min-width: 45rem) clamp(10.5rem, 18vw, 12.5rem), clamp(8rem, 36vw, 10.5rem)"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>
        {pageLinks.length > 0 && (
          <section className="mt-8 grid gap-3 sm:mt-10">
            <h2 id="explore-heading" className="text-sm font-medium">
              둘러보기
            </h2>
            <PageFlow
              currentLabel="홈"
              highlightCurrent={false}
              linkClassName="text-inherit hover:text-brand"
              links={pageLinks}
            />
          </section>
        )}
      </div>
    </main>
  )
}
