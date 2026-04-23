import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { spaceData } from '../data';

const scales = [
  {
    id: 1,
    name: "Dünya",
    size: "Çap: 12,742 km",
    description: "Yaşadığımız gezegen. Tüm insanlık tarihi, tüm bilim ve sanat bu küçük mavi noktada geçti. Güneş'e olan uzaklığımız 150 milyon km.",
    color: "#3498db",
    relatedIds: [],
  },
  {
    id: 2,
    name: "Güneş Sistemi",
    size: "Çap: ~18 milyar km",
    description: "Güneş ve 8 gezegen. Işık Güneş'ten Plüton'a ulaşmak için 5.5 saat yol yapar. Bu ölçekte Dünya, bir kum tanesinden bile küçüktür.",
    color: "#f39c12",
    relatedIds: [],
  },
  {
    id: 3,
    name: "Samanyolu Galaksisi",
    size: "Çap: ~100,000 ışık yılı",
    description: "200-400 milyar yıldız barındırır. Güneş, merkezden 26,000 ışık yılı uzakta bir kolun içinde saklanır. Uygulamadaki sesler bu galaski içinden geliyor.",
    color: "#9b59b6",
    relatedIds: [1, 8],
  },
  {
    id: 4,
    name: "Yerel Galaksi Grubu",
    size: "Çap: ~10 milyon ışık yılı",
    description: "Samanyolu, Andromeda ve 50'den fazla küçük galaksiden oluşur. Andromeda, 4.5 milyar yıl içinde Samanyolu ile çarpışacak.",
    color: "#e67e22",
    relatedIds: [11, 12],
  },
  {
    id: 5,
    name: "Galaksi Süperkümesi",
    size: "Çap: ~500 milyon ışık yılı",
    description: "Binlerce galaksi kümesi kozmik bir ağda birbirine bağlıdır. Karanlık madde bu devasa yapıları bir arada tutar. Mermi Kümesi ve Abell 370 bu ölçekte görünür.",
    color: "#2980b9",
    relatedIds: [2, 9],
  },
  {
    id: 6,
    name: "Gözlemlenebilir Evren",
    size: "Çap: ~93 milyar ışık yılı",
    description: "Big Bang'den bu yana ışığın ulaşabildiği en uzak sınır. İçinde tahminen 2 trilyon galaksi ve 10²⁴ yıldız bulunur. Hepsini bir arada tutan şey: karanlık madde ve karanlık enerji.",
    color: "#f1c40f",
    relatedIds: [],
  },
];

// --- Ölçek görselleri ---

const EarthVisual = () => (
  <div style={{ position: 'relative', width: 140, height: 140 }}>
    <Motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      style={{
        width: 140, height: 140, borderRadius: '50%',
        background: 'radial-gradient(circle at 38% 38%, #2ecc71 18%, #3498db 45%, #1a5276 100%)',
        boxShadow: '0 0 50px rgba(52,152,219,0.5)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: '22%', left: '12%', width: '32%', height: '18%', background: 'rgba(46,204,113,0.9)', borderRadius: '60%' }} />
      <div style={{ position: 'absolute', top: '48%', left: '38%', width: '48%', height: '22%', background: 'rgba(46,204,113,0.85)', borderRadius: '60%' }} />
      <div style={{ position: 'absolute', top: '60%', left: '10%', width: '22%', height: '16%', background: 'rgba(46,204,113,0.7)', borderRadius: '50%' }} />
    </Motion.div>
    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', boxShadow: 'inset -20px -10px 40px rgba(0,0,0,0.5)' }} />
  </div>
);

const SolarSystemVisual = ({ color }) => (
  <div style={{ position: 'relative', width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    {/* Güneş */}
    <div style={{ position: 'absolute', width: 32, height: 32, borderRadius: '50%', background: color, boxShadow: `0 0 30px ${color}` }} />
    {[50, 75, 105].map((r, i) => (
      <Motion.div
        key={r}
        animate={{ rotate: 360 }}
        transition={{ duration: 4 + i * 3, repeat: Infinity, ease: 'linear' }}
        style={{ position: 'absolute', width: r * 2, height: r * 2, borderRadius: '50%', border: `1px solid rgba(255,255,255,${0.2 - i * 0.05})` }}
      >
        <div style={{
          position: 'absolute', top: -4 + 'px', left: '50%', marginLeft: -4,
          width: 8 - i, height: 8 - i,
          borderRadius: '50%',
          background: ['#3498db', '#e74c3c', '#f39c12'][i],
          boxShadow: `0 0 8px ${['#3498db', '#e74c3c', '#f39c12'][i]}`,
        }} />
      </Motion.div>
    ))}
  </div>
);

const GalaxyVisual = ({ color }) => (
  <Motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
    style={{
      width: 160, height: 80,
      borderRadius: '50%',
      background: `radial-gradient(ellipse at center, ${color} 0%, rgba(155,89,182,0.6) 30%, rgba(52,73,94,0.3) 60%, transparent 100%)`,
      boxShadow: `0 0 40px ${color}60`,
      position: 'relative',
    }}
  >
    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.15) 0%, transparent 60%)' }} />
  </Motion.div>
);

const LocalGroupVisual = () => {
  const blobs = [
    { x: 50, y: 50, w: 70, h: 35, color: '#9b59b6', dur: 20 },
    { x: 140, y: 30, w: 50, h: 24, color: '#8e44ad', dur: 30 },
    { x: 110, y: 120, w: 40, h: 18, color: '#6c3483', dur: 35 },
    { x: 30, y: 130, w: 30, h: 14, color: '#5b2c6f', dur: 28 },
  ];
  return (
    <div style={{ position: 'relative', width: 200, height: 160 }}>
      {blobs.map((b, i) => (
        <Motion.div
          key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: b.dur, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute', left: b.x, top: b.y,
            width: b.w, height: b.h,
            borderRadius: '50%',
            background: `radial-gradient(ellipse, ${b.color} 0%, transparent 80%)`,
            boxShadow: `0 0 15px ${b.color}80`,
          }}
        />
      ))}
    </div>
  );
};

