import { RiArrowRightUpLine } from "@remixicon/react"
import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

export const metadata = {
  title: "JGPARK",
  description: "JGPARK의 개인 웹사이트",
}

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
          <h1 className="font-emphasis">박종광﹒JGPARK</h1>
          <div className="grid gap-[clamp(0.75rem,1.5vw,1rem)] wrap-anywhere break-keep min-[45rem]:self-start">
            <p className="leading-7">
              제가 만드는 서비스가 사용자에게 어떤 가치를 전하는지, 그 가치를 전달하는 과정에서 우리를 불필요하게
              번거롭게 하거나 어렵게 만드는 요소는 무엇인지에 늘 관심이 있습니다. 사용자에게 닿아 실제로 쓰이고 작은
              도움이라도 될 때 비로소 기여했다고 느낍니다.
            </p>
            <p className="pb-[4.25rem] leading-7 pointer-coarse:pb-24">
              소설을 읽는 것을 좋아하고 카페에 앉아 공부하며 생각을 정리하는 시간을 즐깁니다. 혼자 깊이 집중하는 순간을
              좋아하면서도, 때로는 대화를 통해 생각이 확장되는 경험을 소중하게&#32;
              <span className="relative inline-block pe-24 whitespace-nowrap">
                여깁니다.
                <span
                  role="navigation"
                  aria-label="연락 링크"
                  className="absolute end-0 top-full flex w-24 items-start gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="h-4 w-6 -rotate-9 rounded-bl-2xl border-b border-l border-muted-foreground/70"
                  />
                  <span className="grid">
                    <a
                      href="mailto:jgpark7281@gmail.com"
                      className="inline-flex min-h-8 min-w-11 items-center rounded-sm font-emphasis text-sm leading-none font-semibold text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
                    >
                      Email
                    </a>
                    <a
                      href="https://github.com/calelix"
                      rel="noopener"
                      target="_blank"
                      aria-describedby="github-new-tab"
                      className="inline-flex min-h-8 min-w-11 items-center gap-1 rounded-sm font-emphasis text-sm leading-none font-semibold text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
                    >
                      GitHub
                      <RiArrowRightUpLine aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                    </a>
                  </span>
                </span>
              </span>
            </p>
            <span id="github-new-tab" hidden>
              새 탭에서 열림
            </span>
          </div>
          <div
            className={cn(
              "w-[clamp(8rem,36vw,10.5rem)] max-w-full drop-shadow-[0_1px_3px] drop-shadow-black/18 dark:drop-shadow-white/20",
              "min-[45rem]:col-start-2 min-[45rem]:row-span-2 min-[45rem]:row-start-1",
              "min-[45rem]:w-[clamp(10.5rem,18vw,12.5rem)] min-[45rem]:self-center"
            )}
          >
            <Image
              className="h-auto w-full mask-[radial-gradient(ellipse_70%_83%_at_50%_17%,#000_82%,transparent)] grayscale-[0.25]"
              src="/JGPARK.png"
              alt="JGPARK의 프로필 사진"
              width={1254}
              height={1254}
              sizes="(min-width: 45rem) clamp(10.5rem, 18vw, 12.5rem), clamp(8rem, 36vw, 10.5rem)"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>
        <nav aria-label="사이트 메뉴" className="mt-8 grid max-w-xl gap-x-8 gap-y-5 min-[24rem]:grid-cols-2 sm:mt-10">
          <div className="min-w-0 wrap-anywhere break-keep">
            <h2 className="scroll-mt-6 font-emphasis text-lg font-semibold">
              <Link
                href="/blog"
                className="inline-flex min-h-8 min-w-11 items-center rounded-sm underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
              >
                서재
              </Link>
            </h2>
            <p className="mt-1">작업과 관심사에 관한 글을 작성하고 있습니다.</p>
          </div>
          <div className="min-w-0 wrap-anywhere break-keep">
            <h2 className="scroll-mt-6 font-emphasis text-lg font-semibold">
              <Link
                href="/moments"
                className="inline-flex min-h-8 min-w-11 items-center rounded-sm underline decoration-foreground/25 decoration-1 underline-offset-[2.5px] transition-[text-decoration-color] duration-[240ms] hover:decoration-foreground/60 focus-visible:decoration-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none pointer-coarse:min-h-11"
              >
                사진첩
              </Link>
            </h2>
            <p className="mt-1">일상에서의 사진을 게시하고 있습니다.</p>
          </div>
        </nav>
      </div>
    </main>
  )
}
