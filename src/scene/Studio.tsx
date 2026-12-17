import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei/core/Environment.js'
import * as T from 'three'

const chapters = [
  { id: 'home', side: 0.78, height: 0.45, tint: '#e7d3b4', speed: 0.11 },
  { id: 'work', side: 1.00, height: 0.28, tint: '#c2ad83', speed: 0.17 },
  { id: 'about', side: 0.05, height: 0.64, tint: '#ab8b5b', speed: 0.07 },
  { id: 'experience', side: 0.96, height: 0.50, tint: '#d8bf95', speed: 0.12 },
  { id: 'skills', side: 0.08, height: 0.30, tint: '#cccccc', speed: 0.19 },
  { id: 'education', side: 1.01, height: 0.66, tint: '#c6a678', speed: 0.08 },
  { id: 'contact', side: 0.04, height: 0.52, tint: '#e7d3b4', speed: 0.10 },
]

// Local studio light panels give metal and glass distinct reflections without an HDR download.
function studioMap() {
  const canvas = document.createElement('canvas')
  canvas.width = 512; canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const base = ctx.createLinearGradient(0, 0, 0, 256)
  base.addColorStop(0, '#79736a'); base.addColorStop(0.45, '#151310')
  base.addColorStop(0.76, '#3f372b'); base.addColorStop(1, '#181613')
  ctx.fillStyle = base; ctx.fillRect(0, 0, 512, 256)
  for (const [x, y, w, h, color] of [
    [30, 30, 90, 110, '#fff4e0'], [175, 22, 42, 175, '#ccc4b9'],
    [254, 105, 110, 28, '#e7d3b4'], [401, 30, 30, 150, '#9b7e56'],
    [470, 155, 32, 44, '#c2ad83'],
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
  const positions = [], uvs = [], indices = []
  const sides = 14
  const stride = sides + 1
  for (let i = 0; i <= segments; i++) {
    const u = i / segments
    const point = curve.getPointAt(u)
    const twist = u * Math.PI * 2
    for (let j = 0; j <= sides; j++) {
      const v = j / sides * Math.PI * 2
      const a = 0.245 * Math.cos(v), b = 0.13 * Math.sin(v)
      const vertex = point.clone().addScaledVector(frames.normals[i], a * Math.cos(twist) - b * Math.sin(twist))
        .addScaledVector(frames.binormals[i], a * Math.sin(twist) + b * Math.cos(twist))
      positions.push(vertex.x, vertex.y, vertex.z)
      uvs.push(u, v / (Math.PI * 2))
      if (i < segments && j < sides) {
        const k = i * stride + j, next = k + 1
        indices.push(k, next, k + stride, next, next + stride, k + stride)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices); geo.computeVertexNormals()
  // UVs split otherwise shared vertices at the two seams.
  const normals = geo.getAttribute('normal')
  const normal = new T.Vector3()
  function smoothSeam(a: number, b: number) {
    normal.set(
      normals.getX(a) + normals.getX(b),
      normals.getY(a) + normals.getY(b),
      normals.getZ(a) + normals.getZ(b),
    ).normalize()
    normals.setXYZ(a, normal.x, normal.y, normal.z)
    normals.setXYZ(b, normal.x, normal.y, normal.z)
  }
  for (let i = 0; i <= segments; i++) smoothSeam(i * stride, i * stride + sides)
  for (let side = 0; side <= sides; side++) smoothSeam(side, segments * stride + side)
  return geo
}

// The grain follows the length of the ribbon. Varying roughness keeps the
// brush marks in the reflections while the gold base color stays even.
function brushedRoughness() {
  const width = 64, height = 256
  const data = new Uint8Array(width * height * 4)
  let seed = 113
  for (let y = 0; y < height; y++) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    const line = (seed >>> 24) * 0.74 + 55
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 4
      const value = line + 13 * Math.sin((x / width) * Math.PI * 4 + y * 0.29)
      data.set([value, value, value, 255], offset)
    }
  }
  const texture = new T.DataTexture(data, width, height)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.generateMipmaps = true
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.magFilter = T.LinearFilter
  texture.needsUpdate = true
  return texture
}

const vertex = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.999,1.0);}'
const fragment = `
varying vec2 vUv;
uniform float time;
uniform vec3 tint;
uniform float lightMode;
uniform vec2 pointer;
void main(){
 vec2 p=vUv*2.-1.;
 float t=time*.085;
 float wave=.24*sin(2.5*p.x+t)+.09*sin(4.*p.x-t*.8);
 float a=exp(-5.6*abs(p.y-wave-.20*sin(t*.55)-pointer.y*.036));
 float b=exp(-7.*abs(p.y+.35*sin(p.x*2.1-t*.48)+.28));
 vec3 col=mix(vec3(.66,.47,.26),tint,smoothstep(-1.,1.,p.x+sin(t)));
 gl_FragColor=vec4(col, (.10*a+.048*b)*mix(1.,.69,lightMode));
 #include <colorspace_fragment>
}`