const SuperclusterVisual = () => {
  const nodes = Array.from({ length: 18 }, (_, i) => ({
    x: 20 + Math.sin(i * 1.7) * 70 + Math.cos(i * 0.9) * 40,
    y: 20 + Math.cos(i * 1.3) * 65 + Math.sin(i * 0.7) * 35,
    r: 2 + (i % 4),
  }));
  return (
    <svg width="200" height="160" style={{ overflow: 'visible' }}>
      {nodes.map((n, i) =>
        nodes.slice(i + 1).map((m, j) => {
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist > 80) return null;
          return <line key={`${i}-${j}`} x1={n.x + 60} y1={n.y + 50} x2={m.x + 60} y2={m.y + 50} stroke="rgba(41,128,185,0.3)" strokeWidth="0.5" />;
        })
      )}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x + 60} cy={n.y + 50} r={n.r} fill="#2980b9" opacity={0.6 + (i % 3) * 0.15} />
      ))}
    </svg>
  );
};

const UniverseVisual = () => {
  const dots = Array.from({ length: 120 }, (_, i) => ({
    x: Math.random() * 200,
    y: Math.random() * 160,
    r: Math.random() * 2.5 + 0.3,
    c: ['#f1c40f', '#3498db', '#e74c3c', '#2ecc71', '#9b59b6', '#fff'][Math.floor(Math.random() * 6)],
    o: Math.random() * 0.7 + 0.3,
  }));
  return (
    <svg width="200" height="160">
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} opacity={d.o} />)}
    </svg>
  );
};

const VISUALS = [EarthVisual, SolarSystemVisual, GalaxyVisual, LocalGroupVisual, SuperclusterVisual, UniverseVisual];

// --- Ana bileşen ---

const ScaleViewer = ({ onClose, onSelectItem }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = scales[index];
  const Visual = VISUALS[index];

  const go = (dir) => {
    const next = index + dir;
    if (next < 0 || next >= scales.length) return;
    setDirection(dir);
    setIndex(next);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80, scale: dir > 0 ? 0.85 : 1.15 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80, scale: dir > 0 ? 1.15 : 0.85 }),
  };

  const relatedObjects = current.relatedIds.map(id => spaceData.find(d => d.id === id)).filter(Boolean);

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100vw', height: '100vh',
        backgroundColor: 'rgba(13, 13, 15, 0.98)',
        backdropFilter: 'blur(20px)',
        zIndex: 3000,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Kapat */}
      <button onClick={onClose} style={{ position: 'absolute', top: 30, right: 40, background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
        <X size={36} />
      </button>

      {/* Başlık */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <p style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '4px', fontSize: '0.75rem', margin: 0 }}>EVRENİN BÜYÜKLÜĞÜNÜ HİSSET</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 14 }}>
          {scales.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
              style={{
                width: i === index ? 28 : 8, height: 8,
                borderRadius: 4,
                background: i === index ? current.color : 'rgba(255,255,255,0.15)',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.3s',
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* İçerik */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, width: '90%', maxWidth: 900, justifyContent: 'center' }}>

        {/* Sol ok */}
        <button onClick={() => go(-1)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: index === 0 ? 'rgba(255,255,255,0.15)' : '#fff', width: 56, height: 56, borderRadius: '50%', cursor: index === 0 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ChevronLeft size={28} />
        </button>

        {/* Merkez */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          {/* Görsel */}
          <AnimatePresence mode="wait" custom={direction}>
            <Motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200 }}
            >
              <Visual color={current.color} />
            </Motion.div>
          </AnimatePresence>

          {/* Bilgi */}
          <AnimatePresence mode="wait">
            <Motion.div
              key={`info-${index}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              style={{ textAlign: 'center', maxWidth: 540 }}
            >
              <div style={{ color: current.color, fontSize: '0.72rem', letterSpacing: '3px', marginBottom: 8 }}>
                ÖLÇEK {index + 1} / {scales.length} &nbsp;·&nbsp; {current.size}
              </div>
              <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: 'normal', margin: '0 0 14px 0', letterSpacing: 2 }}>
                {current.name}
              </h2>
              <p style={{ color: '#bdc3c7', lineHeight: 1.7, fontSize: '0.95rem', margin: 0 }}>
                {current.description}
              </p>

              {relatedObjects.length > 0 && (
                <div style={{ marginTop: 18, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {relatedObjects.map(obj => (
                    <button
                      key={obj.id}
                      onClick={() => { onSelectItem(obj); onClose(); }}
                      style={{
                        background: `${current.color}18`,
                        border: `1px solid ${current.color}`,
                        color: current.color,
                        padding: '6px 16px',
                        borderRadius: 20,
                        cursor: 'pointer',
                        fontSize: '0.78rem',
                        letterSpacing: 1,
                        fontFamily: 'inherit',
                      }}
                    >
                      ▶ {obj.title}
                    </button>
                  ))}
                </div>
              )}
            </Motion.div>
          </AnimatePresence>
        </div>

        {/* Sağ ok */}
        <button onClick={() => go(1)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: index === scales.length - 1 ? 'rgba(255,255,255,0.15)' : '#fff', width: 56, height: 56, borderRadius: '50%', cursor: index === scales.length - 1 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ChevronRight size={28} />
        </button>
      </div>
    </Motion.div>
  );
};

export default ScaleViewer;
