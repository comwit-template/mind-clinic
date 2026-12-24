import { Fragment, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/** 뒤로 갈수록 글자 사이가 이만큼씩 벌어진다. */
const GUST = 1.32

/**
 * 바람에 실려 간 것처럼 뒤로 갈수록 벌어지는 이름. 부모의 폭을 꽉 채우고, 글자 수에 맞춰 크기를 정한다.
 * 읽는 이름은 따로 있으므로 화면 낭독기에는 숨긴다.
 */
export function WindName({ name, className }: { name: string; className?: string }) {
  const letters = [...name]
  return (
    <p
      aria-hidden="true"
      style={{ '--letters': Math.max(letters.length, 5) } as CSSProperties}
      className={cn('@container flex w-full font-serif leading-none font-extralight whitespace-pre select-none', className)}
    >
      {letters.map((letter, index) => (
        <Fragment key={index}>
          <span style={{ '--order': index } as CSSProperties} className="drift block text-[calc(118cqw/var(--letters))] md:text-[calc(106cqw/var(--letters))]">{letter}</span>
          {index < letters.length - 1 ? <span style={{ flexGrow: GUST ** index }} /> : null}
        </Fragment>
      ))}
    </p>
  )
}
