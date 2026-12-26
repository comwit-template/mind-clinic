'use client'

import Link from 'next/link'
import { clock, dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import type { Booking, Clinic, Doctor } from '@/lib/clinic'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, pageTitle, DoctorPhoto } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'

const HEADS: Record<Booking['status'], { title: string; text: string }> = {
  requested: { title: '예약 신청 접수', text: '아직 확정 전입니다. 병원에서 신청 내용을 확인한 뒤 전화나 문자로 예약 확정을 안내합니다.' },
  confirmed: { title: '예약 확정', text: '예약 시간에 맞춰 방문해 주세요. 일찍 도착하면 대기실을 이용할 수 있습니다.' },
  cancelled: { title: '예약 취소 완료', text: '다시 방문하려면 새 일정을 선택해 주세요.' },
  done: { title: '진료 완료', text: '방문 전 메모를 삭제했습니다.' },
}

export function BookingCard({ booking: item, clinic, doctor }: { booking: Booking; clinic: Clinic; doctor?: Doctor }) {
  const booking = useBooking((state) => ({ busy: state.busy, actions: state.actions }))
  const head = sampleSite
    ? { title: item.status === 'cancelled' ? '체험 신청 취소 완료' : '예약 신청 체험 완료', text: '병원에 접수되지 않았습니다. 실제 예약이나 결제는 없습니다.' }
    : HEADS[item.status]
  const live = item.status === 'requested' || item.status === 'confirmed'
  const rows = [
    ['예약번호', item.code],
    ['진료', `${item.treatment} · 약 ${item.minutes}분`],
    ['담당', item.doctorName],
    ['예약자', `${item.name} · ${item.phone}`],
    ...item.answers.map(({ label, value }) => [label, value]),
    ...(!sampleSite && item.noted && live ? [['방문 전 메모', '의료진만 확인할 수 있습니다']] : []),
    ['오시는 곳', clinic.location.address],
  ]
  return (
    <div className={cn(container, 'grid gap-10 pt-8 pb-24 md:pt-16 md:pb-36 lg:grid-cols-[1fr_24rem] lg:gap-20')}>
      <div>
        <h1 className={pageTitle}>{head.title}</h1>
        <p className="mt-2 text-body text-soft-foreground">{head.text}</p>
        <p className={cn('mt-8 flex flex-wrap items-baseline gap-x-4 text-title-lg font-normal', item.status === 'cancelled' && 'text-muted-foreground line-through decoration-1')}><span className="numeral text-[4rem] leading-none md:text-[5.5rem]">{clock(item.start)}</span>{dayLabel(item.day)}</p>
        {sampleSite ? <p className="mt-6 bg-primary-surface px-4 py-3 text-label text-primary-surface-foreground">이 브라우저에서 예약번호와 전화번호로 체험 내역을 조회할 수 있습니다. 메모는 저장하지 않습니다.</p> : null}
        <dl className="mt-7 border-t border-border">
          {rows.map(([name, value]) => (
            <div key={name} className="grid gap-0.5 border-b border-border py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-label text-muted-foreground">{name}</dt>
              <dd className={cn('text-body whitespace-pre-line', name === '예약번호' && 'font-medium tracking-wider')}>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="h-12 px-5" onClick={() => booking.actions.show(null)}>다른 예약 찾기</Button>
          {item.status === 'requested' ? (
            <Button type="button" variant="ghost" className="h-12 px-5 text-destructive" disabled={booking.busy} onClick={() => booking.actions.cancel(item).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}>{sampleSite ? '체험 신청 취소' : '신청 취소'}</Button>
          ) : null}
          {live ? null : <Button asChild className="h-12 px-5"><Link href="/reserve">다시 예약하기</Link></Button>}
        </div>
        {!sampleSite && item.status === 'confirmed' ? <p className="mt-4 text-label text-muted-foreground">예약 시간을 바꾸거나 취소하려면 <a href={`tel:${clinic.contact.phone}`} className="tabular-nums underline underline-offset-4">{clinic.contact.phone}</a>로 전화해 주세요.</p> : null}
      </div>
      <aside className="self-start">
        {doctor ? <DoctorPhoto image={doctor.photo} alt={`${doctor.name} ${doctor.role}`} sizes="(min-width: 1024px) 384px, 96px" className="aspect-[4/5] w-24 lg:w-full" /> : null}
        <h2 className="mt-7 text-title-md font-medium">오시기 전에</h2>
        <dl className="mt-3 border-t border-border">
          {clinic.guides.map(({ title, text }) => (
            <div key={title} className="border-b border-border py-4"><dt className="text-body font-medium">{title}</dt><dd className="mt-1 text-body-sm text-pretty text-soft-foreground">{text}</dd></div>
          ))}
        </dl>
      </aside>
    </div>
  )
}
