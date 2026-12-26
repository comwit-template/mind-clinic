'use client'

import { formatPhone } from '@/lib/booking'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Chip } from '@/lib/components/ui/chip'
import { Input } from '@/lib/components/ui/input'
import { Label } from '@/lib/components/ui/label'
import { TextField } from '@/lib/components/ui/text-field'
import type { Question } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { pageTitle } from '@/services/app/_components'

export type Person = { name: string; phone: string; answers: Record<string, string>; agreed: boolean }
export type PersonErrors = { name?: string; phone?: string; answers?: string; agreed?: string }
export const emptyPerson: Person = { name: '', phone: '', answers: {}, agreed: false }

export function PersonStep({ person, questions, errors, onChange }: { person: Person; questions: Question[]; errors: PersonErrors; onChange(change: Partial<Person>): void }) {
  const answer = (id: string, value: string) => onChange({ answers: { ...person.answers, [id]: value } })
  return (
    <>
      <h1 className={pageTitle}>예약자 정보</h1>
      {sampleSite ? <p className="mt-3 max-w-xl text-body text-pretty text-soft-foreground">체험용 이름과 전화번호를 입력해 주세요. 신청 정보는 이 브라우저에만 저장하며 병원에 보내지 않습니다.</p> : null}
      <div className="mt-8 max-w-xl space-y-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <div id="person-name">
            <TextField label="이름" required error={errors.name}>
              <Input value={person.name} maxLength={20} autoComplete={sampleSite ? 'off' : 'name'} onChange={(event) => onChange({ name: event.target.value })} className="h-13 bg-card text-body" />
            </TextField>
          </div>
          <div id="person-phone">
            <TextField label="전화번호" required error={errors.phone}>
              <Input type="tel" inputMode="tel" autoComplete={sampleSite ? 'off' : 'tel'} placeholder="010-0000-0000" value={person.phone} onChange={(event) => onChange({ phone: formatPhone(event.target.value) })} className="h-13 bg-card text-body tabular-nums" />
            </TextField>
          </div>
        </div>
        <div id="person-answers" className="space-y-7">
          {questions.map((question) =>
            question.kind === 'choice' ? (
              <div key={question.id} role="radiogroup" aria-label={question.label}>
                <p className="text-label font-semibold">{question.label}{question.required ? <span aria-hidden="true" className="text-destructive"> *</span> : null}</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {question.options.map((option) => {
                    const on = person.answers[question.id] === option
                    return (
                      <Chip key={option} variant={on ? 'solid' : 'outline'} role="radio" aria-checked={on} onClick={() => answer(question.id, on && !question.required ? '' : option)} className="h-12 bg-card px-4 text-body data-[on=true]:bg-foreground" data-on={on}>
                        {option}
                      </Chip>
                    )
                  })}
                </div>
              </div>
            ) : (
              <TextField key={question.id} label={question.label} required={question.required}>
                <Input value={person.answers[question.id] ?? ''} maxLength={200} onChange={(event) => answer(question.id, event.target.value)} className="h-13 bg-card text-body" />
              </TextField>
            ),
          )}
          {errors.answers ? <p role="alert" className="text-label text-destructive">{errors.answers}</p> : null}
        </div>
        <div className="space-y-5 border-t border-border pt-6">
          <Agree id="agreed" on={person.agreed} error={errors.agreed} onChange={(agreed) => onChange({ agreed })} title="개인정보 수집·이용에 동의합니다" text={sampleSite ? '체험 내역 조회를 위해 이 브라우저에 최근 신청 10건을 보관합니다. 메모는 저장하지 않습니다.' : '예약 확인과 안내에 이름, 전화번호, 진료 항목과 예약 시간을 사용합니다. 진료를 마친 뒤 1년이 지나면 삭제합니다. 동의하지 않으면 예약을 신청할 수 없습니다.'} />
        </div>
      </div>
    </>
  )
}

function Agree({ id, on, title, text, error, onChange }: { id: string; on: boolean; title: string; text: string; error?: string; onChange(on: boolean): void }) {
  return (
    <div id={`person-${id}`}>
      <Label className="flex min-h-11 items-center gap-3 text-body font-medium">
        <Checkbox checked={on} onCheckedChange={(next) => onChange(next === true)} className="size-5" />
        {title}
      </Label>
      <p className="pl-8 text-label text-pretty text-muted-foreground">{text}</p>
      {error ? <p role="alert" className="mt-1.5 pl-8 text-label text-destructive">{error}</p> : null}
    </div>
  )
}
