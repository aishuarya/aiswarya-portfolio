import type { MouseEvent } from 'react'

/** Click handler for a parent of .code blocks: copies the text that follows the pressed button. */
export async function copyCode(event: MouseEvent) {
  const button = (event.target as Element).closest<HTMLButtonElement>('.code > button')
  if (!button) return
  try {
    await navigator.clipboard.writeText(button.nextElementSibling!.textContent!.trimEnd())
    button.textContent = 'Copied'
  } catch {
    button.textContent = 'Select the text to copy'
  }
  setTimeout(() => { button.textContent = 'Copy' }, 2000)
}
