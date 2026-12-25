import { type ReactNode, useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

export function Dialog({ title, onClose, children, onStep, className = '' }: {
  title: string
  onClose: () => void
  onStep?: (delta: number) => void
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} className={className} aria-label={title} onCancel={onClose}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") onStep?.(-1)
        if (e.key === "ArrowRight") onStep?.(1)
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="dialog-body">
        <button className="circle close" aria-label="Close" onClick={onClose}><X /></button>
        {children}
      </div>
    </dialog>
  )
}

export function Arrows({ label, move, first = false, last = false }: {
  label: string
  move: (step: number) => void
  first?: boolean
  last?: boolean
}) {
  return (
    <div className="arrows">
      <button className="circle" aria-label={'Previous ' + label} disabled={first} onClick={() => move(-1)}><ArrowLeft/></button>
      <button className="circle" aria-label={'Next ' + label} disabled={last} onClick={() => move(1)}><ArrowRight/></button>
    </div>
  )
}

export function useSwipe(move: (step: number) => void) {
  const origin = useRef([0, 0])
  return {
    onTouchStart: (e: React.TouchEvent) => {
      origin.current = [e.touches[0].clientX, e.touches[0].clientY]
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - origin.current[0]
      const dy = e.changedTouches[0].clientY - origin.current[1]
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
    }
  }
}

export function Filters<T extends string>({ label, options, value, onSelect }: {
  label: string
  options: readonly T[]
  value: T
  onSelect: (option: T) => void
}) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map(option => <button key={option} aria-pressed={value === option}
        onClick={() => onSelect(option)}>{option}</button>)}
    </div>
  )
}

export const count = (n: number) => String(n).padStart(2, '0')
