'use client'

import { useClinic } from '@/services/app/state/clinic'
import { DoctorList } from './doctor-list'
import { FirstDayPreview } from './first-day-preview'
import { Hero } from './hero'
import { NextVisits } from './next-visits'
import { WordsSection } from './words-section'

export default function Home() {
  const clinic = useClinic((state) => ({ view: state.view.suspend() }))
  if (!clinic.view.data) return null
  const { clinic: info, doctors } = clinic.view.data
  return (
    <>
      <Hero clinic={info} />
      <WordsSection words={info.words} />
      <FirstDayPreview firstDay={info.firstDay} />
      <DoctorList doctors={doctors} />
      <NextVisits clinic={info} doctors={doctors} />
    </>
  )
}
