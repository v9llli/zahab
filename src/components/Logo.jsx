import { useId } from 'react'

export const ZAY = 'M84 52C94 86 68 102 26 102'

// شنطة المسار: حرف الزاي مفرّغ من الشنطة، فيظهر لون الخلفية من خلاله.
export default function Logo({ className }) {
  const mask = useId()
  return (
    <svg viewBox="0 0 120 120" className={className} fill="currentColor" aria-hidden="true">
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
        <rect width="120" height="120" fill="#fff" />
        <g transform="translate(24 30) scale(.6)">
          <path d={ZAY} fill="none" stroke="#000" strokeWidth="22" strokeLinecap="round" />
        </g>
      </mask>
      <g mask={`url(#${mask})`}>
        <path d="M44 30V13a7 7 0 0 1 7-7h18a7 7 0 0 1 7 7v17" fill="none" stroke="currentColor" strokeWidth="8" />
        <rect x="20" y="24" width="80" height="84" rx="18" />
        <rect x="31" y="105" width="14" height="13" rx="6" />
        <rect x="75" y="105" width="14" height="13" rx="6" />
      </g>
      <circle cx="73.2" cy="40.8" r="7.2" className="fill-lilac" />
    </svg>
  )
}
