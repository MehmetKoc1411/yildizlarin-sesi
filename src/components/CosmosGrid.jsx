import React, { useState, useRef, useEffect, useCallback } from 'react';
import { spaceData } from '../data';
import StarCard from './StarCard';
import AudioVisualizer from './AudioVisualizer';
import StarMap3D from './StarMap3D';
import CosmicTimeline from './CosmicTimeline';
import SonificationInfo from './SonificationInfo';
import BackgroundMusic from './BackgroundMusic';
import ScaleViewer from './ScaleViewer';
import { X, Maximize2, Moon, Info, Trophy, Award, Calendar, Globe, Clock, Headphones, Volume2, VolumeX, Layers, Eye, EyeOff } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

// --- 1. KOZMİK SÖZLÜK ---
const cosmicDictionary = {
  "Kara Delik": "Işığın bile kaçamayacağı kadar güçlü bir kütleçekimine sahip, ömrünü tamamlamış dev yıldızların kalıntısı.",
  "Karanlık Madde": "Evrenin büyük kısmını oluşturan ama ışık yaymadığı için görülemeyen, varlığı sadece kütleçekimiyle anlaşılan gizemli madde.",
  "Pulsar": "Kendi ekseni etrafında çok hızlı dönen ve etrafa düzenli radyo dalgaları yayan son derece yoğun nötron yıldızı.",
  "Kütleçekimsel Mercekleme": "Devasa gök cisimlerinin, arkalarındaki ışığı bir büyüteç gibi bükerek görüntüleri büyütmesi olayı.",
  "Süpernova": "Ömrü biten dev bir yıldızın muazzam bir enerjiyle patlayarak evrene elementler saçması olayı.",
  "Beyaz Cüce": "Güneş benzeri bir yıldızın yakıtı bitince büzüşerek oluşturduğu, dünya boyutunda ama çok yoğun sıcak çekirdek.",
  "Olay Ufku": "Bir kara deliğin çevresindeki, geçildikten sonra geri dönüşün imkansız olduğu o kritik sınır çizgisi.",
  "X-ışını": "Gözle görülmeyen ama çok yüksek enerji taşıyan, uzaydaki en sıcak ve en aktif bölgeleri görmemizi sağlayan ışık türü."
};

