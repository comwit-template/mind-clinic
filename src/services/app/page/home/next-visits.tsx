'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { clock, dayLabel, shortDay, WEEKDAYS, weekday } from '@/lib/booking'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { nextVisits, type Clinic, type Doctor } from '@/lib/clinic'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, HoursTable, sectionTitle, textLink, useVisits } from '@/services/app/_components'

/** 첫 번째 진료(처음 오는 진료)를 받을 수 있는 가까운 세 날과 진료 시간 */
export function NextVisits({ clinic, doctors }: { clinic: Clinic; doctors: Doctor[] }) {
  const { calendar, failed } = useVisits()
  const [first] = clinic.treatments
  const next = calendar ? nextVisits(clinic, doctors, calendar, first) : null
  return (
    <section className="mt-24 bg-primary-surface md:mt-44">
      <div className={cn(container, 'grid gap-16 py-16 md:py-28 lg:grid-cols-[7fr_5fr]')}>
        <div>
          <h2 className={sectionTitle}>{first.name},<br />가장 가까운 날</h2>
          {failed || next?.length === 0 ? (
            <p className="mt-8 text-body text-pretty">{failed ?? '지금은 비어 있는 날이 없어요.'} 전화로 물어봐 주세요. <a href={`tel:${clinic.contact.phone}`} className="tabular-nums underline underline-offset-4">{clinic.contact.phone}</a></p>
          ) : (
            <ul className="mt-7 border-t border-input md:mt-10">
              {next
                ? next.map(({ day, time }) => (
                    <li key={day} className="border-b border-input">
                      <Link
                        href={`/reserve?treatment=${first.id}&day=${day}`}
                        aria-label={`${dayLabel(day)} ${clock(time.start)}부터 예약하기`}
                        className={cn('group flex items-baseline gap-5 py-3.5 md:gap-10 md:py-4', focusRing)}
                      >
                        <span className="numeral w-[5.5rem] text-[2rem] leading-none md:w-36 md:text-[3.25rem]">{shortDay(day)}</span>
                        <span className="text-body md:text-title-md md:font-normal">{WEEKDAYS[weekday(day)]}요일</span>
                        <span className="ml-auto text-body tabular-nums md:text-title-md md:font-normal">{clock(time.start)}부터</span>
                        <ArrowRightIcon className="size-4 self-center transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))
                : [0, 1, 2].map((row) => <li key={row} aria-hidden="true" className="border-b border-input py-4"><Skeleton className="h-8 w-full bg-canvas/50 md:h-13" /></li>)}
            </ul>
          )}
        </div>
        <div>
          <h2 className="text-title-md font-medium">진료 시간</h2>
          <HoursTable hours={clinic.hours} className="mt-4 border-input [&>div]:border-input" />
          <p className="mt-6 text-body text-pretty">{clinic.location.address}</p>
          <Link href="/location" className={textLink}>오시는 길</Link>
        </div>
      </div>
    </section>
  )
}
