import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function Globe() {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!group.current) return

    group.current.rotation.y += delta * 0.12
    group.current.rotation.x =
      THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * 0.2,
        0.04
      )
    group.current.rotation.y += state.pointer.x * delta * 0.12
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial
          color="#00d9ff"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.39, 32, 32]} />
        <meshBasicMaterial
          color="#06172d"
          transparent
          opacity={0.55}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.008, 8, 100]} />
        <meshBasicMaterial color="#00d9ff" />
      </mesh>

      <mesh rotation={[0.7, 0.4, 0.5]}>
        <torusGeometry args={[1.95, 0.006, 8, 100]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.7}
        />
      </mesh>

      {Array.from({ length: 24 }).map((_, i) => {
        const phi = Math.acos(-1 + (2 * i) / 24)
        const theta = Math.sqrt(24 * Math.PI) * phi

        const x = 1.48 * Math.cos(theta) * Math.sin(phi)
        const y = 1.48 * Math.sin(theta) * Math.sin(phi)
        const z = 1.48 * Math.cos(phi)

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color="#38e8ff" />
          </mesh>
        )
      })}
    </group>
  )
}

export default function NetworkGlobe() {
  return (
    <div className="globe-container">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1} />

        <Stars
          radius={60}
          depth={40}
          count={500}
          factor={3}
          fade
        />

        <Float
          speed={1.2}
          rotationIntensity={0.25}
          floatIntensity={0.5}
        >
          <Globe />
        </Float>
      </Canvas>
    </div>
  )
}