import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Zap, Info, Compass } from 'lucide-react';

export const ThomsonExperiment: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [electricField, setElectricField] = useState<'off' | 'top-positive' | 'bottom-positive'>('top-positive');
  const [voltage, setVoltage] = useState<number>(50); // percentage
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.parentElement?.clientWidth || 700;
    const height = 360;
    canvas.width = width;
    canvas.height = height;

    let frame = 0;
    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Glass Tube Background
      ctx.fillStyle = '#060a12';
      ctx.fillRect(0, 0, width, height);

      const tubeX = 40;
      const tubeY = height / 2;
      const tubeW = width - 80;
      const tubeH = 160;

      // Draw Glass Tube Contour
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      // Narrow left neck, bulbous right end with fluorescent screen
      ctx.moveTo(tubeX, tubeY - 40);
      ctx.lineTo(tubeX + tubeW * 0.5, tubeY - 40);
      ctx.lineTo(tubeX + tubeW, tubeY - tubeH / 2);
      ctx.lineTo(tubeX + tubeW, tubeY + tubeH / 2);
      ctx.lineTo(tubeX + tubeW * 0.5, tubeY + 40);
      ctx.lineTo(tubeX, tubeY + 40);
      ctx.closePath();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      ctx.fill();
      ctx.stroke();

      // Draw Cathode (Cực âm -)
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(tubeX + 15, tubeY - 25, 8, 50);
      ctx.fillStyle = '#93c5fd';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Cực âm (-)', tubeX + 5, tubeY - 32);

      // Draw Anode (Cực dương + with slit hole)
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(tubeX + 90, tubeY - 35, 6, 25);
      ctx.fillRect(tubeX + 90, tubeY + 10, 6, 25);
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('Cực dương (+)', tubeX + 70, tubeY - 42);

      // Draw Deflection Electric Plates
      const plateX = tubeX + tubeW * 0.4;
      const plateW = 80;
      const plateTopY = tubeY - 35;
      const plateBottomY = tubeY + 35;

      // Top plate
      ctx.fillStyle = electricField === 'top-positive' ? '#ef4444' : electricField === 'bottom-positive' ? '#3b82f6' : '#64748b';
      ctx.fillRect(plateX, plateTopY, plateW, 6);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(electricField === 'top-positive' ? '(+)' : electricField === 'bottom-positive' ? '(-)' : '0V', plateX + 32, plateTopY - 6);

      // Bottom plate
      ctx.fillStyle = electricField === 'bottom-positive' ? '#ef4444' : electricField === 'top-positive' ? '#3b82f6' : '#64748b';
      ctx.fillRect(plateX, plateBottomY, plateW, 6);
      ctx.fillText(electricField === 'bottom-positive' ? '(+)' : electricField === 'top-positive' ? '(-)' : '0V', plateX + 32, plateBottomY + 18);

      // Draw Fluorescent Phosphor Screen on the right (Màn huỳnh quang)
      const screenX = tubeX + tubeW - 8;
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(screenX, tubeY - tubeH / 2 + 10);
      ctx.lineTo(screenX, tubeY + tubeH / 2 - 10);
      ctx.stroke();
      ctx.lineWidth = 1;

      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Màn Huỳnh Quang', screenX - 85, tubeY - tubeH / 2 + 25);

      // Calculate Beam Curve based on Electric Field & Voltage
      let deflectionFactor = 0;
      if (electricField === 'top-positive') {
        deflectionFactor = -0.0008 * (voltage / 50); // bend upwards
      } else if (electricField === 'bottom-positive') {
        deflectionFactor = 0.0008 * (voltage / 50); // bend downwards
      }

      if (isPlaying) {
        frame++;
      }

      // Draw Cathode Ray (Chùm tia electron)
      ctx.beginPath();
      ctx.moveTo(tubeX + 23, tubeY);
      ctx.lineTo(tubeX + 90, tubeY); // straight through anode slit

      // Through plates and into bulbous area
      const startDeflectX = tubeX + 90;
      const endX = screenX;
      let currentY = tubeY;
      let vy = 0;

      for (let x = startDeflectX; x <= endX; x += 4) {
        if (x >= plateX && x <= plateX + plateW) {
          vy += deflectionFactor * 4;
        }
        currentY += vy;
        ctx.lineTo(x, currentY);
      }

      // Glow effect for beam
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Core bright beam
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.shadowBlur = 0; // reset

      // Glowing spot on fluorescent screen
      ctx.beginPath();
      ctx.arc(screenX, currentY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#4ade80';
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Small animated electron particles along beam
      if (isPlaying) {
        for (let i = 0; i < 6; i++) {
          const t = ((frame * 2 + i * 40) % (endX - startDeflectX)) / (endX - startDeflectX);
          const px = startDeflectX + t * (endX - startDeflectX);
          
          let py = tubeY;
          let tempVy = 0;
          for (let sx = startDeflectX; sx <= px; sx += 4) {
            if (sx >= plateX && sx <= plateX + plateW) {
              tempVy += deflectionFactor * 4;
            }
            py += tempVy;
          }

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#e0f2fe';
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [electricField, voltage, isPlaying]);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-900 text-xs font-bold uppercase">
              Thí nghiệm lịch sử 1897 • J.J. Thomson
            </span>
            <span className="text-xs text-slate-500">Mô phỏng Hình 1.1 SGK</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Mô Phỏng Ống Phóng Điện Tia Âm Cực (Phát Hiện Hạt Electron)
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-900 border border-blue-200 font-semibold">
            Bản chất tia âm cực: Chùm hạt Electron ($e^-$)
          </span>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative rounded-2xl overflow-hidden shadow-inner border border-slate-800 bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-80 block" />
      </div>

      {/* Controls */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700">Điện trường bản cực:</span>
          <button
            onClick={() => setElectricField('top-positive')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              electricField === 'top-positive'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
            }`}
          >
            Bản trên (+) / Bản dưới (-)
          </button>
          <button
            onClick={() => setElectricField('bottom-positive')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              electricField === 'bottom-positive'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
            }`}
          >
            Bản dưới (+) / Bản trên (-)
          </button>
          <button
            onClick={() => setElectricField('off')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              electricField === 'off'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
            }`}
          >
            Tắt Điện Trường
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-slate-700">Cường độ điện trường:</span>
          <input
            type="range"
            min="10"
            max="100"
            value={voltage}
            onChange={(e) => setVoltage(parseInt(e.target.value))}
            className="w-28 accent-blue-600"
          />
          <span className="text-xs font-mono font-bold text-slate-900 w-8">{voltage}%</span>
        </div>
      </div>

      {/* Physics Takeaway */}
      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-slate-700 space-y-2">
        <div className="font-bold text-blue-950 flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-600" />
          <span>Giải thích hiện tượng theo SGK Hóa học 10 (Trang 13):</span>
        </div>
        <p className="leading-relaxed">
          Năm 1897, J. J. Thomson phóng điện qua không khí loãng và phát hiện chùm tia phát ra từ cực âm (tia âm cực). 
          Khi đặt thêm 2 tấm kim loại tích điện, chùm tia <strong>bị hút lệch về phía cực dương (+) của điện trường</strong>. 
          Điều này chứng tỏ chùm tia mang <strong>điện tích âm</strong> — và đó chính là dòng các hạt <strong>electron</strong>.
        </p>
      </div>
    </div>
  );
};
