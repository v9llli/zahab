const PATHS = {
  summer: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" /></>,
  autumn: <path d="M5 19C4 9 11 4 20 4c0 10-5 16-15 15zM4 20L14 10" />,
  winter: <path d="M7 13a4 4 0 010-8 5 5 0 019.5 1A3.5 3.5 0 0117 13zM4 17h12M8 21h12" />,
  spring: <><circle cx="12" cy="9" r="2" /><path d="M12 7c-1-7-8-1-3 2-7 1-1 8 3 2 4 6 10-1 3-2 5-3-2-9-3-2zM12 13v9M12 19c-2-3-5-3-6-2" /></>,
  morning: <path d="M4 18h16M7 18a5 5 0 0110 0M12 3v6M9 6l3-3 3 3" />,
  noon: <><circle cx="12" cy="12" r="5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2" /></>,
  evening: <path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z" />,
  swap: <path d="M4 8h14l-4-4M20 16H6l4 4" />,
  plus: <path d="M12 5v14M5 12h14" />,
  home: <path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6" />,
  route: <><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h8a3.5 3.5 0 000-7H8a3.5 3.5 0 010-7h8" /></>,
  bag: <path d="M9 7V4h6v3M5 10c0-2 2-3 4-3h6c2 0 4 1 4 3l1 7c0 2-1 3-3 3H7c-2 0-3-1-3-3zM4 13h16" />,
  pin: <><path d="M12 21s7-6 7-12A7 7 0 005 9c0 6 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>,
  heritage: <path d="M5 21V9l2-2 2 2 3-4 3 4 2-2 2 2v12zM10 21v-5h4v5M9 12h.01M15 12h.01" />,
  nature: <path d="M2 20L9 7l4 7 3-4 6 10z" />,
  cafe: <path d="M4 9h13v5a6 6 0 01-6 6H10a6 6 0 01-6-6zM17 10h1.5a2.5 2.5 0 010 5H17M8 2v3M12 2v3" />,
  market: <path d="M5 8h14l-1 12H6zM9 8a3 4 0 016 0" />,
  mosaic: <path d="M4 4h7v9H4zM15 4h5v5h-5zM4 17h7v3H4zM15 13h5v7h-5z" />,
  poster: <path d="M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1zM5 17l4-5 3 3 2-3 5 6M15 7.5h.01" />,
  warn: <path d="M12 4l9 16H3zM12 10v4M12 17h.01" />,
}

export default function Icon({ name, className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] ?? PATHS.pin}
    </svg>
  )
}
