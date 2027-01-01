import { useId, useState } from 'react'

export const Tooltip = ({ content, children, className = '' }) => {
  const id = useId()
  const [open, setOpen] = useState(false)

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false)
  }

  return (
    <span
      className={`relative inline-flex ${className}`}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={id} className="inline-flex">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 w-72 -translate-x-1/2 rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-left text-sm leading-relaxed text-gray-200 shadow-2xl transition-all duration-300 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0'
        }`}
      >
        <span className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-primary-500 to-purple-500 rounded-full"></span>
        {content}
        <span className="absolute left-1/2 top-full -mt-px h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-gray-700 bg-gray-800"></span>
      </span>
    </span>
  )
}
