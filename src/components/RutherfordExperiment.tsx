import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Zap, Info, ShieldCheck, Flame } from 'lucide-react';

interface AlphaParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  history: { x: number; y: number }[];
  state: 'moving' | 'straight' | 'deflected' | 'bounced';
  color: string;
}

interface GoldNucleus {
  x: number;
  y: number;
  r: number;
  charge: number;
}

export const RutherfordExperiment: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [beamSpeed, setBeamSpeed] = useState<number>(4);
  const [emissionRate, setEmissionRate] = useState<number>(3); // particles per interval
  const [showNucleiZoom, setShowNucleiZoom] = useState<boolean>(true);

  // Statistics
  const [totalCount, setTotalCount] = useState<number>(0);
  const [straightCount, setStraightCount] = useState<number>(0);
  const [deflectedCount, setDeflectedCount] = useState<number>(0);
  const [bouncedCount, setBouncedCount] = useState<number>(0);

  const particlesRef = useRef<AlphaParticle[]>([]);
  const nucleiRef = useRef<GoldNucleus[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Initialize Gold Nuclei lattice
  const initGoldFoil = (width: number, height: number) => {
    const nuclei: GoldNucleus[] = [];
    const foilXStart = width * 0.45;
    const foilWidth = width * 0.12;
    const rows = 5;
    const cols = 2;

    const rowSpacing = height / (rows + 1);
    const colSpacing = foilWidth / cols;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        nuclei.push({
          x: foilXStart + c * colSpacing + (r % 2 === 1 ? colSpacing / 2 : 0),
          y: rowSpacing * (r + 1),
          r: 9, // tiny dense nucleus
          charge: 79 // Gold Z=79
        });
      }
    }
    nucleiRef.current = nuclei;
  };

  const handleReset = () => {
    particlesRef.current = [];
    setTotalCount(0);
    setStraightCount(0);
    setDeflectedCount(0);
    setBouncedCount(0);
  };

  const emitParticle = (height: number) => {
    // emit particle with slight random Y spread
    const y = 30 + Math.random() * (height - 60);
    particlesRef.current.push({
      x: 10,
      y: y,
      vx: beamSpeed,
      vy: 0,
      history: [{ x: 10, y: y }],
      state: 'moving',
      color: '#ef4444'
    });
    setTotalCount(prev => prev + 1);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI
    const width = canvas.parentElement?.clientWidth || 700;
    const height = 400;
    canvas.width = width;
    canvas.height = height;

    initGoldFoil(width, height);

    let frameCount = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Background
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Gold Foil zone (Lá vàng mỏng)
      const foilXStart = width * 0.42;
      const foilWidth = width * 0.18;
      
      // Foil glow
      ctx.fillStyle = 'rgba(234, 179, 8, 0.05)';
      ctx.fillRect(foilXStart, 20, foilWidth, height - 40);
      
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.3)';
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(foilXStart, 20, foilWidth, height - 40);
      ctx.setLineDash([]);

      // Label Foil
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('Lá Vàng Mỏng (Gold Foil)', foilXStart + 10, 36);

      // 2. Draw Atom boundaries (vỏ nguyên tử mờ) & Hạt nhân đậm đặc
      nucleiRef.current.forEach((n) => {
        // Atomic radius (large outer boundary, shows empty space)
        ctx.beginPath();
        ctx.arc(n.x, n.y, 36, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.04)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.15)';
        ctx.stroke();

        // Dense positive nucleus (Hạt nhân +79)
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.lineWidth = 1;

        // Plus symbol
        ctx.fillStyle = '#78350f';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', n.x, n.y);
      });

      // 3. Draw Emitter gun on the left
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, height / 2 - 25, 24, 50);
      ctx.strokeStyle = '#38bdf8';
      ctx.strokeRect(0, height / 2 - 25, 24, 50);
      
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(24, height / 2, 8, -Math.PI / 2, Math.PI / 2);
      ctx.fill();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Nguồn α', 30, height / 2 - 12);

      // 4. Update and draw Alpha Particles
      if (isRunning) {
        frameCount++;
        if (frameCount % Math.max(1, 12 - emissionRate * 2) === 0) {
          emitParticle(height);
        }
      }

      const activeParticles: AlphaParticle[] = [];

      particlesRef.current.forEach((p) => {
        if (isRunning) {
          // Physics: Check Coulomb repulsion with each nucleus
          nucleiRef.current.forEach((n) => {
            const dx = p.x - n.x;
            const dy = p.y - n.y;
            const distSq = dx * dx + dy * dy;
            const dist = Math.sqrt(distSq);

            if (dist < 80) {
              // Coulomb force F ~ q1*q2 / r^2
              const force = (1200 / (distSq + 20)) * 0.4;
              const fx = (dx / dist) * force;
              const fy = (dy / dist) * force;

              p.vx += fx;
              p.vy += fy;

              // If hits very close -> bounce back
              if (dist < n.r + 4 && p.state !== 'bounced') {
                p.vx = -Math.abs(p.vx) * 0.9;
                p.vy += (Math.random() - 0.5) * 4;
                p.state = 'bounced';
              } else if (dist < 40 && p.state === 'moving') {
                p.state = 'deflected';
              }
            }
          });

          p.x += p.vx;
          p.y += p.vy;

          if (frameCount % 2 === 0) {
            p.history.push({ x: p.x, y: p.y });
            if (p.history.length > 25) p.history.shift();
          }
        }

        // Draw particle tail / path
        if (p.history.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let i = 1; i < p.history.length; i++) {
            ctx.lineTo(p.history[i].x, p.history[i].y);
          }
          ctx.strokeStyle = p.state === 'bounced' ? '#ec4899' : p.state === 'deflected' ? '#f59e0b' : '#38bdf8';
          ctx.lineWidth = p.state === 'bounced' ? 2 : 1.5;
          ctx.stroke();
          ctx.lineWidth = 1;
        }

        // Draw particle head
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = p.state === 'bounced' ? '#f43f5e' : p.state === 'deflected' ? '#fbbf24' : '#67e8f9';
        ctx.fill();

        // Check if particle reached exit
        const isPastFoil = p.x > foilXStart + foilWidth + 40;
        const isBouncedLeft = p.x < foilXStart - 20 && p.vx < 0;

        if (isPastFoil && p.state === 'moving') {
          p.state = 'straight';
          setStraightCount(c => c + 1);
        } else if (isPastFoil && p.state === 'deflected') {
          setDeflectedCount(c => c + 1);
        } else if (isBouncedLeft && p.state === 'bounced') {
          setBouncedCount(c => c + 1);
        }

        // Keep in bounds
        if (p.x >= 0 && p.x <= width + 20 && p.y >= 0 && p.y <= height) {
          activeParticles.push(p);
        }
      });

      particlesRef.current = activeParticles;

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isRunning, beamSpeed, emissionRate]);

  const straightPct = totalCount > 0 ? ((straightCount / Math.max(1, totalCount)) * 100).toFixed(1) : '99.5';
  const deflectPct = totalCount > 0 ? ((deflectedCount / Math.max(1, totalCount)) * 100).toFixed(1) : '0.4';
  const bouncePct = totalCount > 0 ? ((bouncedCount / Math.max(1, totalCount)) * 100).toFixed(2) : '0.01';

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
      {/* Title & Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 text-xs font-bold uppercase">
              Thí nghiệm lịch sử 1911 • Rutherford
            </span>
            <span className="text-xs text-slate-500">Mô phỏng Hình 1.2 & 1.3 SGK</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Mô Phỏng Thí Nghiệm Bắn Phá Lá Vàng Bằng Hạt Alpha (α)
          </h3>
        </div>

        {/* Live Counters */}
        <div className="flex flex-wrap gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-mono flex items-center gap-1.5">
            <span className="text-slate-400">Tổng phát xạ:</span>
            <strong className="text-cyan-400 font-bold">{totalCount}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-900 font-mono">
            <span>Đi thẳng: </span>
            <strong className="font-bold">{straightCount} ({straightPct}%)</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-mono">
            <span>Lệch góc: </span>
            <strong className="font-bold">{deflectedCount} ({deflectPct}%)</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 font-mono">
            <span>Bật ngược: </span>
            <strong className="font-bold">{bouncedCount} ({bouncePct}%)</strong>
          </div>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative rounded-2xl overflow-hidden shadow-inner border border-slate-800 bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-80 sm:h-96 block" />
        
        {/* In-Canvas legend overlay */}
        <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl text-[11px] text-slate-300 border border-slate-700/60 space-y-1 shadow-lg pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span>Hạt α đi thẳng (rỗng)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>Hạt α lệch hướng (đẩy Coulomb)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>Hạt α bật lùi (đâm trúng hạt nhân)</span>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              isRunning 
                ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isRunning ? 'Tạm Dừng' : 'Tiếp Tục Bắn'}</span>
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 transition flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt Lại Bộ Đếm</span>
          </button>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-700 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="font-medium">Tần số bắn:</span>
            <input
              type="range"
              min="1"
              max="5"
              value={emissionRate}
              onChange={(e) => setEmissionRate(parseInt(e.target.value))}
              className="w-24 accent-blue-600"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="font-medium">Tốc độ chùm tia:</span>
            <input
              type="range"
              min="2"
              max="7"
              value={beamSpeed}
              onChange={(e) => setBeamSpeed(parseInt(e.target.value))}
              className="w-24 accent-blue-600"
            />
          </div>
        </div>
      </div>

      {/* Scientific Insights & Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200">
          <div className="text-xs font-bold text-cyan-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-cyan-700" /> 1. Hầu hết hạt α đi thẳng
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Chứng minh <strong>nguyên tử có cấu tạo RỖNG</strong>. Khoảng cách giữa các hạt nhân rất lớn so với kích thước hạt nhân, electron ở vỏ quá nhẹ để cản trở hạt α.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
          <div className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-700" /> 2. Một số ít bị lệch hướng
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Chứng minh <strong>hạt nhân mang điện tích DƯƠNG (+)</strong>. Khi hạt α (+2) bay sát hạt nhân (+Z), lực đẩy tĩnh điện Coulomb bẻ cong quỹ đạo bay.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
          <div className="text-xs font-bold text-rose-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-rose-700" /> 3. Một số rất ít bật ngược lại
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Chứng minh <strong>hạt nhân vô cùng nhỏ nhưng có mật độ đậm đặc và khối lượng rất lớn</strong> tập trung ở tâm, đủ sức đánh bật ngược hạt α.
          </p>
        </div>
      </div>
    </div>
  );
};
