'use client'

import Link from 'next/link'
import { clock, WEEKDAYS, weekday, workSpans, type Day } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { weekRates, type Clinic, type Doctor } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, pageTitle, DoctorPhoto, sectionTitle } from '@/services/app/_components'
import { useClinic } from '@/services/app/state/clinic'

export default function Doctors() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { clinic: info, doctors } = clinic.view.data
  return (
    <div className="pt-8 md:pt-16">
      <h1 className={cn(container, pageTitle)}>의료진</h1>
      <div className={cn(container, 'mt-7 md:mt-14')}>
        {doctors.map((doctor, index) => {
          const showPhoto = sampleSite || !!doctor.photo
          return (
            <section
              key={doctor.id}
              id={doctor.slug}
              className={cn(
                'grid scroll-mt-14 gap-x-4 border-t border-border pt-4 pb-7 md:gap-x-10 md:pt-6 md:pb-24 lg:scroll-mt-20 lg:gap-x-6',
                showPhoto && 'grid-cols-[4rem_1fr] md:grid-cols-2 md:border-t-0 md:pt-0 lg:grid-cols-12',
              )}
            >
              <DoctorPhoto
                image={doctor.photo}
                alt={`${doctor.name} ${doctor.role}`}
                eager={index === 0}
                sizes="(min-width: 768px) 46vw, 64px"
                className={cn('aspect-[4/5] w-full self-start lg:row-start-1', index % 2 ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5 lg:col-start-2')}
              />
              <div className={cn('lg:row-start-1', showPhoto ? 'contents md:block lg:col-span-5' : 'max-w-2xl', showPhoto && (index % 2 ? 'lg:col-start-2' : 'lg:col-start-8'))}>
                <div className="self-center">
                  <p className="text-label text-muted-foreground">{doctor.role}</p>
                  <h2 className={cn(pageTitle, 'mt-1')}>{doctor.name}</h2>
                </div>
                <div className="col-span-full flex flex-col">
                  <p className="mt-3 text-title-lg md:mt-4 font-normal text-pretty">{doctor.line}</p>
                  <p className="mt-2 max-w-md md:mt-3 text-body text-pretty text-soft-foreground">{doctor.intro}</p>
                  {doctor.career.length ? (
                    <ul className="mt-8 border-t border-border text-label text-soft-foreground">
                      {doctor.career.map((line) => <li key={line} className="border-b border-border py-3">{line}</li>)}
                    </ul>
                  ) : null}
                  <p className="mt-4 text-label text-muted-foreground md:mt-8 lg:mt-6">{info.treatments.filter(({ id }) => doctor.treatmentIds.includes(id)).map(({ name }) => name).join(' · ')}</p>
                  <Button asChild className="mt-3 h-12 self-start md:mt-4 px-7 text-body font-medium"><Link href={`/reserve?doctor=${doctor.slug}`}>{doctor.name} 진료 선택</Link></Button>
                </div>
              </div>
            </section>
          )
        })}
      </div>
      <Timetable clinic={info} doctors={doctors} />
    </div>
  )
}

/** 의료진마다의 한 주. 쉬는 시간과 병원이 쉬는 요일은 이미 뺀 시간이다. */
function Timetable({ clinic, doctors }: { clinic: Clinic; doctors: Doctor[] }) {
  // 2028-01-03 은 월요일이다. 공휴일을 빼고 요일의 시간만 보려고 정해 둔 한 주를 쓴다.
  const week: Day[] = Array.from({ length: 6 }, (_, index) => `2028-01-0${index + 3}`)
  const hours = { ...clinic.hours, closures: [] }
  return (
    <section className="bg-primary-surface py-14 md:py-28">
      <div className={container}>
        <h2 className={sectionTitle}>진료 시간표</h2>
        <div className="no-scrollbar -mx-5 mt-6 overflow-x-auto px-5 sm:-mx-10 sm:px-10 md:mt-9 lg:mx-0 lg:px-0">
          <table className="w-full min-w-[43rem] border-t border-input tabular-nums">
            <thead>
              <tr className="border-b border-input text-label">
                <th scope="col" className="sticky left-0 z-raised w-24 bg-primary-surface py-3 text-left font-normal text-soft-foreground">담당</th>
                {week.map((day) => <th key={day} scope="col" className="py-3 text-left font-normal text-soft-foreground">{WEEKDAYS[weekday(day)]}</th>)}
              </tr>
            </thead>
            <tbody>
              {doctors.map((doctor) => (
                <tr key={doctor.id} className="border-b border-input align-top">
                  <th scope="row" className="sticky left-0 z-raised bg-primary-surface py-4 text-left text-body font-medium">{doctor.name}</th>
                  {week.map((day) => {
                    const spans = workSpans(hours, weekRates(doctor.week), day)
                    return (
                      <td key={day} className="py-4 text-label leading-6">
                        {spans.length ? spans.map(([from, to]) => <span key={from} className="block whitespace-nowrap">{clock(from)}–{clock(to)}</span>) : <span className="text-muted-foreground">–</span>}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
