'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Clinic } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, HelpLines, WindName } from '@/services/app/_components'
import { menu } from './menu'

export function Footer({ clinic }: { clinic: Clinic }) {
  const pathname = usePathname()
  if (pathname === '/reserve') return null
  const { contact, location } = clinic
  const facts = [
    contact.owner && `대표 ${contact.owner}`,
    contact.businessNumber && `사업자등록번호 ${contact.businessNumber}`,
    contact.licenseNumber && `의료기관 개설신고 ${contact.licenseNumber}`,
  ].filter(Boolean)
  return (
    <footer className="mt-auto bg-moss text-mist">
      <div className={cn(container, 'pt-14 pb-10 md:pt-20 md:pb-12')}>
        <HelpLines className="max-w-xl md:text-body" />
        <div className="mt-14 grid gap-10 md:mt-24 md:grid-cols-[1fr_auto]">
          <address className="space-y-1.5 text-label not-italic">
            <p className="mb-3 text-body font-medium">{clinic.koreanName}</p>
            <p>{location.address}</p>
            <p><a href={`tel:${contact.phone}`} className="tabular-nums underline-offset-4 hover:underline">{contact.phone}</a></p>
            {contact.email ? <p>{contact.email}</p> : null}
            {facts.length ? <p className="text-mist/75">{facts.join(' · ')}</p> : null}
          </address>
          <nav aria-label="아래 메뉴">
            <ul className="grid grid-cols-2 gap-x-12 text-label">
              {[...menu, { href: '/treatments#fees', label: '비급여 비용' }, { href: '/booking', label: '예약 확인' }].map(({ href, label }) => (
                <li key={href}><Link href={href} className="flex min-h-11 items-center underline-offset-4 hover:underline md:min-h-9">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        {sampleSite ? <p className="mt-8 text-caption text-mist/75">견본 사이트예요. 병원과 의료진, 예약 현황은 가상이고 사진은 AI로 만들었어요.</p> : null}
        <WindName name={clinic.name} className="mt-12 md:mt-16" />
      </div>
    </footer>
  )
}
