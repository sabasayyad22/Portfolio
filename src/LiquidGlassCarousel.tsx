import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'

type LiquidProject = {
  number: string
  name: string
  type: string
  year: string
  description: string
  stack: string[]
  accent: string
  preview: 'paw' | 'wander' | 'oraya' | 'yumzo'
  link?: string
  details: string[]
}

type Props = {
  projects: LiquidProject[]
  onOpen: (project: LiquidProject) => void
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uLens;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uStrength;
  uniform float uRadius;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
    vec2 delta = (uv - uLens) * aspect;
    float distanceFromLens = length(delta);
    float radius = uRadius;
    float edge = 1.0 - smoothstep(radius - 0.012, radius, distanceFromLens);

    if (edge <= 0.001) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float normalizedDistance = clamp(distanceFromLens / radius, 0.0, 1.0);
    float bulge = 1.0 - normalizedDistance * normalizedDistance;
    vec2 direction = normalize(delta + vec2(0.00001));

    float ripple = sin(normalizedDistance * 18.0 - uTime * 1.4) * 0.0025;
    vec2 distortion = direction * (bulge * uStrength + ripple);

    vec2 refractedUv = uv - distortion / aspect;
    float aberration = 0.0025 * bulge;

    vec4 center = texture2D(uTexture, refractedUv);
    float red = texture2D(uTexture, refractedUv + vec2(aberration, 0.0)).r;
    float blue = texture2D(uTexture, refractedUv - vec2(aberration, 0.0)).b;

    vec3 color = vec3(red, center.g, blue);

    float rim = smoothstep(radius - 0.025, radius - 0.006, distanceFromLens)
              * (1.0 - smoothstep(radius - 0.006, radius, distanceFromLens));

    float innerGlow = smoothstep(radius, radius * 0.35, distanceFromLens);
    color += vec3(0.13, 0.17, 0.19) * innerGlow * 0.13;
    color += vec3(0.8, 0.92, 1.0) * rim * 0.55;

    float highlight = pow(max(0.0, dot(normalize(vec3(direction, 0.8)), normalize(vec3(-0.4, 0.7, 0.9)))), 12.0);
    color += vec3(0.75, 0.88, 1.0) * highlight * bulge * 0.18;

    gl_FragColor = vec4(color, edge * 0.96);
  }
