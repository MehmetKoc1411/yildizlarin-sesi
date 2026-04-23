import React from 'react';
import { motion as Motion } from 'framer-motion';

const StarCard = ({ data, onCardClick }) => {
  return (
    <Motion.div
      // Kendi kendine yavaşça parlayıp sönme animasyonu
      animate={{ 
        boxShadow: ["0 8px 32px rgba(0,0,0,0.37)", "0 8px 40px rgba(241, 196, 15, 0.15)", "0 8px 32px rgba(0,0,0,0.37)"] 
      }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
      whileHover={{ scale: 1.05, border: '1px solid rgba(241, 196, 15, 0.4)' }}
      whileTap={{ scale: 0.95 }}
      className="glass"
      style={{
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        textAlign: 'center',
        height: '100%'
      }}
      onClick={() => onCardClick(data)}
    >
      <h3 style={{ margin: '0 0 10px 0', color: '#f1c40f', fontSize: '1.2rem' }}>{data.title}</h3>
      <span style={{ fontSize: '0.75rem', opacity: 0.6, letterSpacing: '2.5px', textTransform: 'uppercase' }}>
        {data.category}
      </span>
    </Motion.div>
  );
};

export default StarCard;