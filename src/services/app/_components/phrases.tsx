'use client'

import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { useNote } from '@/services/app/state/note'

/** 평소에 쓰는 말들. 상자 없이 글로 흐르게 두고, 누르면 밀색으로 밑을 긋는다. 병명이나 점수로 바꾸지 않는다. */
export function Phrases({ phrases, label, className }: { phrases: string[]; label: string; className?: string }) {
  const note = useNote((state) => ({ picked: state.picked, actions: state.actions }))
  return (
    <ul aria-label={label} className={cn('-mx-[0.12em] flex flex-wrap font-light tracking-[-0.04em]', className)}>
      {phrases.map((phrase) => {
        const on = note.picked.includes(phrase)
        return (
          <li key={phrase}>
            <Button
              type="button"
              variant="plain"
              size="none"
              aria-pressed={on}
              onClick={() => note.actions.toggle(phrase)}
              className={cn('marked px-[0.12em] py-[0.18em] text-left whitespace-normal hover:text-foreground', on ? 'text-foreground' : 'text-muted-foreground')}
            >
              {phrase}
            </Button>
          </li>
        )
      })}
    </ul>
  )
}
