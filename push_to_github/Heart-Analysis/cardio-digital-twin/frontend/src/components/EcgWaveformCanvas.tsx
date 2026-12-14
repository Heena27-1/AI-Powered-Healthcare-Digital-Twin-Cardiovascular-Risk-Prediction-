import React, { useEffect, useRef } from 'react';

interface Props {
  bpm?: number;
  height?: number;
  color?: string;
}

export function EcgWaveformCanvas({ bpm = 148, height = 80, color = '#00F0FF' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let step = 0;

    const width = canvas.width;
    const ch = canvas.height;
    const centerY = ch / 2;

    const points: number[] = new Array(width).fill(centerY);

    const render = () => {
      step = (step + 2) % width;

      // Generate realistic ECG P-Q-R-S-T wave pulse periodically
      const pulsePeriod = Math.floor(width / (bpm / 60) / 2);
      const isBeat = step % pulsePeriod < 25;
      const beatOffset = step % pulsePeriod;

      let val = centerY;
      if (isBeat) {
        if (beatOffset < 3) val = centerY - 4; // P wave
        else if (beatOffset < 6) val = centerY + 2;
        else if (beatOffset < 9) val = centerY + 8; // Q dip
        else if (beatOffset < 14) val = centerY - (ch * 0.42); // R peak!
        else if (beatOffset < 18) val = centerY + (ch * 0.28); // S dip
        else if (beatOffset < 23) val = centerY - 10; // T wave
      } else {
        // Subtle background noise
        val = centerY + (Math.random() - 0.5) * 3;
      }

      points[step] = val;

      // Clear canvas with translucent trail for scan effect
      ctx.fillStyle = 'rgba(5, 8, 20, 0.25)';
      ctx.fillRect(0, 0, width, ch);

      // Draw Grid Lines
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      const gridSpacing = 16;
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ch);
        ctx.stroke();
      }
      for (let y = 0; y < ch; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw ECG Waveform Line
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;

      for (let i = 0; i < width; i++) {
        if (i === 0) ctx.moveTo(i, points[i]);
        else ctx.lineTo(i, points[i]);
      }
      ctx.stroke();
      ctx.shadowBlur = 0; // Reset shadow

      // Draw Scanning Beam Head
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(step, points[step], 3, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [bpm, color]);

  return (
    <div className="w-full relative overflow-hidden rounded border border-[#00F0FF]/20 bg-[#050814]/80">
      <canvas
        ref={canvasRef}
        width={400}
        height={height}
        className="w-full h-full block"
      />
    </div>
  );
}
