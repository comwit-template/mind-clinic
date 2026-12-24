import { model } from '@comwit/state'
import type { NoteState } from './types'

/** 예약하기 전에 적어 둔 글. 민감정보라 이 창에만 두고 주소, 브라우저 저장소, 기록에 남기지 않는다. */
export const note = model<NoteState>({ picked: [], text: '' })