// Carry sparse dust and three loose particle bands across the fixed stage.
const dustVertex = `
attribute float band;
uniform vec2 pointer;
uniform float aspect;
uniform float time;
uniform float scrollPhase;
uniform float pixelRatio;
varying float opacity;
void main(){
 vec4 clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
 vec2 pos=clip.xy/clip.w;
 float travel=fract(pos.x*.455+.5+time*(.012+band*.003));
 float x=(travel-.5)*2.2;
 float wave=sin(x*2.55-time*.19+band*.47+scrollPhase*.33)*(.23+band*.045)
   +sin(x*5.1+time*.14)*.05;
 float y=mix(pos.y, (band-1.)*.22 + wave + pos.y*.29, step(.01,band+1.));
 vec2 offset=vec2(x,y)-pointer;
 offset.x*=aspect;
 float dist=length(offset);
 vec2 push=offset/max(.015,dist)*.082*(1.-smoothstep(.02,.39,dist));
 push.x/=aspect;
 clip.xy=(vec2(x,y)+push)*clip.w;
 gl_Position=clip;
 gl_PointSize=(1.25+abs(position.z)*1.6)*pixelRatio;
 opacity=(.42+.21*sin(position.x*39.+time*.67))*smoothstep(0.,.13,travel)*(1.-smoothstep(.87,1.,travel));
}`
const dustFragment = `
uniform float lightMode;
varying float opacity;
void main(){
 float radius=length(gl_PointCoord-.5);
 vec3 gold=mix(vec3(.89,.70,.47),vec3(.34,.23,.09),lightMode);
 gl_FragColor=vec4(gold,opacity*(1.-smoothstep(.12,.50,radius)));
 #include <colorspace_fragment>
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
  const target = useRef({ x: 0, y: 0, mouseX: 0, mouseY: 0, hovered: false, scroll: 0, scale: 1, chapter: 0, light: false })
  const slow = useRef(0), elapsed = useRef(0), initialized = useRef(false)
  const texture = useMemo(studioMap, [])
  const roughness = useMemo(brushedRoughness, [])
  const geo = useMemo(() => ribbonGeometry(compact ? 96 : 168), [compact])
  const uniforms = useMemo(() => ({ time: { value: 0 }, tint: { value: new T.Color() }, lightMode: { value: 0 }, pointer: { value: new T.Vector2() } }), [])
  const dustUniforms = useMemo(() => ({
    pointer: { value: new T.Vector2(8,8) }, aspect: { value: 1 },
    time: { value: 0 }, pixelRatio: { value: 1 }, scrollPhase: { value: 0 }, lightMode: { value: 0 },
  }), [])
  const colors = useMemo(() => chapters.map(c => new T.Color(c.tint)), [])
  const particles = useMemo(() => {
    let seed = 417
    const random = () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296 }
    const count = compact ? 90 : 246
    const positions = new Float32Array(count * 3)
    const bands = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions.set([(random() - .5) * 1.12, (random() - .5) * 1.12, random() * 2 - 1], i * 3)
      bands[i] = i % 5 === 0 ? -1 : i % 3
    }
    return { positions, bands }
  }, [compact])
  useEffect(() => () => geo.dispose(), [geo])
  useEffect(() => () => texture.dispose(), [texture])
  useEffect(() => () => roughness.dispose(), [roughness])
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
      s.chapter = chapter; s.scroll = scrollY / h
      s.scale = T.MathUtils.lerp(Math.min(w,h)*0.002, Math.min(rect.width,rect.height)*0.0031, heroMix)
      s.x = (T.MathUtils.lerp(w*c.side, rect.left+rect.width/2, heroMix)-w/2)/100
      s.y = (h/2-T.MathUtils.lerp(h*c.height, rect.top+rect.height/2, heroMix))/100
      document.documentElement.style.setProperty('--scene-strength', String(0.22 + 0.78*heroMix))
    }
    const queue = () => { cancelAnimationFrame(raf); raf=requestAnimationFrame(measure) }
    const pointer = (event: PointerEvent) => { if(event.pointerType==='mouse'){ target.current.hovered=true; target.current.mouseX=event.clientX/innerWidth*2-1; target.current.mouseY=1-event.clientY/innerHeight*2 } }
    const resetPointer = () => {
      target.current.hovered = false
      target.current.mouseX = target.current.mouseY = 0
    }
    const theme = () => { target.current.light=document.documentElement.dataset.theme==='light' }
    const observer = new MutationObserver(theme)
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
    const resize = new ResizeObserver(queue); resize.observe(document.body); resize.observe(hero)
    theme(); measure()
    window.addEventListener('scroll', queue, {passive:true}); window.addEventListener('resize',queue)
    window.addEventListener('pointermove',pointer,{passive:true})
    document.documentElement.addEventListener('pointerleave', resetPointer)
    return () => {
      el.removeEventListener('webglcontextlost',lost); cancelAnimationFrame(raf); observer.disconnect(); resize.disconnect()
      window.removeEventListener('scroll',queue); window.removeEventListener('resize',queue); window.removeEventListener('pointermove',pointer)
      document.documentElement.removeEventListener('pointerleave', resetPointer)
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
    group.position.y=T.MathUtils.lerp(group.position.y,s.y+.05*Math.sin(t*.48)+.07*Math.sin(s.scroll*.69),k)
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
    dustUniforms.pointer.value.set(s.hovered ? s.mouseX : 8, s.hovered ? s.mouseY : 8)
    dustUniforms.scrollPhase.value = T.MathUtils.lerp(dustUniforms.scrollPhase.value, s.scroll, k)
    dustUniforms.lightMode.value = T.MathUtils.lerp(dustUniforms.lightMode.value, s.light ? 1 : 0, k)
    uniforms.pointer.value.set(s.mouseX, s.mouseY)
    dustUniforms.aspect.value=size.width/size.height
    dustUniforms.pixelRatio.value=gl.getPixelRatio()
    dustUniforms.time.value=t
    uniforms.time.value=t; uniforms.tint.value.lerp(colors[s.chapter],k); uniforms.lightMode.value=s.light?1:0
  })
  return <>
    <Environment map={texture} />
    <ambientLight intensity={0.56} />
    <directionalLight position={[-3,4,6]} intensity={2.4} color="#fff5e4" />
    <pointLight ref={rim} intensity={18} distance={10} />
    <mesh frustumCulled={false} renderOrder={-10}><planeGeometry args={[2,2]} /><shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} depthTest={false} /></mesh>
    <points ref={dust} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[particles.positions,3]} /><bufferAttribute attach="attributes-band" args={[particles.bands,1]} /></bufferGeometry><shaderMaterial uniforms={dustUniforms} vertexShader={dustVertex} fragmentShader={dustFragment} transparent depthWrite={false} /></points>
    <group ref={anchor}>
      <mesh ref={sculpture} geometry={geo}><meshPhysicalMaterial color="#d1b990" metalness={0.97} roughness={0.52} roughnessMap={roughness} anisotropy={0.58} envMapIntensity={1.85} side={T.DoubleSide} /></mesh>
      <mesh ref={glass}><icosahedronGeometry args={[.25,1]} /><meshPhysicalMaterial color="#d9c7a6" metalness={.44} roughness={.19} clearcoat={.62} transparent opacity={.74} envMapIntensity={1.7} flatShading /></mesh>
      <mesh ref={shard}><octahedronGeometry args={[.21]} /><meshStandardMaterial color="#b39870" metalness={.82} roughness={.21} /></mesh>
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
