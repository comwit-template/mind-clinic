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
      <p className="mt-3 max-w-md text-body text-pretty text-soft-foreground">고르거나 적어 두면 그 이야기부터 시작해요. 비워 두셔도 괜찮아요.</p>
      <Phrases phrases={words.phrases} label="평소 말 고르기" className="mt-8 gap-x-[0.6em] gap-y-0.5 text-[1.3125rem] leading-[1.35] md:mt-10 md:text-[1.875rem]" />
      <div className="mt-9 max-w-2xl">
        <TextField label="직접 적기">
          <Textarea value={note.text} maxLength={TEXT_MAX} placeholder="언제부터 그랬는지, 요즘 하루가 어떤지" onChange={(event) => note.actions.write(event.target.value)} className="min-h-32 bg-card text-body" />
        </TextField>
        {noted ? (
          <div id="note-agreed" className="mt-6">
            <Label className="flex min-h-11 items-center gap-3 text-body font-medium">
              <Checkbox checked={agreed} onCheckedChange={(on) => onAgree(on === true)} className="size-5" />
              적어 둔 글을 의료진이 읽는 데 동의해요
            </Label>
            <p className="pl-8 text-label text-pretty text-muted-foreground">건강에 관한 민감정보예요. 진료를 준비하는 데만 쓰고, 진료를 마치거나 예약을 취소하면 지워요. 동의하지 않으면 글을 비우고 예약할 수 있어요.</p>
            {error ? <p role="alert" className="mt-1.5 pl-8 text-label text-destructive">{error}</p> : null}
            {sampleSite ? <p className="mt-3 pl-8 text-label text-muted-foreground">지금은 견본이라 적은 글을 어디에도 저장하지 않아요.</p> : null}
          </div>
        ) : null}
        <Button type="button" variant="link" className="mt-5 h-11 px-0 text-body font-medium underline decoration-1 underline-offset-[7px]" onClick={onSkip}>
          {noted ? '비우고 건너뛰기' : '건너뛰기'}
        </Button>
        <HelpLines className="mt-10 border-t border-border pt-5 text-soft-foreground" />
      </div>
    </>
  )
}
