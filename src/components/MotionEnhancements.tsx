import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function MotionEnhancements() {
  const location = useLocation()

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    let tiltCleanup: Array<() => void> = []
    let revealObserver: IntersectionObserver | null = null
    const frame = window.requestAnimationFrame(() => {
      const main = document.querySelector('main')
      if (!main) return

      if (!reducedMotion.matches) {
        const targets = main.querySelectorAll<HTMLElement>(
          'h1, h2, section, form, aside'
        )
        targets.forEach((target, index) => {
          if (!target.dataset.motionReady) {
            target.dataset.motionReady = 'true'
            target.classList.add('motion-reveal')
            target.style.setProperty('--reveal-delay', `${Math.min(index * 45, 360)}ms`)
          }
        })

        revealObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('motion-visible')
              revealObserver?.unobserve(entry.target)
            }
          })
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

        targets.forEach(target => revealObserver?.observe(target))

        if (!coarsePointer.matches) {
          main.querySelectorAll<HTMLElement>('.interactive-card').forEach(card => {
            const handleMove = (event: PointerEvent) => {
              const rect = card.getBoundingClientRect()
              const x = (event.clientX - rect.left) / rect.width - 0.5
              const y = (event.clientY - rect.top) / rect.height - 0.5
              card.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`)
              card.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`)
              card.style.setProperty('--tilt-highlight-x', `${((x + 0.5) * 100).toFixed(0)}%`)
              card.style.setProperty('--tilt-highlight-y', `${((y + 0.5) * 100).toFixed(0)}%`)
            }
            const reset = () => {
              card.style.setProperty('--tilt-x', '0deg')
              card.style.setProperty('--tilt-y', '0deg')
            }
            card.addEventListener('pointermove', handleMove)
            card.addEventListener('pointerleave', reset)
            card.dataset.tiltBound = 'true'

            tiltCleanup.push(() => {
              card.removeEventListener('pointermove', handleMove)
              card.removeEventListener('pointerleave', reset)
              card.style.removeProperty('--tilt-x')
              card.style.removeProperty('--tilt-y')
            })
          })
        }
      }
    })

    return () => {
      window.cancelAnimationFrame(frame)
      revealObserver?.disconnect()
      tiltCleanup.forEach(cleanup => cleanup())
    }
  }, [location.pathname])

  return null
}
