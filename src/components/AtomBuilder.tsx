import React, { useState, useEffect, useRef } from 'react';
import { ELEMENTS_LIST } from '../data/elements';
import { Atom, Plus, Minus, RotateCcw, Info, Sparkles, Scale, Zap } from 'lucide-react';

export const AtomBuilder: React.FC = () => {
  const [selectedElementSymbol, setSelectedElementSymbol] = useState<string>('Al');
  const selectedElement = ELEMENTS_LIST.find(e => e.symbol === selectedElementSymbol) || ELEMENTS_LIST[9]; // Al default

  const [protons, setProtons] = useState<number>(selectedElement.z);
  const [neutrons, setNeutrons] = useState<number>(selectedElement.standardN);
  const [electrons, setElectrons] = useState<number>(selectedElement.z);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // When user picks an element preset
  const handleSelectElement = (symbol: string) => {
    setSelectedElementSymbol(symbol);
    const elem = ELEMENTS_LIST.find(e => e.symbol === symbol);
    if (elem) {
      setProtons(elem.z);
      setNeutrons(elem.standardN);
      setElectrons(elem.z);
    }
  };

  // Calculations
  const massNumberA = protons + neutrons;
  const netCharge = protons - electrons;
  
  // Mass in kg & amu
  const mProtonKg = 1.673e-27;
  const mNeutronKg = 1.675e-27;
  const mElectronKg = 9.109e-31;

  const nucleusMassKg = protons * mProtonKg + neutrons * mNeutronKg;
  const shellMassKg = electrons * mElectronKg;
  const totalMassKg = nucleusMassKg + shellMassKg;

  const nucleusMassAmu = protons * 1.0073 + neutrons * 1.0087;
  const shellMassAmu = electrons * 0.0005486;
  const totalMassAmu = nucleusMassAmu + shellMassAmu;

  const nucleusPct = totalMassKg > 0 ? (nucleusMassKg / totalMassKg) * 100 : 100;

  // Electron shells allocation (Bohr model: 2, 8, 18, 32...)
  const getShells = (numE: number) => {
    const capacities = [2, 8, 18, 32];
    const shells: number[] = [];
    let remaining = numE;

    for (const cap of capacities) {
      if (remaining <= 0) break;
      const count = Math.min(remaining, cap);
      shells.push(count);
      remaining -= count;
    }
    return shells;
  };

  const electronShells = getShells(electrons);

  // 2D Canvas rendering for atom model
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 380;
    const height = 380;
    canvas.width = width;
    canvas.height = height;

    let animId: number;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw Orbit Shells
      const baseRadius = 45;
      const shellGap = 32;

      electronShells.forEach((count, sIdx) => {
        const radius = baseRadius + sIdx * shellGap;

        // Orbit ring
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Orbit label (K, L, M, N)
        const shellNames = ['K (n=1)', 'L (n=2)', 'M (n=3)', 'N (n=4)'];
        ctx.fillStyle = '#64748b';
        ctx.font = '9px sans-serif';
        ctx.fillText(shellNames[sIdx] || `Lớp ${sIdx+1}`, centerX + radius - 15, centerY - 6);

        // Orbiting Electrons
        const speed = (0.015 / (sIdx + 1)) * (sIdx % 2 === 0 ? 1 : -1);
        const currentAngle = angle * speed;

        for (let i = 0; i < count; i++) {
          const theta = currentAngle + (i * 2 * Math.PI) / count;
          const ex = centerX + Math.cos(theta) * radius;
          const ey = centerY + Math.sin(theta) * radius;

          // Electron glow
          ctx.beginPath();
          ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.shadowColor = '#0284c7';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Minus sign
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('-', ex, ey);
        }
      });

      // Draw Nucleus (Cluster of Protons and Neutrons at center)
      const nucleusRadius = Math.min(28, 14 + Math.sqrt(protons + neutrons) * 2);

      // Nucleus boundary aura
      ctx.beginPath();
      ctx.arc(centerX, centerY, nucleusRadius + 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
      ctx.fill();

      // Core nucleus background
      ctx.beginPath();
      ctx.arc(centerX, centerY, nucleusRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();

      // Nucleus text summary
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${protons}p, ${neutrons}n`, centerX, centerY - 2);

      ctx.fillStyle = '#38bdf8';
      ctx.font = '10px sans-serif';
      ctx.fillText(`+${protons}`, centerX, centerY + 11);

      angle += 1;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [protons, neutrons, electrons, electronShells]);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-900 text-xs font-bold uppercase">
              Mô hình hóa học trực quan
            </span>
            <span className="text-xs text-slate-500">Mục "Em có thể" (Trang 16 SGK)</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Mô Hình Cấu Tạo Nguyên Tử 2D & Máy Tính Số Hạt
          </h3>
        </div>

        <button
          onClick={() => handleSelectElement(selectedElementSymbol)}
          className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Khôi phục nguyên tử chuẩn</span>
        </button>
      </div>

      {/* Preset Elements Chips */}
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
          Chọn nhanh nguyên tố trong chương trình Hóa 10:
        </label>
        <div className="flex flex-wrap gap-1.5">
          {ELEMENTS_LIST.map((el) => {
            const isSel = el.symbol === selectedElementSymbol;
            return (
              <button
                key={el.symbol}
                onClick={() => handleSelectElement(el.symbol)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  isSel
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span className="font-mono">{el.symbol}</span>
                <span className="text-[11px] opacity-75 font-normal">({el.vietnameseName})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main interactive grid: Left Canvas, Right Subatomic Controls & Live Math */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: 2D Canvas Visualization */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner">
          <canvas ref={canvasRef} className="w-[300px] h-[300px] sm:w-[340px] sm:h-[340px]" />
          
          <div className="mt-3 flex items-center justify-center gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Proton (+)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Neutron (0)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Electron (-)
            </span>
          </div>
        </div>

        {/* Right: Particle Controls & Real-time Properties */}
        <div className="lg:col-span-7 space-y-4">
          {/* Symbol Card Banner */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Atomic notation: ^A _Z Symbol */}
              <div className="w-14 h-14 rounded-xl bg-blue-900 text-white font-serif flex flex-col items-center justify-center shadow-md relative">
                <span className="text-[10px] absolute top-1 left-1.5 font-sans font-bold text-amber-300">
                  {massNumberA}
                </span>
                <span className="text-[10px] absolute bottom-1 left-1.5 font-sans font-bold text-cyan-300">
                  {protons}
                </span>
                <span className="text-xl font-bold font-sans ml-3">{selectedElement.symbol}</span>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-base">
                  {selectedElement.name} ({selectedElement.vietnameseName})
                </h4>
                <div className="text-xs text-slate-500">
                  Phân loại: {selectedElement.category} • Bán kính: {selectedElement.radiusPm} pm
                </div>
              </div>
            </div>

            {/* Charge State Pill */}
            <div className="text-right">
              <div className="text-[11px] text-slate-500 font-semibold">Trạng thái điện tích</div>
              <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                netCharge === 0
                  ? 'bg-emerald-100 text-emerald-800'
                  : netCharge > 0
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {netCharge === 0 ? 'Trung hòa về điện' : netCharge > 0 ? `Cation (+${netCharge})` : `Anion (${netCharge})`}
              </span>
            </div>
          </div>

          {/* Subatomic Particle Steppers */}
          <div className="grid grid-cols-3 gap-3">
            {/* Protons */}
            <div className="p-3 rounded-xl bg-red-50/70 border border-red-200 space-y-2">
              <div className="flex justify-between items-center text-xs text-red-900 font-bold">
                <span>Proton (Z)</span>
                <span className="text-base font-extrabold">{protons}</span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setProtons(Math.max(1, protons - 1))}
                  className="flex-1 py-1 rounded bg-white hover:bg-red-100 border border-red-300 text-red-700 text-xs font-bold transition cursor-pointer"
                >
                  -
                </button>
                <button
                  onClick={() => setProtons(protons + 1)}
                  className="flex-1 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Neutrons */}
            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
              <div className="flex justify-between items-center text-xs text-amber-900 font-bold">
                <span>Neutron (N)</span>
                <span className="text-base font-extrabold">{neutrons}</span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setNeutrons(Math.max(0, neutrons - 1))}
                  className="flex-1 py-1 rounded bg-white hover:bg-amber-100 border border-amber-300 text-amber-700 text-xs font-bold transition cursor-pointer"
                >
                  -
                </button>
                <button
                  onClick={() => setNeutrons(neutrons + 1)}
                  className="flex-1 py-1 rounded bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Electrons */}
            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
              <div className="flex justify-between items-center text-xs text-blue-900 font-bold">
                <span>Electron (e)</span>
                <span className="text-base font-extrabold">{electrons}</span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setElectrons(Math.max(0, electrons - 1))}
                  className="flex-1 py-1 rounded bg-white hover:bg-blue-100 border border-blue-300 text-blue-700 text-xs font-bold transition cursor-pointer"
                >
                  -
                </button>
                <button
                  onClick={() => setElectrons(electrons + 1)}
                  className="flex-1 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Mathematical & Physical Properties Box */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 font-medium">Số khối (A)</div>
                <div className="font-bold text-slate-900 text-sm">{massNumberA}</div>
                <div className="text-[10px] text-slate-400">A = Z + N</div>
              </div>

              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 font-medium">Điện tích hạt nhân</div>
                <div className="font-bold text-blue-600 text-sm">+{protons}</div>
                <div className="text-[10px] text-slate-400">q = +Z (e)</div>
              </div>

              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 font-medium">Khối lượng (amu)</div>
                <div className="font-bold text-emerald-700 text-sm">{totalMassAmu.toFixed(3)} amu</div>
                <div className="text-[10px] text-slate-400">≈ A = {massNumberA}</div>
              </div>

              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <div className="text-slate-500 font-medium">% Khối lượng hạt nhân</div>
                <div className="font-bold text-purple-700 text-sm">{nucleusPct.toFixed(3)}%</div>
                <div className="text-[10px] text-slate-400">Hạt nhân ≈ 100%</div>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 text-slate-700">
              <span className="font-semibold text-blue-950">Phân bố electron theo lớp: </span>
              {electronShells.map((count, idx) => (
                <span key={idx} className="font-mono font-bold text-blue-800 mr-2">
                  Lớp {idx + 1}: {count}e
                </span>
              ))}
            </div>
          </div>

          {/* Fun Fact */}
          {selectedElement.funFact && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Điểm đặc biệt:</strong> {selectedElement.funFact}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
