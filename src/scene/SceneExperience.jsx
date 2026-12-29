import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, useGLTF } from '@react-three/drei'
import { Box3, MathUtils, Vector3 } from 'three'

function Character() {
  const group = useRef()
  const { scene } = useGLTF('/gil.glb')
  const model = useMemo(() => {
    const clone = scene.clone(true)
    const bounds = new Box3().setFromObject(clone)
    const size = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3())
    const scale = 2.55 / (size.y || 1)
    clone.scale.setScalar(scale)
    clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale)
    return clone
  }, [scene])

  useFrame((state, delta) => {
    if (!group.current) return
    const progress = typeof window === 'undefined'
      ? 0
      : window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const mobile = state.size.width < 700
    const keyframes = [
      { p: 0, x: mobile ? 0 : 0.6, y: 0.05, z: 6.8, tx: mobile ? 0 : -0.5, ty: 0.25 },
      { p: 0.18, x: mobile ? 0.05 : 0.85, y: 0.12, z: 6.3, tx: mobile ? 0 : -0.45, ty: 0.25 },
      { p: 0.36, x: mobile ? -0.05 : 1.15, y: 0.1, z: 6.6, tx: mobile ? 0 : -0.35, ty: 0.25 },
      { p: 0.56, x: mobile ? 0.1 : -0.6, y: 0.1, z: 7.2, tx: mobile ? 0 : 0.1, ty: 0.2 },
      { p: 0.76, x: mobile ? 0 : 0.5, y: 0.0, z: 6.5, tx: mobile ? 0 : -0.4, ty: 0.2 },
      { p: 1, x: mobile ? 0 : 0.3, y: 0.05, z: 6.2, tx: mobile ? 0 : -0.5, ty: 0.25 },
    ]
    let a = keyframes[0], b = keyframes[keyframes.length - 1]
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (progress >= keyframes[i].p && progress <= keyframes[i + 1].p) {
        a = keyframes[i]; b = keyframes[i + 1]; break
      }
    }
    const t = MathUtils.clamp((progress - a.p) / Math.max(0.001, b.p - a.p), 0, 1)
    const ease = t * t * (3 - 2 * t)
    const desired = new Vector3(
      MathUtils.lerp(a.x, b.x, ease),
      MathUtils.lerp(a.y, b.y, ease),
      MathUtils.lerp(a.z, b.z, ease),
    )
    state.camera.position.lerp(desired, 1 - Math.exp(-delta * 2.2))
    const target = new Vector3(MathUtils.lerp(a.tx, b.tx, ease), MathUtils.lerp(a.ty, b.ty, ease), 0)
    state.camera.lookAt(target)
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.035
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.055 + progress * 0.22
  })

  return <group ref={group} position={[0, -1.35, 0]}><primitive object={model} /></group>
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={1.45} />
      <directionalLight position={[4, 7, 5]} intensity={2.1} color="#fff1ec" />
      <pointLight position={[-4, 2, 3]} intensity={22} color="#a78bfa" distance={12} />
      <pointLight position={[4, 1, -2]} intensity={15} color="#ff8fab" distance={10} />
      <Stars radius={24} depth={22} count={260} factor={1.8} saturation={0} fade speed={0.25} />
      <Suspense fallback={null}><Character /></Suspense>
    </>
  )
}

export default function SceneExperience() {
  return (
    <div className="portfolio-3d-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [1.5, 0, 6.8], fov: 34, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        frameloop="always"
      >
        <SceneContents />
      </Canvas>
    </div>
  )
}

useGLTF.preload('/gil.glb')