`

function drawArtwork(
  canvas: HTMLCanvasElement,
  project: LiquidProject,
  index: number
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height
  const gradient = ctx.createLinearGradient(0, 0, w, h)
  gradient.addColorStop(0, project.accent)
  gradient.addColorStop(0.58, '#e8e4dc')
  gradient.addColorStop(1, '#aebdc0')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, w, h)

  const glow = ctx.createRadialGradient(w * 0.75, h * 0.48, 10, w * 0.75, h * 0.48, h * 0.7)
  glow.addColorStop(0, 'rgba(255,255,255,.68)')
  glow.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = 'rgba(255,255,255,.48)'
  ctx.lineWidth = 2
  for (let i = 0; i < 7; i++) {
    ctx.beginPath()
    ctx.arc(w * 0.75, h * 0.53, 75 + i * 48, 0, Math.PI * 2)
    ctx.stroke()
  }

  ctx.fillStyle = 'rgba(18,25,25,.72)'
  ctx.font = '600 22px Arial'
  ctx.fillText(`SELECTED WORK  /  0${index + 1}`, 65, 75)

  ctx.fillStyle = '#111818'
  ctx.font = '700 104px Arial'
  ctx.fillText(project.name.toUpperCase(), 65, h * 0.52, w * 0.76)

  ctx.font = '400 25px Arial'
  ctx.fillStyle = 'rgba(18,25,25,.72)'
  ctx.fillText(project.type.toUpperCase(), 70, h * 0.62)

  ctx.font = '500 17px Arial'
  ctx.fillText('DESIGNED & BUILT WITH INTENTION', 65, h - 55)
  ctx.fillText(`0${index + 1} / 04`, w - 150, h - 55)
}

export default function LiquidGlassCarousel({ projects, onOpen }: Props) {
  const artCanvasRef = useRef<HTMLCanvasElement>(null)
  const glassCanvasRef = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(0)

  const project = projects[active]

  useEffect(() => {
    const artCanvas = artCanvasRef.current
    const glassCanvas = glassCanvasRef.current
    if (!artCanvas || !glassCanvas || !project) return

    artCanvas.width = 1200
    artCanvas.height = 700
    drawArtwork(artCanvas, project, active)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: glassCanvas,
        alpha: true,
        antialias: true
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
    camera.position.z = 1

    const texture = new THREE.CanvasTexture(artCanvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.minFilter = THREE.LinearFilter

    const uniforms = {
      uTexture: { value: texture },
      uLens: { value: new THREE.Vector2(0.73, 0.5) },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uStrength: { value: 0.075 },
      uRadius: { value: 0.29 }
    }

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false
    })

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(mesh)

    const resize = () => {
      const rect = glassCanvas.getBoundingClientRect()
      const width = Math.max(1, rect.width)
      const height = Math.max(1, rect.height)
      renderer.setSize(width, height, false)
      uniforms.uResolution.value.set(width, height)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(glassCanvas)
    resize()

    let pointerX = 0.73
    let pointerY = 0.5
    let targetX = pointerX
    let targetY = pointerY
    let frame = 0
    let running = true

    const moveLens = (event: PointerEvent) => {
      const rect = glassCanvas.getBoundingClientRect()
      targetX = (event.clientX - rect.left) / rect.width
      targetY = 1 - (event.clientY - rect.top) / rect.height
      targetX = THREE.MathUtils.clamp(targetX, 0.2, 0.85)
      targetY = THREE.MathUtils.clamp(targetY, 0.18, 0.82)
    }

    glassCanvas.addEventListener('pointermove', moveLens)

    const animate = () => {
      if (!running) return
      frame += 1
      pointerX += (targetX - pointerX) * 0.055
      pointerY += (targetY - pointerY) * 0.055
      uniforms.uLens.value.set(pointerX, pointerY)
      uniforms.uTime.value = frame * 0.016
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      running = false
      observer.disconnect()
      glassCanvas.removeEventListener('pointermove', moveLens)
      texture.dispose()
      material.dispose()
      mesh.geometry.dispose()
      renderer.dispose()
    }
  }, [active, project])

  const previous = () => setActive((current) => (current - 1 + projects.length) % projects.length)
  const next = () => setActive((current) => (current + 1) % projects.length)

  return (
    <div className="liquid-carousel">
      <div className="liquid-stage">
        <canvas ref={artCanvasRef} className="liquid-artwork" />
        <canvas ref={glassCanvasRef} className="liquid-glass-layer" />
        <div className="liquid-stage-caption">
          <span>0{active + 1} — 0{projects.length}</span>
          <span>MOVE YOUR POINTER THROUGH THE GLASS</span>
        </div>
      </div>

      <div className="liquid-project-info">
        <div className="liquid-project-copy">
          <p className="eyebrow">{project.type} <span>·</span> {project.year}</p>
          <h3>{project.name}</h3>
          <p className="liquid-description">{project.description}</p>
          <div className="stack-list">
            {project.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="liquid-actions">
            <button className="outline-pill" onClick={() => onOpen(project)}>
              VIEW CASE STUDY <ArrowUpRight size={16} />
            </button>
            {project.link && (
              <a className="liquid-live-link" href={project.link} target="_blank" rel="noreferrer">
                LIVE PROJECT <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        <div className="liquid-controls">
          <div className="liquid-counter"><strong>0{active + 1}</strong><span>/ 0{projects.length}</span></div>
          <div className="liquid-arrows">
            <button onClick={previous} aria-label="Previous project"><ArrowLeft /></button>
            <button onClick={next} aria-label="Next project"><ArrowRight /></button>
          </div>
          <div className="liquid-dots">
            {projects.map((item, index) => (
              <button
                key={item.name}
                className={index === active ? 'active' : ''}
                onClick={() => setActive(index)}
                aria-label={`Show ${item.name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
