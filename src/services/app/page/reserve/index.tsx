'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { joinNote, phoneSchema, readAnswers, type ClinicView } from '@/lib/clinic'
import { cn } from '@/lib/utils'
import { container, useVisits } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'
import { useClinic } from '@/services/app/state/clinic'
import { useNote } from '@/services/app/state/note'
import { ConfirmStep } from './confirm-step'
import { NextBar } from './next-bar'
import { NoteStep } from './note-step'
import { emptyPerson, PersonStep, type Person, type PersonErrors } from './person-step'
import { Steps } from './steps'
import { Summary } from './summary'
import { TimeStep } from './time-step'
import { TreatmentStep } from './treatment-step'
import { STEPS, useDraft } from './use-draft'

export default function Reserve() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  return clinic.view.data ? <ReserveSteps view={clinic.view.data as ClinicView} /> : null
}

/** 진료 → 의사와 시각 → 적어 두기 → 예약자 → 확인. 고른 것은 주소에, 예약자 정보와 적어 둔 글은 이 창에만 둔다. */
function ReserveSteps({ view }: { view: ClinicView }) {
  const booking = useBooking((state) => ({ busy: state.busy, actions: state.actions }))
  const note = useNote((state) => ({ picked: state.picked, text: state.text, actions: state.actions }))
  const router = useRouter()
  const { calendar, failed } = useVisits()
  const draft = useDraft(view, calendar)
  const [person, setPerson] = useState<Person>(emptyPerson)
  const [errors, setErrors] = useState<PersonErrors>({})
  const [noteAgreed, setNoteAgreed] = useState(false)
  const [noteError, setNoteError] = useState<string>()
  const { treatment, day, time, step, go } = draft
  const memo = joinNote(note.picked, note.text)

  function checkPerson(): boolean {
    const phone = phoneSchema.safeParse(person.phone)
    const read = readAnswers(view.questions, person.answers)
    const found: PersonErrors = {
      name: person.name.trim() ? undefined : '이름을 적어 주세요.',
      phone: phone.success ? undefined : '전화번호를 확인해 주세요.',
      answers: 'error' in read ? read.error : undefined,
      agreed: person.agreed ? undefined : '예약 신청에는 개인정보 수집·이용 동의가 필요합니다.',
    }
    setErrors(found)
    const first = (['name', 'phone', 'answers', 'agreed'] as const).find((key) => found[key])
    if (first) document.getElementById(`person-${first}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    return !first
  }

  /** 적은 것이 있으면 동의를 받아야 다음으로 간다. */
  function checkNote(): boolean {
    const good = !memo || noteAgreed
    setNoteError(good ? undefined : '메모 열람에 동의하거나 메모를 지우고 건너뛰어 주세요.')
    if (!good) document.getElementById('note-agreed')?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    return good
  }

  function skipNote() {
    note.actions.clear()
    setNoteAgreed(false)
    setNoteError(undefined)
    go({ step: 'person' }, 'push')
  }

  async function next() {
    if (step === 'note' && !checkNote()) return
    if (step === 'person' && !checkPerson()) return
    if (step !== 'confirm') return go({ step: STEPS[STEPS.indexOf(step) + 1] }, 'push')
    if (!treatment || !day || !time) return
    // 새로 고치면 적은 것만 비므로 그 단계로 돌려보낸다.
    if (memo && !noteAgreed) return go({ step: 'note' }, 'push')
    if (!person.agreed || !checkPerson()) return go({ step: 'person' }, 'push')
    const sent = await booking.actions.request({
      ...person, doctorId: time.doctor.id, treatmentId: treatment.id, day, start: time.start, minutes: treatment.minutes, agreed: true, memo, sensitiveAgreed: noteAgreed,
    })
    if (!sent) return
    note.actions.clear()
    router.push('/booking')
  }

  const bar = { step, ready: step === 'treatment' ? treatment !== null : step === 'time' ? time !== null : true, busy: booking.busy, draft, onNext: next }
  return (
    <div className={cn(container, 'pt-3 pb-36 md:pt-8 lg:pb-28')}>
      <Steps draft={draft} />
      <div className={cn('mt-6 grid gap-10 md:mt-9 lg:gap-16', treatment && 'lg:grid-cols-[1fr_18rem]')}>
        <div className="min-w-0">
          {failed ? <p role="alert" className="mb-5 text-body text-destructive">{failed}</p> : null}
          {step === 'treatment' ? <TreatmentStep clinic={view.clinic} draft={draft} /> : null}
          {step === 'time' ? <TimeStep draft={draft} /> : null}
          {step === 'note' ? (
            <NoteStep
              words={view.clinic.words}
              noted={memo !== ''}
              agreed={noteAgreed}
              error={noteError}
              onAgree={(on) => {
                setNoteError(undefined)
                setNoteAgreed(on)
              }}
              onSkip={skipNote}
            />
          ) : null}
          {step === 'person' ? (
            <PersonStep
              person={person}
              questions={view.questions}
              errors={errors}
              onChange={(change) => {
                setErrors({})
                setPerson((now) => ({ ...now, ...change }))
              }}
            />
          ) : null}
          {step === 'confirm' && treatment && day && time ? (
            <ConfirmStep visit={{ treatment, doctor: time.doctor, day, start: time.start }} person={person} memo={memo} questions={view.questions} />
          ) : null}
        </div>
        <Summary {...bar} />
      </div>
      <NextBar {...bar} />
    </div>
  )
}