// --- 2. BİLGİ TESTİ SORULARI ---
const quizQuestions = [
  { question: "Gökyüzünde 1054 yılında aniden parlayan ve gündüz bile görülen olay hangisidir?", options: ["Kara Delik", "Süpernova Patlaması", "Ay Tutulması", "Kuyruklu Yıldız"], answer: "Süpernova Patlaması" },
  { question: "Işığın bile kaçamadığı, uzay-zamanı büken devasa kütleli kozmik yapı nedir?", options: ["Beyaz Cüce", "Nebula", "Kara Delik", "Galaksi"], answer: "Kara Delik" },
  { question: "Saniyede 30 kez dönerek etrafa ritmik radyo dalgaları yayan nötron yıldızına ne denir?", options: ["Pulsar", "Güneş", "Gezegen", "Asteroit"], answer: "Pulsar" },
  { question: "Evrenin %85'ini oluşturan ama göremediğimiz gizemli maddeye ne ad verilir?", options: ["Yıldız Tozu", "Karanlık Madde", "Kozmik Gaz", "Nebula"], answer: "Karanlık Madde" },
  { question: "Yeni yıldızların doğduğu, gaz ve tozdan oluşan devasa 'uzay kreşlerine' ne denir?", options: ["Kara Delik", "Pulsar", "Nebula (Bulutsu)", "Galaksi Merkezi"], answer: "Nebula (Bulutsu)" },
  { question: "Samanyolu Galaksisi'nin çapı yaklaşık ne kadardır?", options: ["1.000 ışık yılı", "100.000 ışık yılı", "10 milyon ışık yılı", "93 milyar ışık yılı"], answer: "100.000 ışık yılı" },
  { question: "Güneş, Samanyolu'nun merkezinden ne kadar uzaktadır?", options: ["2.600 ışık yılı", "260.000 ışık yılı", "26.000 ışık yılı", "2,6 milyon ışık yılı"], answer: "26.000 ışık yılı" },
  { question: "Işık, Güneş'ten Plüton'a kaç saatte ulaşır?", options: ["30 dakika", "5,5 saat", "24 saat", "5,5 gün"], answer: "5,5 saat" },
  { question: "Andromeda galaksisi ile Samanyolu'nun çarpışması ne zaman beklenmektedir?", options: ["45 milyon yıl içinde", "450 milyon yıl içinde", "4,5 milyar yıl içinde", "45 milyar yıl içinde"], answer: "4,5 milyar yıl içinde" },
  { question: "Gözlemlenebilir Evren'de kaç galaksi bulunduğu tahmin edilmektedir?", options: ["200 milyon", "2 milyar", "200 milyar", "2 trilyon"], answer: "2 trilyon" },
  { question: "Büyük Patlama (Big Bang) kaç milyar yıl önce gerçekleşti?", options: ["4,6 milyar yıl önce", "10 milyar yıl önce", "13,8 milyar yıl önce", "20 milyar yıl önce"], answer: "13,8 milyar yıl önce" },
  { question: "Kozmik 'Karanlık Çağ', evrenin ilk yıldızları oluşana kadar yaklaşık kaç milyon yıl sürdü?", options: ["40 milyon yıl", "100 milyon yıl", "400 milyon yıl", "1 milyar yıl"], answer: "400 milyon yıl" },
  { question: "Helis Bulutsusu hangi lakabıyla bilinmektedir?", options: ["Şeytanın Gözü", "Tanrı'nın Gözü", "Evrenin Gözü", "Yıldızın Gözü"], answer: "Tanrı'nın Gözü" },
  { question: "İnsanlık tarihinde bir kara deliğin ilk fotoğrafı hangi yıl çekildi?", options: ["2012", "2015", "2019", "2022"], answer: "2019" },
  { question: "Mermi Kümesi Çarpışması hangi kozmik varlığın varlığını kanıtlamıştır?", options: ["Karanlık Enerji", "Karanlık Madde", "Anti-Madde", "Nötrino"], answer: "Karanlık Madde" }
];

