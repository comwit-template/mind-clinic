'use client'

import Link from 'next/link'
import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, Photo, Picture, sectionTitle, textLink } from '@/services/app/_components'

/** 기다리는 자리를 화면 끝까지 넓게 보여 주고, 다른 장면 둘을 작게 잇는다. 휴대폰용 사진이 있는 장면부터 쓴다. */
export function FirstDayPreview({ firstDay: { title, text, scenes } }: { firstDay: Clinic['firstDay'] }) {
  const [main, ...rest] = [...scenes.filter(({ mobileImage }) => mobileImage), ...scenes.filter(({ mobileImage }) => !mobileImage)].slice(0, 3)
  return (
    <section className="pt-24 md:pt-44">
      <Picture image={main.image} mobileImage={main.mobileImage ?? main.image} alt={main.name} className={cn('w-full md:aspect-[2/1]', main.mobileImage ? 'aspect-[4/5]' : 'aspect-[3/2]')} />
      <div className={cn(container, 'grid gap-10 pt-9 md:pt-16 lg:grid-cols-[5fr_7fr] lg:gap-16')}>
        <div className="flex flex-col items-start">
          <h2 className={sectionTitle}>{title}</h2>
          {text ? <p className="mt-4 max-w-sm text-body text-pretty text-soft-foreground">{text}</p> : null}
          <Link href="/first-day" className={cn(textLink, 'mt-3 lg:mt-auto')}>첫 방문 절차 보기</Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:gap-6">
          {rest.map(({ name, when, image }) => (
            <li key={name}>
              <Photo image={image} alt={name} sizes="(min-width: 1024px) 28vw, 50vw" className="aspect-[3/2] w-full" />
              <p className="mt-3 flex flex-wrap items-baseline gap-x-3 text-label"><span className="font-medium">{name}</span><span className="text-muted-foreground tabular-nums">{when}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
