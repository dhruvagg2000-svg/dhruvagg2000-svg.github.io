import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei/core/Environment.js'
import * as T from 'three'

const chapters = [
  { id: 'home', side: 0.78, height: 0.45, tint: '#6652ff', speed: 0.11 },
  { id: 'work', side: 1.00, height: 0.28, tint: '#2668ff', speed: 0.17 },
  { id: 'about', side: 0.05, height: 0.64, tint: '#9059ff', speed: 0.07 },
  { id: 'experience', side: 0.96, height: 0.50, tint: '#494fee', speed: 0.12 },
  { id: 'skills', side: 0.08, height: 0.30, tint: '#537fff', speed: 0.19 },
  { id: 'education', side: 1.01, height: 0.66, tint: '#a352e9', speed: 0.08 },
  { id: 'contact', side: 0.04, height: 0.52, tint: '#6385ff', speed: 0.10 },
]

// Local studio light panels give metal and glass distinct reflections without an HDR download.
function studioMap() {
  const canvas = document.createElement('canvas')
  canvas.width = 512; canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const base = ctx.createLinearGradient(0, 0, 0, 256)
  base.addColorStop(0, '#6e739e'); base.addColorStop(0.45, '#090b1b')
  base.addColorStop(0.76, '#363659'); base.addColorStop(1, '#161424')
  ctx.fillStyle = base; ctx.fillRect(0, 0, 512, 256)
  for (const [x, y, w, h, color] of [
    [30, 30, 90, 110, '#faf8ff'], [175, 22, 42, 175, '#729dff'],
    [254, 105, 110, 28, '#ddc8ff'], [401, 30, 30, 150, '#9c69ff'],
    [470, 155, 32, 44, '#d3fd9a'],
  ] as const) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h) }
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.mapping = T.EquirectangularReflectionMapping
  return texture
}

function ribbonGeometry(segments: number) {
  const centers: T.Vector3[] = []
  for (let i = 0; i < 128; i++) {
    const a = i / 128 * Math.PI * 2
    const r = 0.83 + 0.28 * Math.cos(3 * a)
    centers.push(new T.Vector3(r * Math.cos(2 * a), r * Math.sin(2 * a), 0.42 * Math.sin(3 * a)))
  }
  const curve = new T.CatmullRomCurve3(centers, true)
  const frames = curve.computeFrenetFrames(segments, true)
  const positions = [], indices = []
  const sides = 14
  for (let i = 0; i <= segments; i++) {
    const u = i / segments
    const point = curve.getPointAt(u)
    const twist = u * Math.PI * 2
    for (let j = 0; j < sides; j++) {
      const v = j / sides * Math.PI * 2
      const a = 0.245 * Math.cos(v), b = 0.13 * Math.sin(v)
      const vertex = point.clone().addScaledVector(frames.normals[i], a * Math.cos(twist) - b * Math.sin(twist))
        .addScaledVector(frames.binormals[i], a * Math.sin(twist) + b * Math.cos(twist))
      positions.push(vertex.x, vertex.y, vertex.z)
      if (i < segments) {
        const k = i * sides + j, next = i * sides + (j + 1) % sides
        indices.push(k, next, k + sides, next, next + sides, k + sides)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setIndex(indices); geo.computeVertexNormals()
  return geo
}

const vertex = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.999,1.0);}'
const fragment = `
varying vec2 vUv;
uniform float time;
uniform vec3 tint;
uniform float lightMode;
void main(){
 vec2 p=vUv*2.-1.;
 float t=time*.075;
 float wave=.28*sin(2.5*p.x+t)+.13*sin(4.*p.x-t*.8);
 float a=exp(-3.8*abs(p.y-wave-.28*sin(t*.55)));
 float b=exp(-4.5*abs(p.y+.45*sin(p.x*2.1-t*.48)+.24));
 vec3 col=mix(vec3(.15,.23,.87),tint,smoothstep(-1.,1.,p.x+sin(t)));
 gl_FragColor=vec4(col, (.17*a+.09*b)*mix(1.,.53,lightMode));
}`

// Offset points in screen space so the field parts around the pointer at any aspect ratio.
const dustVertex = `
uniform vec2 pointer;
uniform float aspect;
uniform float time;
uniform float pixelRatio;
void main(){
 vec4 clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
 vec2 offset=clip.xy/clip.w-pointer;
 offset.x*=aspect;
 float dist=length(offset);
 vec2 push=offset/max(.01,dist)*.046*(1.-smoothstep(0.,.34,dist));
 push.x/=aspect;
 clip.xy+=(push+vec2(sin(time*.19+position.y*23.),cos(time*.16+position.x*30.))*.004)*clip.w;
 gl_Position=clip;
 gl_PointSize=(1.2+abs(position.z)*1.2)*pixelRatio;
}`
const dustFragment = `
void main(){
 float radius=length(gl_PointCoord-.5);
 gl_FragColor=vec4(.66,.71,1.,.65*(1.-smoothstep(.12,.50,radius)));
}`

function FrameClock({ compact }: { compact: boolean }) {
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => {
    let id = 0, last = 0
    const frame = (now: number) => {
      if (now - last > (compact ? 31 : 0)) { invalidate(); last = now }
      id = requestAnimationFrame(frame)
    }
    const sync = () => { cancelAnimationFrame(id); if (!document.hidden) id = requestAnimationFrame(frame) }
    sync(); document.addEventListener('visibilitychange', sync)
    return () => { cancelAnimationFrame(id); document.removeEventListener('visibilitychange', sync) }
  }, [compact, invalidate])
  return null
}

