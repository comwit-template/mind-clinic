'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Doctor } from '@/lib/clinic'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle } from '@/services/app/_components'

/** 이름을 줄로 크게 두고, 가리키는 사람의 사진이 옆에 나온다. 휴대폰에서는 줄마다 작은 사진을 붙인다. */
export function DoctorList({ doctors }: { doctors: Doctor[] }) {
  const [shown, setShown] = useState(doctors[0]?.id)
  const allPhotos = doctors.every(({ photo }) => photo)
  if (!doctors.length) return null
  return (
    <section className={cn(container, 'grid gap-x-16 pt-24 md:pt-44', allPhotos && 'lg:grid-cols-[7fr_5fr]')}>
      <div className="flex flex-col">
        <h2 className={sectionTitle}>의료진과 진료 일정</h2>
        <ul className="mt-7 border-t border-border md:mt-12">
          {doctors.map(({ id, slug, name, role, line, photo }) => (
            <li key={id} className="border-b border-border">
              <Link
                href={`/doctors#${slug}`}
                onPointerEnter={() => setShown(id)}
                onFocus={() => setShown(id)}
                className={cn('group flex items-center gap-5 py-4 md:gap-10 md:py-7', focusRing)}
              >
                {photo ? <Photo image={photo} alt="" sizes="96px" className={cn('aspect-[4/5] w-20 shrink-0 md:w-24', allPhotos && 'lg:hidden')} /> : null}
                <span className="grid gap-x-8 gap-y-1 lg:flex-1 lg:grid-cols-[12rem_1fr] lg:items-baseline">
                  <span className={cn('text-[1.5rem] leading-tight font-light tracking-[-0.04em] transition-colors md:text-[2.375rem]', allPhotos && id !== shown && 'lg:text-subtle-foreground')}>{name}</span>
                  <span className="text-body text-pretty"><span className="block text-label text-muted-foreground">{role}</span>{line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {allPhotos ? <div aria-hidden="true" className="relative aspect-[4/5] max-lg:hidden">
        {doctors.map(({ id, photo }) => (
          photo ? <Photo key={id} image={photo} alt="" sizes="38vw" className={cn('absolute inset-0 size-full transition-opacity duration-500', id === shown ? 'opacity-100' : 'opacity-0')} /> : null
        ))}
      </div> : null}
    </section>
  )
}
