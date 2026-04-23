import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import { spaceData } from '../data';

// Canvas içinden kameraya erişip zoom fonksiyonlarını dışarıya aktarır
function CameraController({ zoomRef }) {
  const { camera } = useThree();
  zoomRef.current = {
    zoomIn:  () => { camera.position.setLength(Math.max(12, camera.position.length() * 0.78)); },
    zoomOut: () => { camera.position.setLength(Math.min(55, camera.position.length() * 1.28)); },
    reset:   () => { camera.position.set(0, 5, 28); },
  };
  return null;
}

const positions = [
  [0, 0, 0],
  [8, 3, -5],
  [-7, 5, 3],
  [5, -4, 8],
  [-3, 8, -2],
  [10, -2, 4],
  [-9, -3, 6],
  [4, 6, -8],
  [-5, -7, -5],
  [7, 2, 9],
  [-6, 4, -9],
  [3, -9, 2],
];

const objectColors = [
  '#f1c40f', '#3498db', '#e74c3c', '#2ecc71',
  '#9b59b6', '#1abc9c', '#e67e22', '#ff6b6b',
  '#74b9ff', '#f39c12', '#a29bfe', '#55efc4',
];

function CelestialObject({ data, position, color, onSelect }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const targetScale = useRef(1);

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += 0.006;
    const goal = hovered ? 1.5 : 1.0;
    targetScale.current += (goal - targetScale.current) * 0.08;
    meshRef.current.scale.setScalar(targetScale.current);
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => { e.stopPropagation(); onSelect(data); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'default'; }}
      >
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 2.0 : 0.7}
          roughness={0.3}
          metalness={0.4}
        />
      </mesh>
      <pointLight color={color} intensity={hovered ? 5 : 2.5} distance={7} />
      <Html position={[0, 1.6, 0]} center distanceFactor={14}>
        <div style={{
          background: hovered ? 'rgba(13,13,15,0.97)' : 'rgba(13,13,15,0.78)',
          border: `1px solid ${hovered ? color : color + '90'}`,
          borderRadius: '8px',
          padding: hovered ? '8px 16px' : '5px 12px',
          color: hovered ? color : color + 'cc',
          fontSize: hovered ? '13px' : '11px',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          letterSpacing: '1px',
          fontFamily: 'inherit',
          boxShadow: hovered ? `0 0 20px ${color}50` : 'none',
          transition: 'all 0.2s',
          textAlign: 'center',
        }}>
          {data.title}
          {hovered && (
            <div style={{ color: '#bdc3c7', fontSize: '11px', fontWeight: 'normal', marginTop: '3px' }}>
              {data.category} — tıkla
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

const btnBase = {
  background: 'rgba(13,13,15,0.85)',
  border: '1px solid rgba(255,255,255,0.25)',
  color: '#fff',
  width: '52px',
  height: '52px',
  borderRadius: '50%',
  cursor: 'pointer',
  fontSize: '1.5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backdropFilter: 'blur(10px)',
  userSelect: 'none',
  lineHeight: 1,
};

const StarMap3D = ({ onSelectItem }) => {
  const zoomRef = useRef({ zoomIn: () => {}, zoomOut: () => {}, reset: () => {} });

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas camera={{ position: [0, 5, 28], fov: 60 }}>
        <ambientLight intensity={0.12} />
        <Stars radius={150} depth={60} count={7000} factor={4} saturation={0} fade speed={0.5} />
        <CameraController zoomRef={zoomRef} />
        {spaceData.map((item, index) => (
          <CelestialObject
            key={item.id}
            data={item}
            position={positions[index]}
            color={objectColors[index]}
            onSelect={onSelectItem}
          />
        ))}
        <OrbitControls
          enableZoom
          enablePan={false}
          minDistance={12}
          maxDistance={55}
          autoRotate
          autoRotateSpeed={0.4}
        />
      </Canvas>

      {/* ZOOM BUTONLARI — akıllı tahta için dokunmatik */}
      <div style={{
        position: 'absolute',
        right: '24px',
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 10,
      }}>
        <button style={btnBase} onClick={() => zoomRef.current.zoomIn()} title="Yakınlaştır">＋</button>
        <button style={btnBase} onClick={() => zoomRef.current.zoomOut()} title="Uzaklaştır">－</button>
        <button style={{ ...btnBase, fontSize: '1.1rem' }} onClick={() => zoomRef.current.reset()} title="Görünümü Sıfırla">⟳</button>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '90px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(255,255,255,0.3)',
        fontSize: '12px',
        letterSpacing: '2px',
        pointerEvents: 'none',
        textAlign: 'center',
        whiteSpace: 'nowrap',
      }}>
        DÖNDÜRMEK İÇİN SÜRÜKLE &nbsp;•&nbsp; +/− İLE YAKLAŞTIR &nbsp;•&nbsp; KEŞFETMEK İÇİN TIKLA
      </div>
    </div>
  );
};

export default StarMap3D;
