import { useEffect, useId, useRef } from 'react'

const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

// Native <dialog>: showModal() orqa fonni bloklaydi; Tab esa oyna ichida aylanadi.
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()
    dialog.querySelector('[data-close]').focus()
    dialog.scrollTop = 0

    return () => {
      document.documentElement.style.overflow = overflow
      if (dialog.open) dialog.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  function trap(e) {
    if (e.key !== 'Tab') return
    const items = [...ref.current.querySelectorAll(focusable)].filter((el) => el.getClientRects().length)
    const first = items[0]
    const last = items.at(-1)
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onKeyDown={trap}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // close hodisasi kechikib kelishi mumkin — faqat rostdan yopilgan bo‘lsa ishlaymiz
      onClose={(e) => !e.currentTarget.open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[92dvh] w-[min(46rem,calc(100%-1.5rem))] max-w-none overflow-y-auto overscroll-contain rounded-[2rem] bg-blush p-0 text-wine backdrop:bg-wine/80"
    >
      <div className="sticky top-0 flex items-center justify-between gap-3 bg-rose px-5 py-3 sm:px-7">
        <h2 id={titleId} className="text-xl font-semibold sm:text-2xl">{title}</h2>
        <button type="button" data-close onClick={onClose} aria-label="Oynani yopish" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-wine text-xl text-blush hover:bg-berry">
          ✕
        </button>
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </dialog>
  )
}
