'use client'

import { clockLabel, dayLabel, type Day } from '@/lib/booking'
import type { Doctor, Question, Treatment } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { HelpLines, pageTitle } from '@/services/app/_components'
import type { Person } from './person-step'

export function ConfirmStep({ visit, person, memo, questions }: { visit: { treatment: Treatment; doctor: Doctor; day: Day; start: number }; person: Person; memo: string; questions: Question[] }) {
  const { treatment, doctor, day, start } = visit
  const rows = [
    ['진료', `${treatment.name} · 약 ${treatment.minutes}분`],
    ['담당', `${doctor.name} ${doctor.role}`],
    ['예약 일시', `${dayLabel(day)} ${clockLabel(start)}`],
    ['예약자', [person.name, person.phone].filter(Boolean).join(' · ')],
    ...questions.flatMap(({ id, label }) => (person.answers[id] ? [[label, person.answers[id]]] : [])),
    ['방문 전 메모', memo || '없음'],
  ]
  return (
    <>
      <h1 className={pageTitle}>신청 내용 확인</h1>
      {sampleSite ? <p className="mt-5 bg-primary-surface px-4 py-3 text-body text-primary-surface-foreground">예약 체험입니다. 실제 접수나 결제는 없습니다. 신청 내역은 이 브라우저에만 남고 메모는 저장하지 않습니다.</p> : null}
      <dl className="mt-7 border-t border-border">
        {rows.map(([name, value]) => (
          <div key={name} className="grid gap-0.5 border-b border-border py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-label text-muted-foreground">{name}</dt>
            <dd className="text-body whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
      {sampleSite ? null : (
        <p className="mt-7 text-body text-pretty text-soft-foreground">병원에서 신청 내용을 확인한 뒤 전화나 문자로 예약 확정을 안내합니다. 안내 연락에는 메모를 포함하지 않습니다. 비용은 진료 당일 병원에서 결제합니다.</p>
      )}
      <h2 className="mt-7 text-title-md font-medium">주의 사항</h2>
      <p className="mt-2 text-body text-pretty text-soft-foreground">{treatment.caution}</p>
      <HelpLines className="mt-8 text-soft-foreground" />
    </>
  )
}
