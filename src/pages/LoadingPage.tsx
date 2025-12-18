import { Canvas } from '@react-three/fiber'
import LoadingModel from '../components/loading'

export default function LoadingPage() {
    return (
        <>
            <div className='fixed inset-0 bg-white/60 backdrop-blur-md z-10' />
            <div className='fixed inset-0 flex justify-center items-center z-20'>
                <Canvas
                    camera={{ position: [0, 0, 10], fov: 50 }}
                    style={{ width: 200, height: 200 }}
                >
                    <ambientLight intensity={0.8} />
                    <directionalLight position={[5, 5, 5]} intensity={0.8} />

                    <LoadingModel />
                </Canvas>
            </div>
        </>
    )
}
