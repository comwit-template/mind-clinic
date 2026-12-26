'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { Doctor, Treatment } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo, sectionTitle } from '@/services/app/_components'
import { useClinic } from '@/services/app/state/clinic'

export default function Treatments() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { clinic: info, doctors } = clinic.view.data
  return (
    <div className={cn(!info.fees.length && 'pb-24 md:pb-36')}>
      <div className={cn(container, 'pt-8 pb-10 md:pt-16 md:pb-24')}>
        <h1 className={pageTitle}>진료와 비용</h1>
        <p className="mt-4 max-w-md text-body text-pretty text-soft-foreground md:text-title-md md:font-normal">진료비는 상담 시간과 검사에 따라 달라집니다. 비용은 진료 당일 병원에서 결제합니다.</p>
        {info.fees.length ? <Link href="#fees" className="mt-4 inline-flex min-h-11 items-center text-body underline underline-offset-4">비급여 비용 보기</Link> : null}
      </div>
      {info.treatments.map((treatment, index) => (
        <TreatmentRow key={treatment.id} treatment={treatment} flip={index % 2 === 1} doctors={doctors.filter(({ treatmentIds }) => treatmentIds.includes(treatment.id))} />
      ))}
      {info.fees.length ? (
        <section id="fees" className="mt-16 scroll-mt-14 bg-primary-surface md:mt-28 lg:scroll-mt-20">
          <div className={cn(container, 'grid gap-7 py-14 md:grid-cols-[4fr_8fr] md:gap-16 md:py-28')}>
            <div>
              <h2 className={sectionTitle}>비급여 진료비용</h2>
              <p className="mt-3 max-w-sm text-body text-pretty text-soft-foreground">건강보험을 적용하지 않는 항목입니다. 정확한 비용은 방문 전 병원에 문의해 주세요.</p>
            </div>
            <dl className="border-t border-input">
              {info.fees.map(({ name, price }) => (
                <div key={name} className="flex justify-between gap-6 border-b border-input py-4 text-body"><dt>{name}</dt><dd className="text-right tabular-nums">{price}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
    </div>
  )
}

/** 한 줄에 사진 하나와 글. 넓은 화면에서는 사진이 좌우로 번갈아 놓인다. */
function TreatmentRow({ treatment, flip, doctors }: { treatment: Treatment; flip: boolean; doctors: Doctor[] }) {
  return (
    <section id={treatment.id} className={cn(container, 'scroll-mt-14 lg:scroll-mt-20')}>
      <div className="grid gap-x-10 gap-y-7 pb-16 md:grid-cols-[2fr_3fr] md:pb-24 lg:grid-cols-12 lg:gap-x-6">
        <Photo image={treatment.image} alt="" sizes="(min-width: 1024px) 40vw, (min-width: 768px) 40vw, 100vw" className={cn('-mx-5 aspect-[4/5] w-[calc(100%+2.5rem)] max-w-none sm:mx-0 sm:w-full lg:row-start-1', flip ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5')} />
        <div className={cn('flex flex-col lg:row-start-1', flip ? 'lg:col-span-5 lg:col-start-2' : 'lg:col-span-5 lg:col-start-7')}>
          <p className="flex items-baseline gap-1.5"><span className="numeral text-[2.5rem] leading-none md:text-[3.5rem]">{treatment.minutes}</span><span className="text-label text-soft-foreground">분</span></p>
          <h2 className={cn(sectionTitle, 'mt-3')}>{treatment.name}</h2>
          <p className="mt-3 text-title-md font-normal text-pretty">{treatment.summary}</p>
          <p className="mt-3 max-w-md text-body text-pretty text-soft-foreground">{treatment.when}</p>
          <ol className="mt-7 border-t border-border">
            {treatment.steps.map((step) => <li key={step} className="border-b border-border py-3 text-body">{step}</li>)}
          </ol>
          <h3 className="mt-7 text-label font-medium">주의 사항</h3>
          <p className="mt-1.5 text-body-sm text-pretty text-soft-foreground">{treatment.caution}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-auto lg:pt-8">
            <Button asChild className="h-12 px-7 text-body font-medium"><Link href={`/reserve?treatment=${treatment.id}`}>날짜와 시간 선택</Link></Button>
            {doctors.length ? <p className="text-label text-muted-foreground">{doctors.map(({ name }) => name).join(' · ')}</p> : null}
          </div>
        </div>
      </div>
    </section>
  )
}
