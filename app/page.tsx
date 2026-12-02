export const metadata = {
  title: "소개",
  description: "제가 만든 서비스가 사용자에게 닿아 실제로 쓰이고, 작은 도움이라도 될 때 비로소 기여했다고 느낍니다.",
}

export default function Page() {
  return (
    <main className="min-h-svh px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-normal tracking-tight">JGPARK</h1>
        <div className="mt-6 space-y-4 text-muted-foreground">
          <p>
            제가 만드는 서비스가 사용자에게 어떤 가치를 전하는지, 그 가치를 전달하는 과정에서 우리를 불필요하게 번거롭게
            하거나 어렵게 만드는 요소는 무엇인지에 늘 관심이 있습니다. 사용자에게 닿아 실제로 쓰이고 작은 도움이라도 될
            때 비로소 기여했다고 느낍니다.
          </p>
          <p>
            소설을 읽는 것을 좋아하고 카페에 앉아 공부하며 생각을 정리하는 시간을 즐깁니다. 혼자 깊이 집중하는 순간을
            좋아하면서도, 때로는 대화를 통해 생각이 확장되는 경험을 소중하게 여깁니다.
          </p>
        </div>
      </div>
    </main>
  )
}
