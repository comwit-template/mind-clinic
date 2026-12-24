export type NoteState = {
  /** 고른 평소 말 */
  picked: string[]
  /** 직접 적은 글 */
  text: string
}

export type NoteActions = {
  toggle(phrase: string): void
  write(text: string): void
  clear(): void
}
