'use client'

import type { Clinic } from '@/lib/clinic'
import { container, Picture, WindName } from '@/services/app/_components'
import { cn } from '@/lib/utils'
import { NoteLine } from './note-line'

/**
 * 들판이 화면을 채우고, 빈 하늘에 이름과 한 문장, 맨 앞의 흐린 갈대 위에 적는 줄 하나만 둔다.
 * 휴대폰에서는 사진의 아래쪽 밀색이 그대로 이어져 적는 자리가 된다. 화면이 낮으면 사진을 줄여 적는 줄까지 보이게 한다.
 */
export function Hero({ clinic }: { clinic: Clinic }) {
  const { title, image, mobileImage } = clinic.hero
  return (
    <section className="bg-wheat md:relative md:h-[max(36rem,100svh)]">
      <div className="relative overflow-hidden max-md:h-[clamp(17rem,calc(100svh-19rem),133vw)] md:absolute md:inset-0">
        <Picture image={image} mobileImage={mobileImage} alt="" eager wide="(min-width: 768px) and (min-aspect-ratio: 1/1)" className="sway size-full object-[50%_35%] md:object-[50%_40%]" />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-b from-wheat/0 to-wheat md:h-1/4 md:to-wheat/85" />
      </div>
      <div className={cn(container, 'absolute inset-x-0 top-14 pt-3 md:top-0 md:pt-[clamp(5rem,17svh,11rem)]')}>
        <WindName name={clinic.name} />
        <h1 className="mt-4 ml-auto w-fit text-[1.375rem] leading-[1.42] font-light tracking-[-0.04em] whitespace-pre-line md:mt-[4.5svh] md:w-[34%] md:text-[clamp(1.75rem,2.5vw,2.625rem)]">
          <span className="sr-only">{clinic.koreanName}. </span>
          {title}
        </h1>
      </div>
      <div className={cn(container, 'relative pt-1 pb-7 md:absolute md:inset-x-0 md:bottom-0 md:pb-[clamp(1.75rem,5svh,3.25rem)]')}>
        <NoteLine label={clinic.words.line} />
      </div>
    </section>
  )
}
