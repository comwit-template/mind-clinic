import { cn } from '@/lib/utils'

/** 예약을 기다릴 수 없는 분을 위한 번호. 예약 화면과 하단에 늘 둔다. */
export function HelpLines({ className }: { className?: string }) {
  const call = 'font-medium tabular-nums underline underline-offset-4'
  return (
    <p className={cn('text-label text-pretty', className)}>
      지금 많이 힘들면 예약을 기다리지 말고 자살예방 상담전화 <a href="tel:109" className={call}>109</a>, 위급하면 <a href="tel:119" className={call}>119</a>로 전화해 주세요. 밤에도 받아요.
    </p>
  )
}
