import { FiDownload } from 'react-icons/fi'
import { profile } from '../data/profile'

export function ResumeButton({ variant = 'solid' }: { variant?: 'solid' | 'link' }) {
  const base = 'inline-flex items-center gap-2 font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber'
  const look =
    variant === 'solid'
      ? 'rounded-md bg-amber px-5 py-3 text-sm text-ink shadow-[0_0_30px_-8px_#fb923c] hover:bg-gold'
      : 'text-xs text-amber hover:text-gold'
  return (
    <a href={profile.resumeUrl} download="Srijan_Bharadwaj_Resume.pdf" className={`${base} ${look}`}>
      <FiDownload aria-hidden="true" /> {variant === 'solid' ? 'Download resume' : 'resume'}
    </a>
  )
}
