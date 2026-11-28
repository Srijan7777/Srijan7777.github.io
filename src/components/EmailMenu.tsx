import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { FiCheck, FiCopy, FiExternalLink, FiMail } from 'react-icons/fi'
import { profile } from '../data/profile'
import { copyText, gmailComposeUrl, mailtoUrl } from '../lib/email'

export type MenuPlacement = 'left' | 'top'

type Props = {
  /** Classes for the trigger button (it should look like the surrounding buttons/icons). */
  className: string
  children: ReactNode
  label?: string
  placement?: MenuPlacement
}

/**
 * Email trigger that doesn't depend on the visitor having a desktop mail app: offers copy,
 * Gmail compose, and the classic mailto link.
 */
export function EmailMenu({ className, children, label = 'Email', placement = 'top' }: Props) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const email = profile.email

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const onCopy = async () => {
    if (await copyText(email)) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  const pos =
    placement === 'left'
      ? 'right-full top-1/2 mr-3 -translate-y-1/2'
      : 'bottom-full left-1/2 mb-3 -translate-x-1/2'
  const item =
    'flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm text-neutral-200 transition hover:bg-amber/10 hover:text-amber focus-visible:bg-amber/10 focus-visible:outline-none'

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className={className}
      >
        {children}
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          className={`absolute z-50 w-60 rounded-xl border border-line bg-[#161616] p-1.5 text-left shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] ${pos}`}
        >
          <p className="truncate px-3 pb-1.5 pt-1 text-xs text-neutral-500">{email}</p>
          <button role="menuitem" type="button" onClick={onCopy} className={item}>
            {copied ? <FiCheck className="text-gold" aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            {copied ? 'Copied!' : 'Copy address'}
          </button>
          <a role="menuitem" href={gmailComposeUrl(email)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={item}>
            <FiExternalLink aria-hidden="true" /> Open in Gmail
          </a>
          <a role="menuitem" href={mailtoUrl(email)} onClick={() => setOpen(false)} className={item}>
            <FiMail aria-hidden="true" /> Open mail app
          </a>
        </div>
      )}
    </div>
  )
}
