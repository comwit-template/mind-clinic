'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { container, HoursTable, textLink } from '@/services/app/_components'
import { useClinic } from '@/services/app/state/clinic'
import { DoctorList } from './doctor-list'
import { FirstDayPreview } from './first-day-preview'
import { Hero } from './hero'
import { NextVisits } from './next-visits'
import { WordsSection } from './words-section'

export default function Home() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { clinic: info, doctors } = clinic.view.data
  return (
    <>
      <div className="grid md:min-h-[max(40rem,94svh)] md:grid-cols-[55fr_45fr] lg:grid-cols-[58fr_42fr]">
        <Hero clinic={info} />
        <NextVisits clinic={info} doctors={doctors} />
      </div>
      <WordsSection words={info.words} />
      <FirstDayPreview firstDay={info.firstDay} />
      <DoctorList doctors={doctors} />
      <section className="mt-24 bg-primary-surface md:mt-44">
        <div className={cn(container, 'grid gap-8 py-14 md:grid-cols-2 md:gap-16 md:py-24')}>
          <div>
            <h2 className="text-title-md font-medium">진료 시간</h2>
            <p className="mt-5 text-body">{info.location.address}</p>
            <Link href="/location" className={textLink}>오시는 길</Link>
          </div>
          <HoursTable hours={info.hours} className="border-input [&>div]:border-input" />
        </div>
      </section>
    </>
  )
}
