import { action } from '@comwit/state'
import { note } from '../model'
import type { NoteActions } from '../types'

export const writeActions = action<NoteActions>(({ state }) => {
  class WriteActions {
    private model = state(note)

    toggle(phrase: string) {
      const { picked } = this.model
      this.model.picked = picked.includes(phrase) ? picked.filter((item) => item !== phrase) : [...picked, phrase]
    }
    write(text: string) {
      this.model.text = text
    }
    clear() {
      this.model.picked = []
      this.model.text = ''
    }
  }
  return new WriteActions()
})
