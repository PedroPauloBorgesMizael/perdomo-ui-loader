import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Center, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

export default function LoadingModel() {
    const ref = useRef<THREE.Object3D>(null)
    const { scene } = useGLTF('/models/LogoP.glb')

    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.y += 0.04
        }
    })

    return (
        <Center>
            <primitive ref={ref} object={scene} scale={0.4} />
        </Center>
    )
}
