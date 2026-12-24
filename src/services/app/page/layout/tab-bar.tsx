'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const tabs = [
  { href: '/', label: '홈' },
  { href: '/first-day', label: '처음 오는 날' },
  { href: '/reserve', label: '예약' },
  { href: '/doctors', label: '의료진' },
  { href: '/location', label: '오시는 길' },
]

/** 휴대폰의 아래 막대. 그림 없이 글자만 두고 지금 있는 곳에만 줄을 긋는다. 예약하는 화면은 아래에 그 화면의 단추를 둔다. */
export function TabBar() {
  const pathname = usePathname()
  if (pathname === '/reserve') return null
  return (
    <>
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden" />
      <nav aria-label="바로가기" className="fixed inset-x-0 bottom-0 z-appbar border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid h-16 grid-cols-5 items-stretch">
          {tabs.map(({ href, label }) => {
            const current = pathname === href
            const main = href === '/reserve'
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current ? 'page' : undefined}
                  className={cn(
                    'relative flex h-full items-center justify-center text-caption whitespace-nowrap',
                    current ? 'font-semibold before:absolute before:inset-x-3 before:-top-px before:h-px before:bg-foreground' : main ? 'font-semibold' : 'text-soft-foreground',
                  )}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
