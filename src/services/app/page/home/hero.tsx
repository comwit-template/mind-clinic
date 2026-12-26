'use client'

import type { Clinic } from '@/lib/clinic'
import { container, Picture, WindName } from '@/services/app/_components'
import { cn } from '@/lib/utils'

export function Hero({ clinic }: { clinic: Clinic }) {
  const { title, image, mobileImage } = clinic.hero
  return (
    <section className="relative overflow-hidden bg-wheat max-md:h-[clamp(17rem,42svh,27rem)]">
      <div className="absolute inset-0">
        <Picture image={image} mobileImage={mobileImage} alt="" eager wide="(min-width: 768px) and (min-aspect-ratio: 3/2)" className="sway size-full object-[50%_35%]" />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-b from-wheat/0 to-wheat md:hidden" />
      </div>
      <div className={cn(container, 'relative pt-[4.2rem] md:pt-[clamp(7rem,17svh,11rem)]')}>
        <WindName name={clinic.name} />
        <h1 className="mt-3 ml-auto w-fit text-[1.375rem] leading-[1.42] font-light tracking-[-0.04em] whitespace-pre-line md:mt-[4svh] md:text-[clamp(1.625rem,2.5vw,2.625rem)]">
          <span className="sr-only">{clinic.koreanName}. </span>
          {title}
        </h1>
      </div>
    </section>
  )
}
