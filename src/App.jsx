import React, { useState } from 'react';
import StarBackground from './components/StarBackground';
import CosmosGrid from './components/CosmosGrid';
// 'motion'ı 'Motion' (Büyük harf) olarak import ediyoruz ki ESLint sussun
import { motion as Motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100vw', backgroundColor: '#0d0d0f' }}>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <StarBackground />
      </div>

      <AnimatePresence>
        {!isStarted ? (
          /* GİRİŞ EKRANI (SPLASH SCREEN) */
          <Motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            style={{
              position: 'fixed', zIndex: 10, top: 0, left: 0, width: '100%', height: '100%',
              display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
              backgroundColor: '#0d0d0f'
            }}
          >
            <Motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              style={{ color: '#bdc3c7', fontWeight: '300', letterSpacing: '4px', marginBottom: '30px', textAlign: 'center', padding: '0 20px' }}
            >
              EVRENİN SESSİZ OLDUĞUNU MU DÜŞÜNÜYORSUNUZ?
            </Motion.h2>
            
            <Motion.button
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(241, 196, 15, 0.4)' }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsStarted(true)}
              style={{
                background: 'none', border: '1px solid #f1c40f', color: '#f1c40f',
                padding: '15px 40px', borderRadius: '30px', cursor: 'pointer',
                fontSize: '1.2rem', letterSpacing: '2px', fontFamily: 'inherit'
              }}
            >
              KOZMİK SENFONİYİ BAŞLAT
            </Motion.button>
          </Motion.div>
        ) : (
          /* ANA UYGULAMA EKRANI */
          <Motion.div
            key="main"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ position: 'relative', zIndex: 1 }}
          >
            <header style={{ textAlign: 'center', padding: '60px 0 40px 0' }}>
              <h1 style={{ color: '#f1c40f', fontSize: 'clamp(2rem, 5vw, 3.5rem)', margin: 0, fontWeight: 'normal', letterSpacing: '6px' }}>
                YILDIZLARIN SESİ
              </h1>
              <p style={{ color: '#bdc3c7', fontSize: '1.2rem', marginTop: '15px', opacity: 0.6, letterSpacing: '2px' }}>
                EVRENİN SESSİZ MÜZİĞİNİ DUYABİLİR MİYİZ?
              </p>
            </header>

            <CosmosGrid />

            {/* QR KOD ALANI */}
            <div style={{
              position: 'fixed', bottom: '30px', left: '30px', 
              display: 'flex', alignItems: 'center', gap: '15px',
              zIndex: 50, opacity: 0.7
            }}>
              <div className="glass" style={{ padding: '10px', background: '#fff', borderRadius: '10px' }}>
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=https://chandra.harvard.edu/sound/" 
                  alt="QR Code" 
                  style={{ width: '60px', height: '60px' }}
                />
              </div>
              <div style={{ color: '#fff', fontSize: '0.8rem', lineHeight: '1.2' }}>
                EVRENİN MÜZİĞİNİ<br /><b>YANINIZDA GÖTÜRÜN</b>
              </div>
            </div>

            <footer style={{ height: '80px' }}></footer>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;