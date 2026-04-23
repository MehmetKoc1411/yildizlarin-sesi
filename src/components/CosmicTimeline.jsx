import React, { useRef, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { X } from 'lucide-react';
import { spaceData } from '../data';

const timelineEvents = [
  { id: 1, time: "13.8 Milyar Yıl Önce", title: "Büyük Patlama (Big Bang)", description: "Evren, sonsuz yoğunlukta ve sıcaklıkta tek bir noktadan başladı. Zaman, mekan ve tüm madde bu anda oluştu. Sıcaklık trilyon derecenin üzerindeydi.", color: "#f1c40f", relatedId: null, emoji: "💥" },
  { id: 2, time: "13.7 Milyar Yıl Önce", title: "Karanlık Çağ", description: "Evren soğudukça hidrojen ve helyum oluştu. Henüz hiç yıldız yoktu — her yer simsiyah ve sessizdi. Kozmik 'gece' 400 milyon yıl sürdü.", color: "#8e44ad", relatedId: null, emoji: "🌑" },
  { id: 3, time: "13.6 Milyar Yıl Önce", title: "İlk Yıldızların Doğuşu", description: "Dev hidrojen bulutları kütleçekimiyle çökerek evreni ilk kez aydınlatan yıldızları oluşturdu. Westerlund 2 gibi bölgeler, bu sürecin bugün hâlâ devam ettiğini gösteriyor.", color: "#e67e22", relatedId: 4, emoji: "⭐" },
  { id: 4, time: "13.3 Milyar Yıl Önce", title: "İlk Galaksilerin Oluşumu", description: "Yüz milyarlarca yıldız kütleçekimiyle bir araya gelerek ilk galaksileri oluşturdu. M51 Girdap Galaksisi ve AM 2026-424, bu birleşme sürecinin bugünkü örneklerini gösteriyor.", color: "#3498db", relatedId: 11, emoji: "🌀" },
  { id: 5, time: "4.6 Milyar Yıl Önce", title: "Güneş Sisteminin Doğuşu", description: "Yakınlarda patlayan bir süperovanın şok dalgası, bir gaz bulutunu sıkıştırarak Güneş'i ve sekiz gezegenimizi oluşturdu. Dünya da bu süreçte şekillendi.", color: "#f39c12", relatedId: null, emoji: "☀️" },
  { id: 6, time: "≈ 3.5 Milyar Yıl Önce", title: "Mermi Kümesi Çarpışması", description: "İki dev galaksi kümesi birbirinin içinden geçerek evrende görülen en büyük kozmik çarpışmalardan birini yaşadı. Bu olay karanlık maddenin varlığını kanıtladı.", color: "#2980b9", relatedId: 2, emoji: "💫" },
  { id: 7, time: "≈ 7.000 Yıl Önce", title: "Helis Bulutsusu'nun Oluşumu", description: "Güneş'e benzer bir yıldız ömrünü tamamlayarak dış katmanlarını uzaya fırlattı ve 'Tanrı'nın Gözü' olarak bilinen bu güzel yapıyı oluşturdu.", color: "#1abc9c", relatedId: 6, emoji: "👁️" },
  { id: 8, time: "MS 1054", title: "Yengeç Bulutsusu Patlaması", description: "Çin ve Arap astronomlar, gündüz bile görülen bu parlak patlamayı kayıt etti. Ortaya çıkan pulsarın kalbi bugün hâlâ saniyede 30 kez atıyor.", color: "#e74c3c", relatedId: 8, emoji: "🦀" },
  { id: 9, time: "1987", title: "Süpernova 1987A", description: "Büyük Macellan Bulutu'ndaki bu patlama, modern astronominin çıplak gözle gözlemlediği son büyük süpernovaydı. Dedektörler uzaydan gelen nötrinoları tespit etti.", color: "#e67e22", relatedId: 10, emoji: "🔭" },
  { id: 10, time: "2019", title: "Kara Deliğin İlk Fotoğrafı", description: "Event Horizon Telescope projesi, M87 galaksisindeki dev kara deliği insanlık tarihinde ilk kez fotoğrafladı. 6.5 milyar güneş kütlesindeki bu dev, artık gözlerimizle görünüyor.", color: "#c0392b", relatedId: 3, emoji: "📸" },
  { id: 11, time: "Bugün", title: "Evrenin Sesleri Keşfediliyor", description: "NASA ve Chandra X-Işını Gözlemevi, kozmik X-ışını ve radyo verilerini sesle buluşturan sonifikasyon çalışmalarını sürdürüyor. Bu uygulamada duyduğun her ses bu çalışmaların ürünüdür.", color: "#f1c40f", relatedId: 1, emoji: "🎵" },
];

const Card = ({ event, relatedObject, onSelectItem, onClose }) => (
  <div style={{
    width: '200px',
    background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${event.color}40`,
    borderRadius: '14px',
    padding: '14px',
    backdropFilter: 'blur(10px)',
  }}>
    <div style={{ fontSize: '1.3rem', marginBottom: '6px' }}>{event.emoji}</div>
    <div style={{ color: event.color, fontSize: '0.62rem', letterSpacing: '1.5px', marginBottom: '4px', textTransform: 'uppercase' }}>
      {event.time}
    </div>
    <h3 style={{ color: '#fff', fontSize: '0.85rem', margin: '0 0 6px 0', fontWeight: '500', lineHeight: '1.3' }}>
      {event.title}
    </h3>
    <p style={{ color: '#bdc3c7', fontSize: '0.75rem', lineHeight: '1.5', margin: 0 }}>
      {event.description}
    </p>
    {relatedObject && (
      <button
        onClick={() => { onSelectItem(relatedObject); onClose(); }}
        style={{
          marginTop: '10px',
          background: `${event.color}18`,
          border: `1px solid ${event.color}`,
          color: event.color,
          padding: '5px 12px',
          borderRadius: '20px',
          cursor: 'pointer',
          fontSize: '0.68rem',
          letterSpacing: '1px',
          fontFamily: 'inherit',
        }}
      >
        ▶ {relatedObject.title}
      </button>
    )}
  </div>
);

const CosmicTimeline = ({ onClose, onSelectItem }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      el.scrollLeft += e.deltaY + e.deltaX;
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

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
        overflow: 'hidden',
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'fixed', top: '30px', right: '40px',
          background: 'none', border: 'none', color: '#fff',
          cursor: 'pointer', zIndex: 3100,
        }}
      >
        <X size={36} />
      </button>

      {/* Başlık */}
      <Motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ textAlign: 'center', padding: '36px 0 16px', flexShrink: 0 }}
      >
        <h2 style={{ color: '#f1c40f', fontSize: '2rem', letterSpacing: '4px', fontWeight: 'normal', margin: 0 }}>
          KOZMİK ZAMAN ÇİZELGESİ
        </h2>
        <p style={{ color: '#bdc3c7', marginTop: '8px', opacity: 0.6, letterSpacing: '1px', margin: '8px 0 0' }}>
          Big Bang'den bugüne — 13.8 milyar yıllık evren tarihi
        </p>
      </Motion.div>

      {/* Yatay kaydırılabilir alan */}
      <div ref={scrollRef} style={{
        flex: 1,
        overflowX: 'auto',
        overflowY: 'hidden',
        scrollbarWidth: 'none',
        display: 'flex',
        alignItems: 'center',
        padding: '0 80px',
        cursor: 'grab',
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          position: 'relative',
          height: '500px',
          minWidth: 'max-content',
        }}>
          {/* Yatay çizgi */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(to right, rgba(241,196,15,0.05), #f1c40f 8%, #f1c40f 92%, rgba(241,196,15,0.05))',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }} />

          {timelineEvents.map((event, index) => {
            const isTop = index % 2 === 0;
            const relatedObject = event.relatedId ? spaceData.find(d => d.id === event.relatedId) : null;

            return (
              <Motion.div
                key={event.id}
                initial={{ opacity: 0, y: isTop ? -30 : 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: '220px',
                  flexShrink: 0,
                  marginRight: index < timelineEvents.length - 1 ? '10px' : 0,
                  height: '500px',
                }}
              >
                {/* Üst alan */}
                <div style={{
                  height: '230px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  paddingBottom: '14px',
                  width: '100%',
                  justifyContent: 'center',
                }}>
                  {isTop && (
                    <Card
                      event={event}
                      relatedObject={relatedObject}
                      onSelectItem={onSelectItem}
                      onClose={onClose}
                    />
                  )}
                </div>

                {/* Nokta */}
                <div style={{
                  width: '14px', height: '14px',
                  background: event.color,
                  borderRadius: '50%',
                  boxShadow: `0 0 14px ${event.color}`,
                  zIndex: 1,
                  flexShrink: 0,
                }} />

                {/* Alt alan */}
                <div style={{
                  height: '230px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  paddingTop: '14px',
                  width: '100%',
                  justifyContent: 'center',
                }}>
                  {!isTop && (
                    <Card
                      event={event}
                      relatedObject={relatedObject}
                      onSelectItem={onSelectItem}
                      onClose={onClose}
                    />
                  )}
                </div>
              </Motion.div>
            );
          })}
        </div>
      </div>

      {/* Kaydırma ipucu */}
      <div style={{
        textAlign: 'center',
        padding: '8px 0 18px',
        color: 'rgba(255,255,255,0.25)',
        fontSize: '0.72rem',
        letterSpacing: '3px',
        flexShrink: 0,
      }}>
        ← KAYDIRIN →
      </div>
    </Motion.div>
  );
};

export default CosmicTimeline;
