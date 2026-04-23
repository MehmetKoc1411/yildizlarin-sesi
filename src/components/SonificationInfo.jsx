import React from 'react';
import { motion as Motion } from 'framer-motion';
import { X } from 'lucide-react';

const steps = [
  {
    step: "1",
    title: "Uzayda Ses Yoktur",
    description: "Ses, havadaki moleküllerin titreşmesiyle yayılır. Uzayda hava olmadığı için ses dalgaları iletilemez. Uzay gerçekten sessizdir.",
    icon: "🔇",
    color: "#e74c3c",
    detail: "Bununla birlikte uzay; radyo dalgaları, X-ışınları ve gaz titreşimleri gibi ses ile ilgili başka fenomenlerle doludur.",
  },
  {
    step: "2",
    title: "Teleskoplar Veri Toplar",
    description: "NASA'nın Chandra X-Işını Gözlemevi ve diğer uzay teleskopları, gözle görülemeyen X-ışını, radyo ve morötesi verileri kaydeder.",
    icon: "🔭",
    color: "#3498db",
    detail: "Bu veriler, uzaydaki nesnelerin parlaklığını, sıcaklığını ve yaydığı enerjinin miktarını rakamlarla ifade eder.",
  },
  {
    step: "3",
    title: "Veri → Ses: Sonifikasyon",
    description: "Bilim insanları bu sayısal verileri bir kurala göre ses frekanslarına çevirir. Kural basittir: daha parlak = daha tiz, daha karanlık = daha bas.",
    icon: "🎵",
    color: "#f1c40f",
    detail: "Bu yöntemin adı SONİFİKASYON'dur. Verilerden ses üretilerek hem bilim insanları hem de görme engelli bireyler evreni 'duyabilir'.",
  },
  {
    step: "4",
    title: "Evren Artık Konuşuyor",
    description: "Ortaya çıkan ses, o nesnenin gerçek verilerine dayalı bilimsel bir müziktir. Kulağınıza ulaşan ses, milyarlarca ışık yılı uzaktan gelen bir mesajdır.",
    icon: "🌌",
    color: "#2ecc71",
    detail: "Bu uygulamadaki her video, gerçek NASA ve Chandra verileriyle üretilmiş birer sonifikasyon örneğidir.",
  },
];

const SonificationInfo = ({ onClose }) => {
  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100vw', height: '100vh',
        backgroundColor: 'rgba(13, 13, 15, 0.98)',
        zIndex: 3000,
        backdropFilter: 'blur(20px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        overflowY: 'auto',
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: '30px', right: '40px',
          background: 'none', border: 'none',
          color: '#fff', cursor: 'pointer',
        }}
      >
        <X size={36} />
      </button>

      <div style={{ maxWidth: '920px', width: '100%' }}>
        <Motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={{ textAlign: 'center', marginBottom: '50px' }}
        >
          <h2 style={{
            color: '#f1c40f',
            fontSize: '2rem',
            letterSpacing: '4px',
            fontWeight: 'normal',
            margin: 0,
          }}>
            UZAYI NASIL DUYABİLİYORUZ?
          </h2>
          <p style={{
            color: '#bdc3c7',
            opacity: 0.65,
            marginTop: '12px',
            fontSize: '1.05rem',
            letterSpacing: '1px',
          }}>
            Sonifikasyon — Evrenin Verilerini Sese Çevirmek
          </p>
        </Motion.div>

        {/* Akış Oku */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '40px',
          flexWrap: 'wrap',
        }}>
          {['X-Işını Verisi', '→', 'Sayısal Veri', '→', 'Frekans Haritası', '→', 'Ses'].map((item, i) => (
            <span
              key={i}
              style={{
                color: item === '→' ? 'rgba(255,255,255,0.2)' : '#f1c40f',
                fontSize: item === '→' ? '1.4rem' : '0.75rem',
                letterSpacing: item === '→' ? 0 : '2px',
                opacity: item === '→' ? 1 : 0.8,
              }}
            >
              {item}
            </span>
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '22px',
        }}>
          {steps.map((s, i) => (
            <Motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${s.color}35`,
                borderRadius: '20px',
                padding: '28px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Büyük arka plan rakamı */}
              <div style={{
                position: 'absolute',
                top: '-8px', right: '10px',
                fontSize: '5.5rem',
                opacity: 0.06,
                lineHeight: 1,
                color: s.color,
                fontWeight: 'bold',
                pointerEvents: 'none',
              }}>
                {s.step}
              </div>

              <div style={{ fontSize: '2.4rem', marginBottom: '14px' }}>{s.icon}</div>
              <div style={{
                color: s.color,
                fontSize: '0.7rem',
                letterSpacing: '3px',
                marginBottom: '8px',
                textTransform: 'uppercase',
              }}>
                ADIM {s.step}
              </div>
              <h3 style={{
                color: '#fff',
                fontSize: '1.15rem',
                margin: '0 0 12px 0',
                fontWeight: '500',
              }}>
                {s.title}
              </h3>
              <p style={{
                color: '#bdc3c7',
                lineHeight: '1.7',
                margin: '0 0 16px 0',
                fontSize: '0.92rem',
              }}>
                {s.description}
              </p>
              <div style={{
                background: `${s.color}12`,
                borderLeft: `3px solid ${s.color}`,
                padding: '10px 14px',
                borderRadius: '0 10px 10px 0',
                fontSize: '0.83rem',
                color: '#bdc3c7',
                lineHeight: '1.55',
              }}>
                {s.detail}
              </div>
            </Motion.div>
          ))}
        </div>

        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{
            textAlign: 'center',
            marginTop: '40px',
            padding: '20px 30px',
            background: 'rgba(241,196,15,0.05)',
            border: '1px solid rgba(241,196,15,0.2)',
            borderRadius: '16px',
          }}
        >
          <p style={{ color: '#bdc3c7', fontSize: '0.9rem', margin: 0, lineHeight: '1.6' }}>
            Bu uygulamadaki sesler,{' '}
            <span style={{ color: '#f1c40f', fontWeight: 'bold' }}>NASA Chandra X-Işını Gözlemevi</span>
            {' '}tarafından gerçek astronomi verileriyle üretilmiştir.
            <br />
            Sonifikasyon hakkında daha fazla bilgi için QR kodu tarayın.
          </p>
        </Motion.div>
      </div>
    </Motion.div>
  );
};

export default SonificationInfo;
