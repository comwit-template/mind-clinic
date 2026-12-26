'use client'

import { Button } from '@/lib/components/ui/button'
import { joinNote, type Clinic } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { pageTitle, Photo } from '@/services/app/_components'
import { useNote } from '@/services/app/state/note'
import type { Draft } from './use-draft'

/** 진료를 누르면 바로 다음으로 간다. 앞에서 적어 둔 것이 있으면 함께 가고 있다고 알린다. */
export function TreatmentStep({ clinic, draft: { treatment: picked, go } }: { clinic: Clinic; draft: Draft }) {
  const note = useNote((state) => ({ picked: state.picked, text: state.text }))
  return (
    <div className="lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h1 className={pageTitle}>진료 선택</h1>
        <p className="mt-4 text-body text-pretty text-soft-foreground">처음 방문하시면 ‘{clinic.treatments[0].name}’을 선택해 주세요.</p>
        {sampleSite ? <p className="mt-3 text-label text-soft-foreground">예약 체험 중에는 병원에 신청이 전달되지 않습니다.</p> : null}
        {joinNote(note.picked, note.text) ? <p className="mt-3 text-label text-muted-foreground">시간 선택 후 메모를 확인하거나 지울 수 있습니다.</p> : null}
      </div>
      <ul className="mt-8 border-t border-border md:mt-10 lg:mt-2">
        {clinic.treatments.map((treatment) => (
          <li key={treatment.id} className="border-b border-border">
            <Button
              type="button"
              variant="plain"
              size="none"
              aria-pressed={picked?.id === treatment.id}
              onClick={() => go({ treatment: treatment.id, at: null, step: 'time' }, 'push')}
              className="flex w-full items-center gap-4 py-4 text-left whitespace-normal hover:bg-secondary md:gap-7"
            >
              <Photo image={treatment.image} alt="" sizes="96px" className="aspect-[4/5] w-16 shrink-0 md:w-20" />
              <span className="min-w-0 flex-1">
                <span className="block text-title-lg font-normal tracking-[-0.03em]">{treatment.name}</span>
                <span className="mt-1 block text-label font-normal text-pretty text-soft-foreground">{treatment.summary}</span>
              </span>
              <span className="shrink-0 text-label font-normal tabular-nums md:pr-5">{treatment.minutes}분</span>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}
