'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo, Picture, sectionTitle } from '@/services/app/_components'
import { useClinic } from '@/services/app/state/clinic'

type Scene = Clinic['firstDay']['scenes'][number]

/** 사진의 폭과 자리. 넓고 좁은 것을 번갈아 두어 걸어 들어가는 느낌을 준다. */
const PLACE = ['lg:col-span-8 lg:col-start-5', 'lg:col-span-6 lg:col-start-5', 'lg:col-span-8 lg:col-start-5', 'lg:col-span-6 lg:col-start-7']

export default function FirstDay() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { firstDay, guides, treatments } = clinic.view.data.clinic
  return (
    <div className="pt-8 pb-24 md:pt-16 md:pb-40">
      <div className={container}>
        <h1 className={pageTitle}>{firstDay.title}</h1>
        {firstDay.text ? <p className="mt-4 max-w-md text-body text-pretty text-soft-foreground md:text-title-md md:font-normal">{firstDay.text}</p> : null}
      </div>
      <ol className={cn(container, 'mt-10 space-y-16 md:mt-20 md:space-y-28')}>
        {firstDay.scenes.map((scene, index) => <Moment key={scene.name} scene={scene} eager={index === 0} className={PLACE[index % PLACE.length]} />)}
      </ol>
      {guides.length ? (
        <section className={cn(container, 'mt-24 grid gap-8 md:mt-44 lg:grid-cols-[4fr_8fr] lg:gap-6')}>
          <h2 className={sectionTitle}>오기 전에<br />궁금한 것</h2>
          <dl className="border-t border-border">
            {guides.map(({ title, text }) => (
              <div key={title} className="grid gap-x-8 gap-y-2 border-b border-border py-6 md:grid-cols-[2fr_3fr] md:py-8">
                <dt className="text-title-md font-medium">{title}</dt>
                <dd className="text-body text-pretty text-soft-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      <div className={cn(container, 'mt-14 md:mt-20')}>
        <Button asChild className="h-13 px-7 text-body font-medium"><Link href={`/reserve?treatment=${treatments[0].id}`}>{treatments[0].name} 예약하기</Link></Button>
      </div>
    </div>
  )
}

/** 왼쪽에 시각, 오른쪽에 그 자리의 사진 */
function Moment({ scene: { name, when, text, image, mobileImage }, eager, className }: { scene: Scene; eager: boolean; className: string }) {
  const bleed = '-mx-5 w-[calc(100%+2.5rem)] max-w-none sm:mx-0 sm:w-full'
  return (
    <li className="grid gap-x-6 gap-y-5 lg:grid-cols-12">
      <div className="max-lg:order-last lg:col-span-4 lg:row-start-1 lg:pr-10">
        <p className="text-label text-muted-foreground tabular-nums lg:text-title-md lg:font-normal lg:text-foreground">{when}</p>
        <h2 className="mt-1 text-[1.5rem] leading-snug font-light tracking-[-0.04em] md:text-[2rem] lg:mt-3">{name}</h2>
        <p className="mt-2 max-w-sm text-body text-pretty text-soft-foreground">{text}</p>
      </div>
      <div className={cn('lg:row-start-1', className)}>
        {mobileImage ? (
          <Picture image={image} mobileImage={mobileImage} alt={name} eager={eager} className={cn(bleed, 'aspect-[4/5] md:aspect-[3/2]')} />
        ) : (
          <Photo image={image} alt={name} eager={eager} sizes="(min-width: 1024px) 64vw, 100vw" className={cn(bleed, 'aspect-[3/2]')} />
        )}
      </div>
    </li>
  )
}
