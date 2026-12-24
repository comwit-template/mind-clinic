'use client'

import { useRouter } from 'next/navigation'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { useNote } from '@/services/app/state/note'

/** 첫 화면의 적는 줄. 적은 것은 주소에 싣지 않고 이 창에만 둔 채 예약으로 넘어간다. 비워 두어도 된다. */
export function NoteLine({ label }: { label: string }) {
  const note = useNote((state) => ({ text: state.text, actions: state.actions }))
  const router = useRouter()
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        router.push('/reserve')
      }}
      className="flex flex-col gap-3 md:flex-row md:items-end md:gap-10"
    >
      <Input
        bare
        aria-label={`${label} 적어 두기`}
        placeholder={label}
        value={note.text}
        maxLength={200}
        autoComplete="off"
        onChange={(event) => note.actions.write(event.target.value)}
        className="h-14 min-w-0 flex-1 rounded-none border-b border-foreground/70 text-[1.375rem] font-light tracking-[-0.04em] placeholder:text-foreground/80 focus:border-foreground md:h-18 md:text-[clamp(1.75rem,2.6vw,2.625rem)]"
      />
      <Button type="submit" className="h-13 px-7 text-body font-medium md:h-14 md:w-52 md:justify-between">
        {note.text.trim() ? '담아서 예약하기' : '적지 않고 예약하기'} <ArrowRightIcon />
      </Button>
    </form>
  )
}
