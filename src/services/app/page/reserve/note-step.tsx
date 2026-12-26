'use client'

import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Label } from '@/lib/components/ui/label'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import type { Clinic } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { HelpLines, pageTitle, Phrases } from '@/services/app/_components'
import { useNote } from '@/services/app/state/note'

/** 직접 적는 글의 한도. 고른 말과 더해도 예약에 담는 한도를 넘지 않는다. */
export const TEXT_MAX = 300

/** 미리 적어 두기. 비워 두어도 다음으로 간다. 적은 것이 있을 때만 민감정보 동의를 묻는다. */
export function NoteStep({ words, noted, agreed, error, onAgree, onSkip }: { words: Clinic['words']; noted: boolean; agreed: boolean; error?: string; onAgree(on: boolean): void; onSkip(): void }) {
  const note = useNote((state) => ({ text: state.text, actions: state.actions }))
  return (
    <>
      <h1 className={pageTitle}>{words.line}</h1>
      <p className="mt-3 max-w-md text-body text-pretty text-soft-foreground">메모는 선택 사항입니다. {sampleSite ? '체험 중에는 실제 건강 정보를 입력하지 마세요.' : '원하시면 아래 문구를 고르거나 직접 적어 주세요.'}</p>
      <Phrases phrases={words.phrases} label="평소 말 고르기" className="mt-8 gap-x-[0.6em] gap-y-0.5 text-[1.3125rem] leading-[1.35] md:mt-10 md:text-[1.875rem]" />
      <div className="mt-9 max-w-2xl">
        <TextField label="직접 적기">
          <Textarea value={note.text} maxLength={TEXT_MAX} placeholder="언제부터 그랬는지, 요즘 하루가 어떤지" onChange={(event) => note.actions.write(event.target.value)} className="min-h-32 bg-card text-body" />
        </TextField>
        {noted ? (
          <div id="note-agreed" className="mt-6">
            <Label className="flex min-h-11 items-center gap-3 text-body font-medium">
              <Checkbox checked={agreed} onCheckedChange={(on) => onAgree(on === true)} className="size-5" />
              의료진이 메모를 읽는 데 동의합니다
            </Label>
            <p className="pl-8 text-label text-pretty text-muted-foreground">메모는 건강에 관한 민감정보입니다. 진료 준비에만 쓰고 진료 완료 또는 예약 취소 시 삭제합니다. 동의하지 않으면 메모 없이 예약할 수 있습니다.</p>
            {error ? <p role="alert" className="mt-1.5 pl-8 text-label text-destructive">{error}</p> : null}
            {sampleSite ? <p className="mt-3 pl-8 text-label text-muted-foreground">체험에서는 메모를 저장하거나 병원에 보내지 않습니다.</p> : null}
          </div>
        ) : null}
        <Button type="button" variant="link" className="mt-5 h-11 px-0 text-body font-medium underline decoration-1 underline-offset-[7px]" onClick={onSkip}>
          {noted ? '메모 지우고 건너뛰기' : '건너뛰기'}
        </Button>
        <HelpLines className="mt-10 border-t border-border pt-5 text-soft-foreground" />
      </div>
    </>
  )
}
