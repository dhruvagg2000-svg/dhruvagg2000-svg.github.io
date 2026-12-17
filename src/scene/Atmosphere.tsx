import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'

const Studio = lazy(() => import('./Studio'))

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export function MotionToggle({ paused, onClick }: { paused: boolean; onClick: () => void }) {
  const label = paused ? 'Resume ambient motion' : 'Pause ambient motion'
  return <button className="icon-button motion-toggle" aria-label={label} title={label} onClick={onClick}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
}

export function Atmosphere({ paused }: { paused: boolean }) {
  const surface = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const root = document.documentElement
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let cancel = () => {}
    function configure() {
      cancel()
      let stopped = false
      let interactions: (() => void) | undefined
      let idle = 0
      const enabled = !paused && !preference.matches
      root.dataset.ambient = enabled ? 'moving' : 'still'
      setLive(false)
      if (enabled) {
        import('./interactions').then(({ attachInteractions }) => {
          if (!stopped && surface.current) interactions = attachInteractions(surface.current)
        }).catch(() => {})
        const load = () => {
          if (stopped) return
          try {
            const gl = document.createElement('canvas').getContext('webgl2')
            if (gl) {
              gl.getExtension('WEBGL_lose_context')?.loseContext()
              setLive(true)
            }
          } catch { /* CSS atmosphere remains available. */ }
        }
        idle = window.requestIdleCallback ? window.requestIdleCallback(load, { timeout: 1500 }) : window.setTimeout(load, 250)
      }
      cancel = () => {
        stopped = true
        if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
        else window.clearTimeout(idle)
        interactions?.()
      }
    }
    configure()
    preference.addEventListener('change', configure)
    return () => { cancel(); preference.removeEventListener('change', configure); delete root.dataset.ambient }
  }, [paused])
  return <div className="atmosphere" ref={surface} aria-hidden="true"><div className="liquid-light" /><div className="pointer-light" />{live && <SceneBoundary><Suspense fallback={null}><Studio onLoss={() => setLive(false)} /></Suspense></SceneBoundary>}</div>
}
