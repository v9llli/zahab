import Icon from './Icon.jsx'
import { categoryIcon } from '../lib/places.js'

// ما عندنا صور للأماكن، فلكل مكان ملصق مرسوم خاص فيه: نفس المكان يعطي نفس الرسمة دائماً.
const SKIES = [
  ['#3f6259', '#5f8177', '#2b453e', '#20332e'],
  ['#b4a7d9', '#8f83bd', '#5f7f76', '#3f6259'],
  ['#2b453e', '#4d6f65', '#8f83bd', '#20332e'],
  ['#e3ebe6', '#b4a7d9', '#6f8f85', '#3f6259'],
]

function ridge(seed, base, height) {
  const points = Array.from({ length: 6 }, (_, i) => {
    const noise = Math.abs(Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453) % 1
    return `L${i * 20} ${Math.round(base - noise * height)}`
  })
  return `M0 150${points.join('')}L100 150Z`
}

export default function Poster({ place, className = '' }) {
  const [sky, far, mid, near] = SKIES[place.id % SKIES.length]
  return (
    <span aria-hidden="true" className={`absolute inset-0 block overflow-hidden ${className}`} style={{ background: sky }}>
      <i className="poster-sun absolute aspect-square h-[18%] rounded-full" style={{ left: `${18 + ((place.id * 17) % 56)}%`, top: `${12 + ((place.id * 7) % 16)}%`, background: sky === '#b4a7d9' ? '#f7f8f6' : '#b4a7d9' }} />
      <svg viewBox="0 0 100 150" preserveAspectRatio="none" className="relative size-full">
        <path d={ridge(place.id, 98, 34)} fill={far} />
        <path d={ridge(place.id + 7, 118, 28)} fill={mid} />
        <path d={ridge(place.id + 19, 138, 22)} fill={near} />
      </svg>
      <Icon name={categoryIcon(place)} className="poster-mark absolute top-6 left-6 size-14 text-white/80" />
    </span>
  )
}
