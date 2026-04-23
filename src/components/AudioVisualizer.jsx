import React, { useEffect, useRef } from 'react';

const AudioVisualizer = ({ videoRef }) => {
  const canvasRef = useRef(null);
  const audioContextRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;

    const startVisualizer = () => {
      if (!audioContextRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioContextRef.current = new AudioContext();

        const source = audioContextRef.current.createMediaElementSource(videoRef.current);
        const analyser = audioContextRef.current.createAnalyser();

        source.connect(analyser);
        analyser.connect(audioContextRef.current.destination);

        analyser.fftSize = 64;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const canvas = canvasRef.current;
        const canvasCtx = canvas.getContext('2d');

        const draw = () => {
          if (!canvasCtx) return;
          requestAnimationFrame(draw);
          analyser.getByteFrequencyData(dataArray);

          canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
          const barWidth = (canvas.width / bufferLength) * 2.5;
          let x = 0;
          for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * canvas.height;
            canvasCtx.fillStyle = `rgba(241, 196, 15, ${barHeight / canvas.height + 0.3})`;
            canvasCtx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
            x += barWidth + 2;
          }
        };
        draw();
      }

      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
    };

    const video = videoRef.current;
    video.addEventListener('play', startVisualizer);

    return () => {
      video.removeEventListener('play', startVisualizer);
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, [videoRef]);

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={100}
      style={{ width: '100%', height: '80px', marginTop: '10px' }}
    />
  );
};

export default AudioVisualizer;