const CosmosGrid = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isSilenceMode, setIsSilenceMode] = useState(false);
  const [activeTerm, setActiveTerm] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [showTimeline, setShowTimeline] = useState(false);
  const [showSonificationInfo, setShowSonificationInfo] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [showScaleViewer, setShowScaleViewer] = useState(false);
  const [darkMatterMode, setDarkMatterMode] = useState(false);

  const videoRef = useRef(null);

  const currentIndex = selectedItem ? spaceData.findIndex(d => d.id === selectedItem.id) : -1;

  const navigate = useCallback((item) => setSelectedItem(item), []);
  const closeModal = useCallback(() => setSelectedItem(null), []);

  useEffect(() => {
    if (!selectedItem) return;
    const idx = spaceData.findIndex(d => d.id === selectedItem.id);
    const onKey = (e) => {
      if (e.key === 'ArrowRight' && idx < spaceData.length - 1) navigate(spaceData[idx + 1]);
      if (e.key === 'ArrowLeft'  && idx > 0)                    navigate(spaceData[idx - 1]);
      if (e.key === 'Escape')                                    closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem, navigate, closeModal]);

  const startQuiz = () => {
    const shuffled = [...quizQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5)
      .map(q => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5)
      }));
    setShuffledQuestions(shuffled);
    setCurrentQuestion(0);
    setScore(0);
    setQuizFinished(false);
    setShowQuiz(true);
  };

  const handleOptionClick = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === shuffledQuestions[currentQuestion].answer) setScore(score + 1);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentQuestion + 1 < shuffledQuestions.length) setCurrentQuestion(currentQuestion + 1);
    else setQuizFinished(true);
  };

  const resetQuiz = () => {
    setShowQuiz(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  };

  const renderInteractiveText = (text) => {
    if (!text) return "";
    const words = Object.keys(cosmicDictionary);
    const regex = new RegExp(`(${words.join('|')})`, 'gi');
    return text.split(regex).map((part, index) => {
      const match = words.find(w => w.toLowerCase() === part.toLowerCase());
      return match ? (
        <span key={index} className="dictionary-link" onClick={() => setActiveTerm({ name: match, definition: cosmicDictionary[match] })}>{part}</span>
      ) : part;
    });
  };

  return (
    <div style={{ padding: '0 40px', height: 'auto', position: 'relative' }}>

      {/* ARKA PLAN MÜZİĞİ */}
      <BackgroundMusic isActive={!selectedItem && !isSilenceMode} isMuted={isMusicMuted} />

      {/* KONTROL BUTONLARI */}
      <div style={{ position: 'fixed', bottom: '30px', right: '30px', display: 'flex', gap: '12px', zIndex: 100, flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '220px' }}>
        <button onClick={() => setDarkMatterMode(m => !m)} title={darkMatterMode ? 'Karanlık Maddeyi Geri Getir' : 'Karanlık Maddeyi Kaldır'} style={{ background: darkMatterMode ? 'rgba(142,68,173,0.4)' : 'rgba(142,68,173,0.15)', border: `1px solid ${darkMatterMode ? '#8e44ad' : 'rgba(142,68,173,0.5)'}`, color: darkMatterMode ? '#d7bde2' : 'rgba(215,189,226,0.6)', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}>{darkMatterMode ? <EyeOff size={20} /> : <Eye size={20} />}</button>
        <button onClick={() => setShowScaleViewer(true)} title="Evrenin Boyutunu Hisset" style={{ background: 'rgba(241,196,15,0.1)', border: '1px solid rgba(241,196,15,0.4)', color: 'rgba(241,196,15,0.7)', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}><Layers size={20} /></button>
        <button onClick={() => setIsMusicMuted(m => !m)} title={isMusicMuted ? 'Müziği Aç' : 'Müziği Kapat'} style={{ background: isMusicMuted ? 'rgba(255,255,255,0.05)' : 'rgba(26,188,156,0.2)', border: `1px solid ${isMusicMuted ? 'rgba(255,255,255,0.2)' : '#1abc9c'}`, color: isMusicMuted ? 'rgba(255,255,255,0.3)' : '#1abc9c', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}>{isMusicMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
        <button onClick={() => setShowSonificationInfo(true)} title="Uzayı Nasıl Duyabiliriz?" style={{ background: 'rgba(52,152,219,0.2)', border: '1px solid #3498db', color: '#3498db', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}><Headphones size={20} /></button>
        <button onClick={() => setShowTimeline(true)} title="Kozmik Zaman Çizelgesi" style={{ background: 'rgba(155,89,182,0.2)', border: '1px solid #9b59b6', color: '#9b59b6', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}><Clock size={20} /></button>
        <button onClick={() => setViewMode(v => v === 'grid' ? '3d' : 'grid')} title={viewMode === 'grid' ? '3D Yıldız Haritası' : 'Grid Görünümü'} style={{ background: viewMode === '3d' ? 'rgba(46,204,113,0.3)' : 'rgba(46,204,113,0.1)', border: '1px solid #2ecc71', color: '#2ecc71', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}><Globe size={20} /></button>
        <button onClick={startQuiz} title="Yıldız Kaşifi Testi" style={{ background: 'rgba(241, 196, 15, 0.2)', border: '1px solid #f1c40f', color: '#f1c40f', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}><Trophy size={20} /></button>
        <button onClick={() => setIsSilenceMode(true)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}><Moon size={20} /></button>
        <button onClick={toggleFullScreen} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '50%', cursor: 'pointer' }}><Maximize2 size={20} /></button>
      </div>

      {/* 3D YILDIZ HARİTASI */}
      <AnimatePresence>
        {viewMode === '3d' && (
          <Motion.div
            key="starmap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 500 }}
          >
            <StarMap3D onSelectItem={(item) => { setSelectedItem(item); setViewMode('grid'); }} />
            <button
              onClick={() => setViewMode('grid')}
              style={{
                position: 'absolute', top: '30px', left: '40px',
                background: 'rgba(13,13,15,0.8)', border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff', padding: '10px 20px', borderRadius: '25px',
                cursor: 'pointer', fontSize: '0.85rem', letterSpacing: '1px',
                backdropFilter: 'blur(10px)',
              }}
            >
              ← Grid'e Dön
            </button>
            <div style={{
              position: 'absolute', top: '36px', left: '50%', transform: 'translateX(-50%)',
              color: '#f1c40f', fontSize: '1rem', letterSpacing: '4px', fontWeight: 'normal',
              pointerEvents: 'none',
            }}>
              3D YILDIZ HARİTASI
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* GRID GÖRÜNÜMÜ */}
      {viewMode === 'grid' && (
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gridAutoRows: '220px', gap: '25px', maxWidth: '1400px', margin: '0 auto', filter: darkMatterMode ? 'brightness(0.06) grayscale(0.8)' : 'none', transition: 'filter 0.8s ease', pointerEvents: darkMatterMode ? 'none' : 'auto' }}>
            {spaceData.map(item => <StarCard key={item.id} data={item} onCardClick={setSelectedItem} />)}
          </div>
          {/* KARANLIK MADDE AÇIKLAMA OVERLAY */}
          <AnimatePresence>
            {darkMatterMode && (
              <Motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                style={{ position: 'fixed', top: '100px', left: '50%', transform: 'translateX(-50%)', zIndex: 90, textAlign: 'center', pointerEvents: 'none' }}
              >
                <div style={{ background: 'rgba(142,68,173,0.15)', border: '1px solid rgba(142,68,173,0.5)', borderRadius: '16px', padding: '16px 32px', backdropFilter: 'blur(10px)' }}>
                  <p style={{ color: '#d7bde2', margin: 0, fontSize: '1rem', letterSpacing: '1px' }}>
                    🌑 Karanlık Madde olmadan — evrenin yalnızca <strong style={{ color: '#8e44ad' }}>%5</strong>'i görünür
                  </p>
                  <p style={{ color: 'rgba(215,189,226,0.5)', margin: '6px 0 0', fontSize: '0.78rem', letterSpacing: '2px' }}>
                    KARANLIK MADDE MOD AKTİF · TEKRAR BASMAK İÇİN GÖZ İKONUNA TIKLAYINf
                  </p>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* VİDEO MODALI */}
      <AnimatePresence>
        {selectedItem && (
          <Motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(13, 13, 15, 0.99)', zIndex: 2000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(20px)' }}
          >
            {/* Kapat */}
            <button onClick={closeModal} style={{ position: 'absolute', top: '40px', right: '40px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer', zIndex: 2100 }}><X size={40} /></button>

            {/* Nesne sayacı */}
            <div style={{ position: 'absolute', top: '44px', left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', letterSpacing: '3px', zIndex: 2100 }}>
              {currentIndex + 1} / {spaceData.length}
            </div>

            {/* Önceki */}
            <button
              onClick={() => currentIndex > 0 && navigate(spaceData[currentIndex - 1])}
              style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.2)', color: currentIndex === 0 ? 'rgba(255,255,255,0.15)' : '#fff', width: '56px', height: '56px', borderRadius: '50%', cursor: currentIndex === 0 ? 'default' : 'pointer', fontSize: '1.5rem', zIndex: 2100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >‹</button>

            {/* Sonraki */}
            <button
              onClick={() => currentIndex < spaceData.length - 1 && navigate(spaceData[currentIndex + 1])}
              style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.2)', color: currentIndex === spaceData.length - 1 ? 'rgba(255,255,255,0.15)' : '#fff', width: '56px', height: '56px', borderRadius: '50%', cursor: currentIndex === spaceData.length - 1 ? 'default' : 'pointer', fontSize: '1.5rem', zIndex: 2100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >›</button>

            <div style={{ display: 'flex', width: '85%', height: '80%', gap: '50px' }}>
              <div style={{ flex: 2, background: '#000', borderRadius: '25px', overflow: 'hidden', boxShadow: '0 0 60px rgba(0,0,0,0.5)' }}>
                <video ref={videoRef} key={selectedItem.videoUrl} controls autoPlay preload="auto" style={{ width: '100%', height: '100%', objectFit: 'contain' }}><source src={selectedItem.videoUrl} type="video/mp4" /></video>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 style={{ color: '#f1c40f', fontSize: '2.2rem', marginBottom: '10px', borderBottom: '1px solid rgba(241,196,15,0.2)', paddingBottom: '15px' }}>{selectedItem.title}</h2>
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '0.8rem', color: '#f1c40f', letterSpacing: '2px', marginBottom: '5px' }}>CANLI FREKANS ANALİZİ</p>
                  <AudioVisualizer key={selectedItem.videoUrl} videoRef={videoRef} />
                </div>
                <p style={{ fontSize: '1.1rem', color: '#bdc3c7', lineHeight: '1.6' }}>{renderInteractiveText(selectedItem.description)}</p>
                <div className="glass" style={{ padding: '20px', marginTop: '20px', borderLeft: '5px solid #f1c40f' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#fff', letterSpacing: '1px', fontSize: '0.8rem' }}>BİLİMSEL ANALİZ (TERİMLERE DOKUNUN)</h4>
                  <p style={{ fontSize: '0.9rem', fontStyle: 'italic', lineHeight: '1.5', opacity: 0.8 }}>{renderInteractiveText(selectedItem.scientificData)}</p>
                </div>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* SÖZLÜK MODAL */}
      <AnimatePresence>
        {activeTerm && (
          <Motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} style={{ position: 'fixed', top: '30%', left: '50%', x: '-50%', zIndex: 3000, width: '400px' }}>
            <div className="glass" style={{ padding: '30px', border: '1px solid #f1c40f', textAlign: 'center' }}>
              <Info size={32} color="#f1c40f" style={{ marginBottom: '15px', margin: '0 auto' }} />
              <h3 style={{ color: '#f1c40f', margin: '15px 0', fontSize: '1.6rem' }}>{activeTerm.name}</h3>
              <p style={{ color: '#fff', lineHeight: '1.6' }}>{activeTerm.definition}</p>
              <button onClick={() => setActiveTerm(null)} style={{ marginTop: '25px', background: '#f1c40f', color: '#0d0d0f', border: 'none', padding: '10px 25px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>Anladım</button>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* QUIZ VE SERTİFİKA MODAL */}
      <AnimatePresence>
        {showQuiz && shuffledQuestions.length > 0 && (
          <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(13, 13, 15, 0.98)', zIndex: 4000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(25px)' }}>
            {!quizFinished ? (
              <div className="glass" style={{ width: '550px', padding: '40px', textAlign: 'center', border: '1px solid #f1c40f', position: 'relative' }}>
                <button onClick={resetQuiz} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={24} /></button>
                <Trophy color="#f1c40f" size={48} style={{ marginBottom: '20px', margin: '0 auto' }} />
                <p style={{ color: '#f1c40f', letterSpacing: '2px', fontSize: '0.8rem' }}>SORU {currentQuestion + 1} / {shuffledQuestions.length}</p>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', margin: '20px 0', lineHeight: '1.4' }}>{shuffledQuestions[currentQuestion].question}</h3>
                <div style={{ display: 'grid', gap: '12px' }}>
                  {shuffledQuestions[currentQuestion].options.map((opt, i) => {
                    let bStyle = { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#bdc3c7' };
                    if (isAnswered) {
                      if (opt === shuffledQuestions[currentQuestion].answer) bStyle = { background: 'rgba(46, 204, 113, 0.2)', border: '1px solid #2ecc71', color: '#2ecc71' };
                      else if (opt === selectedOption) bStyle = { background: 'rgba(231, 76, 60, 0.2)', border: '1px solid #e74c3c', color: '#e74c3c' };
                    }
                    return <button key={i} onClick={() => handleOptionClick(opt)} disabled={isAnswered} style={{ ...bStyle, padding: '15px', borderRadius: '10px', cursor: isAnswered ? 'default' : 'pointer', transition: '0.3s' }}>{opt}</button>
                  })}
                </div>
                {isAnswered && (
                  <Motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onClick={handleNextQuestion} style={{ marginTop: '25px', background: '#f1c40f', color: '#0d0d0f', border: 'none', padding: '12px 30px', borderRadius: '25px', fontWeight: 'bold', cursor: 'pointer' }}>
                    {currentQuestion + 1 === shuffledQuestions.length ? "Sonucu Gör" : "Sonraki Soru"}
                  </Motion.button>
                )}
              </div>
            ) : (
              <Motion.div initial={{ scale: 0.8, rotateY: 90 }} animate={{ scale: 1, rotateY: 0 }} transition={{ duration: 0.8 }} style={{ width: '800px', background: '#fff', padding: '40px', border: '15px double #f1c40f', position: 'relative', color: '#1a1a1a', textAlign: 'center', fontFamily: 'serif' }}>
                {/* --- SERTİFİKA KAPATMA DÜĞMESİ --- */}
                <button onClick={resetQuiz} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: '#1a1a1a', cursor: 'pointer', zIndex: 10 }}><X size={30} /></button>
                
                <div style={{ border: '2px solid #f1c40f', padding: '30px' }}>
                  <Award size={70} color="#f1c40f" style={{ margin: '0 auto 10px' }} />
                  <h1 style={{ fontSize: '3rem', margin: '10px 0', color: '#0d0d0f' }}>SERTİFİKA</h1>
                  <p style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '4px' }}>Kozmik Kaşif Ünvanı</p>
                  <div style={{ margin: '40px 0' }}>
                    <p style={{ fontSize: '1.4rem', fontStyle: 'italic' }}>Bu belge, evrenin derinliklerinden gelen sesleri keşfeden,</p>
                    <h2 style={{ fontSize: '2.5rem', borderBottom: '2px solid #1a1a1a', display: 'inline-block', padding: '0 30px', margin: '10px 0' }}>Yıldız Kaşifi</h2>
                    <p style={{ fontSize: '1.1rem', marginTop: '10px' }}>ünvanını almaya hak kazanan cesur kaşife, Yıldız Kaşifi Testi'nde gösterdiği</p>
                    <h3 style={{ fontSize: '1.6rem', color: '#f1c40f' }}>{shuffledQuestions.length} Üzerinden {score} Başarı Skoru</h3>
                    <p style={{ fontSize: '1.1rem' }}>ile takdim edilmiştir.</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginTop: '50px' }}>
                    <div><Calendar size={20} /><p>{new Date().toLocaleDateString('tr-TR')}</p><div style={{ width: '100px', borderTop: '1px solid #1a1a1a', margin: '0 auto' }}>Tarih</div></div>
                    <div><p style={{ fontWeight: 'bold' }}>Yıldızların Sesi</p><div style={{ width: '150px', borderTop: '1px solid #1a1a1a', margin: '0 auto' }}>Proje İmzası</div></div>
                  </div>
                </div>
              </Motion.div>
            )}
          </Motion.div>
        )}
      </AnimatePresence>

      {/* EVREN BOYUT GÖRÜNTÜLEYİCİ */}
      <AnimatePresence>
        {showScaleViewer && (
          <ScaleViewer
            onClose={() => setShowScaleViewer(false)}
            onSelectItem={setSelectedItem}
          />
        )}
      </AnimatePresence>

      {/* KOZMİK ZAMAN ÇİZELGESİ */}
      <AnimatePresence>
        {showTimeline && (
          <CosmicTimeline
            onClose={() => setShowTimeline(false)}
            onSelectItem={setSelectedItem}
          />
        )}
      </AnimatePresence>

      {/* SONİFİKASYON BİLGİ */}
      <AnimatePresence>
        {showSonificationInfo && (
          <SonificationInfo onClose={() => setShowSonificationInfo(false)} />
        )}
      </AnimatePresence>

      {/* SESSİZLİĞE DÖN OVERLAY */}
      <AnimatePresence>
        {isSilenceMode && (
          <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: '#0d0d0f', zIndex: 5000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <Motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ color: '#bdc3c7', fontSize: '1.5rem', textAlign: 'center', maxWidth: '600px', fontStyle: 'italic' }}>"Gördüğümüz her şey, evrenin sadece %5'i. Geri kalanı derin bir sessizlik ve karanlık madde."</Motion.p>
            <button onClick={() => setIsSilenceMode(false)} style={{ marginTop: '40px', background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.5)', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer' }}>Işığa Geri Dön</button>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CosmosGrid;