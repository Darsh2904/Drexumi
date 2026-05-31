import { useEffect, useRef } from 'react'
import { TECH_STACK } from '../../lib/data'
import './TechGlobe.css'

export default function TechGlobe() {
  const canvasRef  = useRef(null)
  const sectionRef = useRef(null)
  const labelRef   = useRef(null)
  const titleRef   = useRef(null)
  const descRef    = useRef(null)
  const tagsRef    = useRef(null)

  useEffect(() => {
    let animId
    const canvas  = canvasRef.current
    const section = sectionRef.current
    if (!canvas) return

    // Lazy-load Three.js from CDN if not already loaded
    const init = () => {
      const THREE = window.THREE
      if (!THREE) return

      let W = window.innerWidth, H = window.innerHeight
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
      renderer.setSize(W, H)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setClearColor(0x050505, 1)

      const scene  = new THREE.Scene()
      scene.fog    = new THREE.FogExp2(0x050505, 0.045)
      const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000)
      camera.position.set(0, 0, 5)

      // Icosahedron
      const icosa = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.5, 1),
        new THREE.MeshBasicMaterial({ color: 0x4F8CFF, wireframe: true, transparent: true, opacity: 0.2 })
      )
      scene.add(icosa)

      // Outer sphere
      const outer = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.3, 2),
        new THREE.MeshBasicMaterial({ color: 0x00E5FF, wireframe: true, transparent: true, opacity: 0.06 })
      )
      scene.add(outer)

      // Nodes
      const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00E5FF, transparent: true, opacity: 0.9 })
      const nodes   = []
      const colors  = [0x00E5FF, 0x4F8CFF, 0x7B61FF]
      for (let i = 0; i < 80; i++) {
        const phi = Math.acos(-1 + (2 * i) / 80)
        const theta = Math.sqrt(80 * Math.PI) * phi
        const r = 1.5 + Math.random() * 0.04
        const m = nodeMat.clone(); m.color.setHex(colors[i % 3])
        const n = new THREE.Mesh(new THREE.SphereGeometry(0.016 + Math.random() * 0.016, 6, 6), m)
        n.position.setFromSphericalCoords(r, phi, theta)
        n.userData.pulse = Math.random() * Math.PI * 2
        scene.add(n); nodes.push(n)
      }

      // Connection lines
      const lineGroup = new THREE.Group()
      const lineMat   = new THREE.LineBasicMaterial({ color: 0x7B61FF, transparent: true, opacity: 0.15 })
      for (let j = 0; j < 45; j++) {
        const a = nodes[Math.floor(Math.random() * nodes.length)]
        const b = nodes[Math.floor(Math.random() * nodes.length)]
        lineGroup.add(new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([a.position.clone(), b.position.clone()]),
          lineMat.clone()
        ))
      }
      scene.add(lineGroup)

      // Torus rings
      const torus1 = new THREE.Mesh(
        new THREE.TorusGeometry(2.6, 0.007, 4, 140),
        new THREE.MeshBasicMaterial({ color: 0x4F8CFF, transparent: true, opacity: 0.28 })
      )
      torus1.rotation.x = Math.PI / 4; scene.add(torus1)

      const torus2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.0, 0.005, 4, 110),
        new THREE.MeshBasicMaterial({ color: 0x00E5FF, transparent: true, opacity: 0.18 })
      )
      torus2.rotation.x = -Math.PI / 3; scene.add(torus2)

      const torus3 = new THREE.Mesh(
        new THREE.TorusGeometry(3.2, 0.004, 4, 160),
        new THREE.MeshBasicMaterial({ color: 0x7B61FF, transparent: true, opacity: 0.1 })
      )
      torus3.rotation.x = Math.PI / 6; torus3.rotation.z = Math.PI / 4; scene.add(torus3)

      // Particles
      const pPos = new Float32Array(350 * 3)
      for (let p = 0; p < 350; p++) {
        const rr = 3 + Math.random() * 2.5
        const tt = Math.random() * Math.PI * 2
        const pp = Math.random() * Math.PI
        pPos[p*3]   = rr * Math.sin(pp) * Math.cos(tt)
        pPos[p*3+1] = rr * Math.sin(pp) * Math.sin(tt)
        pPos[p*3+2] = rr * Math.cos(pp)
      }
      const pGeo = new THREE.BufferGeometry()
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
      const particleCloud = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.022, transparent: true, opacity: 0.3 }))
      scene.add(particleCloud)

      // Mouse
      const mouse = { x: 0, y: 0 }
      const tRot  = { x: 0, y: 0 }
      const onMouse = (e) => {
        mouse.x = (e.clientX / W - 0.5) * 1.0
        mouse.y = (e.clientY / H - 0.5) * 0.7
      }
      document.addEventListener('mousemove', onMouse)

      // Scroll reveal
      let revealed = false
      const revealCheck = () => {
        if (!section) return
        const rect = section.getBoundingClientRect()
        if (rect.top < H * 0.75 && !revealed) {
          revealed = true
          ;[labelRef, titleRef, descRef].forEach(r => {
            if (r.current) { r.current.style.opacity = '1'; r.current.style.transform = 'translateY(0)' }
          })
        }
      }
      window.addEventListener('scroll', revealCheck, { passive: true })
      setTimeout(revealCheck, 400)

      // Tags
      const tagPositions = [
        { left:'7%',top:'20%' },{ left:'80%',top:'16%' },{ left:'4%',top:'52%' },
        { left:'83%',top:'48%' },{ left:'10%',top:'78%' },{ left:'76%',top:'76%' },
        { left:'22%',top:'10%' },{ left:'63%',top:'7%' },{ left:'24%',top:'86%' },
        { left:'62%',top:'83%' },{ left:'2%',top:'36%' },{ left:'87%',top:'33%' },
      ]
      const tagColors = ['rgba(0,229,255,0.85)','rgba(79,140,255,0.85)','rgba(123,97,255,0.85)','rgba(255,255,255,0.6)']
      TECH_STACK.forEach((tech, i) => {
        const tag = document.createElement('div')
        tag.className = 'tech-tag'
        tag.textContent = tech
        const pos = tagPositions[i % tagPositions.length]
        tag.style.left  = pos.left; tag.style.top = pos.top
        tag.style.color = tagColors[i % tagColors.length]
        tag.style.animationDuration = (5 + Math.random() * 6) + 's'
        tag.style.animationDelay    = (-Math.random() * 8) + 's'
        tag.style.opacity = '0'
        tag.style.transition = `opacity 1.2s ease ${0.4 + i * 0.1}s`
        tagsRef.current?.appendChild(tag)
        setTimeout(() => { tag.style.opacity = '1' }, 1200)
      })

      // Resize
      const onResize = () => {
        W = window.innerWidth; H = window.innerHeight
        renderer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix()
      }
      window.addEventListener('resize', onResize)

      // Scroll zoom
      const getScrollProg = () => {
        if (!section) return 0
        const rect = section.getBoundingClientRect()
        return Math.max(0, Math.min(1, -rect.top / (section.offsetHeight - H)))
      }

      // Animate
      const clock = new THREE.Clock()
      const animate = () => {
        animId = requestAnimationFrame(animate)
        const t  = clock.getElapsedTime()
        const sp = getScrollProg()
        tRot.x += (mouse.y * 0.5 - tRot.x) * 0.04
        tRot.y += (mouse.x * 0.5 - tRot.y) * 0.04
        camera.position.z = 5 - sp * 1.6
        icosa.rotation.x = tRot.x + t * 0.09
        icosa.rotation.y = tRot.y + t * 0.13
        outer.rotation.x = -tRot.x * 0.4 - t * 0.04
        outer.rotation.y =  tRot.y * 0.4 + t * 0.06
        lineGroup.rotation.x = icosa.rotation.x
        lineGroup.rotation.y = icosa.rotation.y
        torus1.rotation.z = t * 0.18
        torus2.rotation.z = -t * 0.12
        torus2.rotation.x = -Math.PI / 3 + Math.sin(t * 0.3) * 0.2
        torus3.rotation.y = t * 0.07; torus3.rotation.z = t * 0.05
        particleCloud.rotation.y = t * 0.025
        nodes.forEach(n => {
          n.userData.pulse += 0.022
          const s = 1 + 0.35 * Math.sin(n.userData.pulse)
          n.scale.setScalar(s)
        })
        renderer.render(scene, camera)
      }
      animate()

      return () => {
        cancelAnimationFrame(animId)
        document.removeEventListener('mousemove', onMouse)
        window.removeEventListener('scroll', revealCheck)
        window.removeEventListener('resize', onResize)
        renderer.dispose()
      }
    }

    // Load Three.js if needed
    if (window.THREE) {
      const cleanup = init()
      return () => cleanup?.()
    } else {
      const script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
      script.onload = () => { const cleanup = init(); return () => cleanup?.() }
      document.head.appendChild(script)
    }
  }, [])

  return (
    <section id="tech3d" ref={sectionRef} className="tech-globe-section">
      <canvas ref={canvasRef} className="tech-canvas" />

      <div className="tech-overlay">
        <div ref={labelRef} className="tech-label">Technology Stack</div>
        <h2 ref={titleRef} className="tech-title">
          Built on the<br />
          <span className="gradient-text">Cutting Edge.</span>
        </h2>
        <p ref={descRef} className="tech-desc">
          Every project powered by modern frameworks, AI models, and cloud-native
          architecture — engineered for performance and scale.
        </p>
      </div>

      <div ref={tagsRef} className="tech-tags" />

      <div className="tech-scroll-hint">
        <div className="tech-scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
