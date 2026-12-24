'use client'

export * from './types'

import { create } from '@comwit/state'
import { writeActions } from './actions/write'
import { note } from './model'
import type { NoteActions, NoteState } from './types'

export const useNote = create<NoteState, NoteActions>(note, { actions: [writeActions] })