function World({ compact, downgrade, onLoss }: { compact: boolean; downgrade: () => void; onLoss: () => void }) {
  const { gl, size, camera } = useThree()
  const anchor = useRef<T.Group>(null!)
  const sculpture = useRef<T.Mesh>(null!)
  const glass = useRef<T.Mesh>(null!)
  const shard = useRef<T.Mesh>(null!)
  const dust = useRef<T.Points>(null!)
  const rim = useRef<T.PointLight>(null!)
  const target = useRef({ x: 0, y: 0, mouseX: 0, mouseY: 0, hovered: false, scroll: 0, hero: 1, scale: 1, chapter: 0, light: false })
  const slow = useRef(0), elapsed = useRef(0), initialized = useRef(false)
  const texture = useMemo(studioMap, [])
  const geo = useMemo(() => ribbonGeometry(compact ? 96 : 168), [compact])
  const uniforms = useMemo(() => ({ time: { value: 0 }, tint: { value: new T.Color() }, lightMode: { value: 0 } }), [])
  const dustUniforms = useMemo(() => ({
    pointer: { value: new T.Vector2(8,8) }, aspect: { value: 1 },
    time: { value: 0 }, pixelRatio: { value: 1 },
  }), [])
  const colors = useMemo(() => chapters.map(c => new T.Color(c.tint)), [])
  const particles = useMemo(() => {
    let seed = 417
    const random = () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296 }
    const data = new Float32Array((compact ? 48 : 150) * 3)
    for (let i = 0; i < data.length; i += 3) {
      data[i] = (random() - 0.5) * 1.12; data[i+1] = (random() - 0.5) * 1.12; data[i+2] = random() * 2 - 1
    }
    return data
  }, [compact])
  useEffect(() => () => geo.dispose(), [geo])
  useEffect(() => () => texture.dispose(), [texture])
  useEffect(() => {
    const el = gl.domElement
    const lost = (event: Event) => { event.preventDefault(); onLoss() }
    el.addEventListener('webglcontextlost', lost)
    const hero = document.querySelector<HTMLElement>('.hero-art')!
    const sections = chapters.map(c => document.getElementById(c.id)!)
    let raf = 0
    function measure() {
      const s = target.current, rect = hero.getBoundingClientRect(), h = innerHeight, w = innerWidth
      const chapter = Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top < h * 0.52))
      const c = chapters[chapter]
      const heroMix = T.MathUtils.smoothstep(rect.bottom / h, 0.03, 0.50)
      s.chapter = chapter; s.hero = heroMix; s.scroll = scrollY / h
      s.scale = T.MathUtils.lerp(Math.min(w,h)*0.002, Math.min(rect.width,rect.height)*0.0031, heroMix)
      s.x = (T.MathUtils.lerp(w*c.side, rect.left+rect.width/2, heroMix)-w/2)/100
      s.y = (h/2-T.MathUtils.lerp(h*c.height, rect.top+rect.height/2, heroMix))/100
      document.documentElement.style.setProperty('--scene-strength', String(0.22 + 0.78*heroMix))
    }
    const queue = () => { cancelAnimationFrame(raf); raf=requestAnimationFrame(measure) }
    const pointer = (event: PointerEvent) => { if(event.pointerType==='mouse'){ target.current.hovered=true; target.current.mouseX=event.clientX/innerWidth*2-1; target.current.mouseY=1-event.clientY/innerHeight*2 } }
    const theme = () => { target.current.light=document.documentElement.dataset.theme==='light' }
    const observer = new MutationObserver(theme)
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
    const resize = new ResizeObserver(queue); resize.observe(document.body); resize.observe(hero)
    theme(); measure()
    window.addEventListener('scroll', queue, {passive:true}); window.addEventListener('resize',queue)
    window.addEventListener('pointermove',pointer,{passive:true})
    return () => {
      el.removeEventListener('webglcontextlost',lost); cancelAnimationFrame(raf); observer.disconnect(); resize.disconnect()
      window.removeEventListener('scroll',queue); window.removeEventListener('resize',queue); window.removeEventListener('pointermove',pointer)
      delete document.documentElement.dataset.webgl; document.documentElement.style.removeProperty('--scene-strength')
    }
  }, [gl, onLoss])

  useFrame((_, delta) => {
    const dt = Math.min(delta,0.075)
    const s = target.current, c = chapters[s.chapter]
    const k = initialized.current ? 1-Math.exp(-dt*7) : 1
    if (!initialized.current) { document.documentElement.dataset.webgl='ready'; initialized.current=true }
    elapsed.current += dt
    const t = elapsed.current
    if (!compact && t > 2) {
      slow.current = delta > .032 && delta < .45 ? slow.current+1 : Math.max(0,slow.current-1)
      if(slow.current>30) downgrade()
    }
    camera.position.x=T.MathUtils.lerp(camera.position.x,s.mouseX*.085,k)
    camera.position.y=T.MathUtils.lerp(camera.position.y,s.mouseY*.07,k)
    const group = anchor.current
    group.position.x=T.MathUtils.lerp(group.position.x,s.x+s.mouseX*.055,k)
    group.position.y=T.MathUtils.lerp(group.position.y,s.y+.035*Math.sin(t*.48),k)
    group.scale.setScalar(T.MathUtils.lerp(group.scale.x,s.scale,k))
    sculpture.current.rotation.y+=dt*c.speed
    sculpture.current.rotation.x=.38+.18*Math.sin(t*.23)+s.mouseY*.04
    sculpture.current.rotation.z=-.25+.13*Math.sin(t*.16+s.scroll*.14)
    glass.current.position.set(-1.02+.11*Math.cos(t*.27),.76+.1*Math.sin(t*.39),.6)
    glass.current.rotation.y=t*.18
    shard.current.position.set(1.07+.06*Math.sin(t*.25),-.78+.06*Math.cos(t*.32),.18)
    shard.current.rotation.set(t*.13,.6+t*.19,.75)
    rim.current.position.set(group.position.x+2*Math.sin(t*.4),group.position.y+1.5,3)
    rim.current.color.lerp(colors[s.chapter],k)
    dust.current.scale.set(size.width/100,size.height/100,1)
    dust.current.position.x=T.MathUtils.lerp(dust.current.position.x,s.mouseX*.23,k)
    dust.current.position.y=T.MathUtils.lerp(dust.current.position.y,s.mouseY*.17+.07*Math.sin(s.scroll*.5+t*.12),k)
    if (s.hovered) dustUniforms.pointer.value.set(s.mouseX,s.mouseY)
    dustUniforms.aspect.value=size.width/size.height
    dustUniforms.pixelRatio.value=gl.getPixelRatio()
    dustUniforms.time.value=t
    uniforms.time.value=t; uniforms.tint.value.lerp(colors[s.chapter],k); uniforms.lightMode.value=s.light?1:0
  })
  return <>
    <Environment map={texture} />
    <ambientLight intensity={0.7} />
    <directionalLight position={[-3,4,6]} intensity={2.4} color="#f5eaff" />
    <pointLight ref={rim} intensity={24} distance={10} />
    <mesh frustumCulled={false} renderOrder={-10}><planeGeometry args={[2,2]} /><shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} depthTest={false} /></mesh>
    <points ref={dust} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[particles,3]} /></bufferGeometry><shaderMaterial uniforms={dustUniforms} vertexShader={dustVertex} fragmentShader={dustFragment} transparent depthWrite={false} /></points>
    <group ref={anchor}>
      <mesh ref={sculpture} geometry={geo}><meshStandardMaterial color="#d2ccff" metalness={0.94} roughness={0.17} envMapIntensity={1.7} side={T.DoubleSide} /></mesh>
      <mesh ref={glass}><icosahedronGeometry args={[.25,1]} /><meshPhysicalMaterial color="#a5bcff" metalness={.18} roughness={.09} clearcoat={1} transparent opacity={.63} envMapIntensity={1.7} flatShading /></mesh>
      <mesh ref={shard}><octahedronGeometry args={[.21]} /><meshStandardMaterial color="#b4ebc5" metalness={.82} roughness={.21} /></mesh>
    </group>
  </>
}

export default function Studio({ onLoss }: { onLoss: () => void }) {
  const [adaptive, setAdaptive] = useState(false)
  const mobile = matchMedia('(max-width: 760px), (pointer: coarse)').matches
  const constrained = (navigator.hardwareConcurrency || 8) <= 4
  const compact = mobile || constrained || adaptive
  const downgrade = useCallback(() => setAdaptive(true), [])
  const lossRef = useRef(onLoss); lossRef.current=onLoss
  const loss = useCallback(() => lossRef.current(), [])
  return <div className="studio-canvas" data-quality={compact?'economy':'full'}><Canvas orthographic camera={{position:[0,0,8],zoom:100,near:.01,far:30}} frameloop="demand" dpr={compact ? 1 : [1,1.5]} gl={{alpha:true,antialias:!compact,powerPreference:'low-power'}}>
    <FrameClock compact={compact} /><World compact={compact} downgrade={downgrade} onLoss={loss} />
  </Canvas></div>
}
