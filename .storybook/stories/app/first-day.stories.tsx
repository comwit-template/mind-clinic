import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FirstDay from '../../../src/services/app/page/first-day'

const meta = {
  id: 'app-first-day',
  title: '사용자/처음 오는 날',
  component: FirstDay,
  parameters: { nextjs: { navigation: { pathname: '/first-day' } } },
} satisfies Meta<typeof FirstDay>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
