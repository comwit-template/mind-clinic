'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { clock, dayLabel, shortDay, WEEKDAYS, weekday } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { nextVisits, type Clinic, type Doctor } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { sectionTitle, textLink, useVisits } from '@/services/app/_components'

/** 첫 번째 진료(처음 오는 진료)를 받을 수 있는 가까운 세 날과 진료 시간 */
export function NextVisits({ clinic, doctors }: { clinic: Clinic; doctors: Doctor[] }) {
  const { calendar, failed } = useVisits()
  const [first] = clinic.treatments
  const next = calendar ? nextVisits(clinic, doctors, calendar, first) : null
  return (
    <section className="flex flex-col justify-center bg-wheat px-5 pb-9 sm:px-10 md:bg-primary-surface md:px-[4vw] md:pt-20 md:pb-12 lg:px-[5vw]">
      <div className="mx-auto w-full max-w-lg">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 className={sectionTitle}>{first.name} {first.minutes}분</h2>
          <Link href="/treatments" className={textLink}>진료와 비용</Link>
        </div>
        <p className="mt-1 text-label text-pretty text-soft-foreground md:mt-3 md:text-body">진료비는 상담 시간과 검사에 따라 달라집니다.</p>
        <Button asChild className="mt-4 h-12 w-full justify-between px-6 text-body font-medium md:mt-7 md:h-14">
          <Link href="/reserve">진료 선택 <ArrowRightIcon /></Link>
        </Button>
        <h3 className="mt-7 text-label font-medium md:mt-12 md:text-title-md">{first.name} 예약 가능일</h3>
        {failed || next?.length === 0 ? (
          <p className="mt-4 text-body text-pretty">{failed ?? '현재 예약 가능한 날짜가 없습니다.'}
            {sampleSite ? null : <> 전화 문의 <a href={`tel:${clinic.contact.phone}`} className="tabular-nums underline underline-offset-4">{clinic.contact.phone}</a></>}
          </p>
        ) : (
          <ul className="mt-2 border-t border-foreground/25 md:mt-4">
            {next
              ? next.map(({ day, time }) => (
                  <li key={day} className="border-b border-foreground/25">
                    <Link
                      href={`/reserve?treatment=${first.id}&day=${day}`}
                      aria-label={`${dayLabel(day)} ${clock(time.start)}부터, 예약 시간 선택`}
                      className={cn('group flex items-center gap-3 py-3 md:gap-4 md:py-5', focusRing)}
                    >
                      <span className="numeral w-20 text-[1.625rem] leading-none lg:w-28 lg:text-[2.5rem]">{shortDay(day)}</span>
                      <span className="text-label lg:text-body">{WEEKDAYS[weekday(day)]}요일</span>
                      <span className="ml-auto text-label tabular-nums lg:text-body">{clock(time.start)}부터</span>
                      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))
              : [0, 1, 2].map((row) => <li key={row} aria-hidden="true" className="border-b border-input py-3 md:py-5"><Skeleton className="h-7 w-full bg-canvas/50 lg:h-10" /></li>)}
          </ul>
        )}
      </div>
    </section>
  )
}
