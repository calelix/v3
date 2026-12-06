import Link from "next/link"

type PageFlowProps = {
  linkClassName: string
  links: { href: string; label: string; description: string }[]
}

export function PageFlow({ linkClassName, links }: PageFlowProps) {
  return (
    <div className="mt-8 grid max-w-xl gap-x-8 gap-y-5 min-[24rem]:grid-cols-2 sm:mt-10">
      {links.map(({ href, label, description }) => (
        <div key={href} className="min-w-0 wrap-anywhere break-keep">
          <h2 className="text-base font-medium text-foreground">
            <Link href={href} className={linkClassName}>
              {label}
            </Link>
          </h2>
          <p className="mt-1">{description}</p>
        </div>
      ))}
    </div>
  )
}
