import { gsap } from 'gsap'

export function attachInteractions(surface: HTMLElement) {
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  const glow = surface.querySelector<HTMLElement>('.pointer-light')!
  const x = gsap.quickTo(glow, 'x', { duration: 0.45 })
  const y = gsap.quickTo(glow, 'y', { duration: 0.45 })
  let active: HTMLElement | null = null
  let horizontal: ReturnType<typeof gsap.quickTo> | undefined
  let vertical: ReturnType<typeof gsap.quickTo> | undefined
  let card = false
  function reset() {
    if (!active) return
    gsap.to(active, { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 0.28, overwrite: true, clearProps: 'transform' })
    active = null
  }
  function move(event: PointerEvent) {
    if (!fine.matches || event.pointerType !== 'mouse') return
    x(event.clientX); y(event.clientY); glow.style.opacity = '1'
    const target = (event.target as Element).closest<HTMLElement>('.button, .whatsapp-button, .project-card')
    if (target !== active) {
      reset()
      active = target
      if (target) {
        card = target.matches('.project-card')
        if (card) gsap.set(target, { transformPerspective: 800 })
        horizontal = gsap.quickTo(target, card ? 'rotationY' : 'x', { duration: 0.25 })
        vertical = gsap.quickTo(target, card ? 'rotationX' : 'y', { duration: 0.25 })
      }
    }
    if (target) {
      const r = target.getBoundingClientRect()
      horizontal?.(((event.clientX - r.left) / r.width - 0.5) * (card ? 8 : 9))
      vertical?.(((event.clientY - r.top) / r.height - 0.5) * (card ? -7 : 7))
    }
  }
  function leave() { reset(); glow.style.opacity = '0' }
  window.addEventListener('pointermove', move, { passive: true })
  document.documentElement.addEventListener('pointerleave', leave)
  return () => {
    window.removeEventListener('pointermove', move)
    document.documentElement.removeEventListener('pointerleave', leave)
    leave(); x.tween.kill(); y.tween.kill()
  }
}
