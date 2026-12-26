import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { clock } from '../../../src/lib/booking'
import { nextVisits, type Doctor } from '../../../src/lib/clinic'
import { sampleCalendar, sampleData } from '../../../src/lib/sample-clinic'
import Reserve from '../../../src/services/app/page/reserve'

const [first] = sampleData.clinic.treatments
const doctors: Doctor[] = sampleData.doctors.map((doctor) => ({ ...doctor, id: doctor.slug }))
/** 첫 화면에서 누른 것과 같은 가장 가까운 날 */
const [near] = nextVisits(sampleData.clinic, doctors, sampleCalendar(), first)
const chosen = { treatment: first.id, day: near.day, at: clock(near.time.start) }

const meta = {
  id: 'app-reserve',
  title: '사용자/예약',
  component: Reserve,
  parameters: { nextjs: { navigation: { pathname: '/reserve' } } },
} satisfies Meta<typeof Reserve>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '진료 고르기' }
export const Time: Story = {
  name: '날짜와 시간 선택',
  parameters: { nextjs: { navigation: { pathname: '/reserve', query: { treatment: first.id } } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [day] = await canvas.findAllByRole('button', { name: /월 .*일.*가능/ })
    await expect(day).toBeEnabled()
  },
}
export const Picking: Story = {
  name: '진료 누르기',
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('button', { name: new RegExp(first.name) }))
  },
}
export const Note: Story = {
  name: '적어 두기',
  parameters: { nextjs: { navigation: { pathname: '/reserve', query: { ...chosen, step: 'note' } } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: sampleData.clinic.words.phrases[0] }))
    await userEvent.click(canvas.getAllByRole('button', { name: '다음' })[0])
    await expect(await canvas.findByText('메모 열람에 동의하거나 메모를 지우고 건너뛰어 주세요.')).toBeVisible()
  },
}
export const Skipped: Story = {
  name: '적지 않고 건너뛰기',
  parameters: { nextjs: { navigation: { pathname: '/reserve', query: { ...chosen, step: 'note' } } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: /건너뛰기/ }))
    await expect(await canvas.findByRole('heading', { name: '예약자 정보' })).toBeVisible()
  },
}
