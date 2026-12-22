import { useEffect, useRef, useState } from 'react'

// Clipboard API bo‘lmasa yoki rad etilsa, eski usulga o‘tadi.
async function write(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.append(area)
    const opener = document.activeElement
    area.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    opener?.focus({ preventScroll: true })
    return ok
  }
}

// status: '' | 'ok' | 'fail'
export function useCopy() {
  const [status, setStatus] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy(text) {
    const ok = await write(text)
    clearTimeout(timer.current)
    setStatus(ok ? 'ok' : 'fail')
    timer.current = setTimeout(() => setStatus(''), ok ? 3000 : 8000)
  }
  return [status, copy]
}
