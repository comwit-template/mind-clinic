'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { Clinic } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, Phrases } from '@/services/app/_components'
import { useNote } from '@/services/app/state/note'

/** 평소 말을 고르는 자리. 고른 말은 예약의 적어 두기 단계에 그대로 있다. */
export function WordsSection({ words }: { words: Clinic['words'] }) {
  const note = useNote((state) => ({ picked: state.picked }))
  const count = note.picked.length
  return (
    <section className={cn(container, 'pt-20 md:pt-40')}>
      <h2 className="text-title-md font-medium">{words.title}</h2>
      <Phrases phrases={words.phrases} label="평소 말 고르기" className="mt-5 gap-x-[0.55em] gap-y-1 text-[1.5rem] leading-[1.35] md:mt-9 md:text-[clamp(2.125rem,3.55vw,3.625rem)] md:leading-[1.3]" />
      <div className="mt-8 flex flex-col gap-4 md:mt-14 md:flex-row md:items-center md:gap-8">
        <Button asChild variant={count ? 'default' : 'outline'} className="h-13 self-start px-7 text-body font-medium">
          <Link href="/reserve">{count ? `고른 말 ${count}개 담아서 예약하기` : '고르지 않고 예약하기'}</Link>
        </Button>
        <p className="text-label text-pretty text-muted-foreground">고른 말은 의료진만 읽어요. 진료를 마치면 지워요.</p>
      </div>
    </section>
  )
}
