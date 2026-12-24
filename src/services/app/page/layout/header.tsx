'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Clinic } from '@/lib/clinic'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, wordmark } from '@/services/app/_components'
import { menu } from './menu'

const onScroll = (update: () => void) => {
  addEventListener('scroll', update, { passive: true })
  return () => removeEventListener('scroll', update)
}
const link = cn('flex min-h-11 items-center text-label font-medium underline-offset-8 hover:underline', focusRing)

/**
 * 홈의 첫 화면에서는 막대 없이 메뉴만 하늘에 얹는다. 이름은 하늘에 크게 있으니 두 번 보이지 않게 비워 두고,
 * 들판이 지나간 뒤에 막대가 내려온다.
 */
export function Header({ clinic }: { clinic: Clinic }) {
  const pathname = usePathname()
  const passed = useSyncExternalStore(onScroll, () => scrollY > innerHeight * 0.55, () => false)
  const bare = pathname === '/' && !passed
  return (
    <header
      className={cn(
        'top-0 z-sticky',
        pathname !== '/' ? 'sticky bg-background' : bare ? 'absolute inset-x-0' : 'fixed inset-x-0 animate-in bg-background duration-500 slide-in-from-top',
      )}
    >
      <div className={cn(container, 'flex h-14 items-center justify-between gap-6 lg:h-20')}>
        {bare ? (
          <span className="text-label">{clinic.koreanName}</span>
        ) : (
          <Link href="/" aria-label={`${clinic.name} ${clinic.koreanName} 첫 화면`} className={cn('flex min-h-11 items-center', focusRing)}>
            <span className={cn(wordmark, 'text-[1.625rem] lg:text-[1.875rem]')}>{clinic.name}</span>
          </Link>
        )}
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-7 lg:gap-9">
            {menu.map(({ href, label }) => (
              <li key={href} className="max-md:hidden">
                <Link href={href} aria-current={pathname === href ? 'page' : undefined} className={cn(link, pathname === href && 'underline decoration-1')}>{label}</Link>
              </li>
            ))}
            <li><Link href="/booking" aria-current={pathname === '/booking' ? 'page' : undefined} className={cn(link, pathname === '/booking' && 'underline decoration-1')}>예약 확인</Link></li>
            {bare ? null : <li className="max-md:hidden"><Link href="/reserve" className={cn(link, 'font-semibold')}>예약</Link></li>}
          </ul>
        </nav>
      </div>
    </header>
  )
}
