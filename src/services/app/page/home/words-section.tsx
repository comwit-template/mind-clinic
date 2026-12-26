'use client'

import { sampleSite } from '@/lib/site-mode'
import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, Phrases } from '@/services/app/_components'
import { NoteLine } from './note-line'

/** 평소 말을 고르는 자리. 고른 말은 예약의 적어 두기 단계에 그대로 있다. */
export function WordsSection({ words }: { words: Clinic['words'] }) {
  return (
    <section className={cn(container, 'pt-16 md:pt-28')}>
      <h2 className="text-title-md font-medium">방문 전 메모 (선택)</h2>
      <p className="mt-2 text-body text-soft-foreground">{words.title}</p>
      <Phrases phrases={words.phrases} label="평소 말 고르기" className="mt-5 gap-x-[0.55em] gap-y-1 text-[1.5rem] leading-[1.35] md:mt-9 md:text-[clamp(2.125rem,3.55vw,3.625rem)] md:leading-[1.3]" />
      <p className="mt-7 text-label text-pretty text-muted-foreground">
        {sampleSite ? '예약 체험에서는 메모를 저장하거나 병원에 보내지 않습니다. 실제 건강 정보는 적지 마세요.' : '동의하신 메모는 의료진만 확인합니다. 진료를 마치거나 예약을 취소하면 삭제합니다.'}
      </p>
      <NoteLine label={words.line} />
    </section>
  )
}
