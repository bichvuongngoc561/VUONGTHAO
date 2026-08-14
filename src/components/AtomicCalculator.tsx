import React, { useState } from 'react';
import { Calculator, ArrowRightLeft, Scale, Maximize2, Sparkles, Layers, Check } from 'lucide-react';

export const AtomicCalculator: React.FC = () => {
  // Unit conversion: Length
  const [lengthVal, setLengthVal] = useState<number>(53); // pm (Hydrogen radius default)
  const [lengthUnit, setLengthUnit] = useState<'pm' | 'angstrom' | 'nm' | 'm'>('pm');

  // Convert to meters
  const getLengthInMeters = (val: number, unit: string) => {
    switch (unit) {
      case 'pm': return val * 1e-12;
      case 'angstrom': return val * 1e-10;
      case 'nm': return val * 1e-9;
      case 'm': return val;
      default: return val * 1e-12;
    }
  };

  const meters = getLengthInMeters(lengthVal, lengthUnit);
  const inPm = meters / 1e-12;
  const inAngstrom = meters / 1e-10;
  const inNm = meters / 1e-9;

  // Mass conversion
  const [massVal, setMassVal] = useState<number>(1); // amu default
  const [massUnit, setMassUnit] = useState<'amu' | 'kg' | 'g'>('amu');

  const getMassInKg = (val: number, unit: string) => {
    switch (unit) {
      case 'amu': return val * 1.661e-27;
      case 'kg': return val;
      case 'g': return val * 1e-3;
      default: return val * 1.661e-27;
    }
  };

  const massKg = getMassInKg(massVal, massUnit);
  const massAmu = massKg / 1.661e-27;
  const massG = massKg * 1000;

  // Formula solver: A = Z + N
  const [solverZ, setSolverZ] = useState<number>(13); // Aluminium
  const [solverA, setSolverA] = useState<number>(27);
  const [solverN, setSolverN] = useState<number>(14);
  const [activeMode, setActiveMode] = useState<'calcN' | 'calcA' | 'calcZ'>('calcN');

  return (
    <div className="space-y-8 pb-12">
      {/* Title */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-xl border border-blue-800/40">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2 border border-cyan-400/30">
          <Calculator className="w-3.5 h-3.5" /> Công Cụ Tiện Ích Hóa Học 10
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold">
          Máy Tính Hạt Nguyên Tử & Đổi Đơn Vị Đo Lường
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm mt-1">
          Chuyển đổi tức thì giữa các đơn vị độ dài siêu vi (pm, Å, nm, m) và khối lượng nguyên tử (amu, kg, gam), giải nhanh hệ thức $A = Z + N$.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Converter 1: Length (Kích thước) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Maximize2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Đổi Đơn Vị Kích Thước Nguyên Tử</h3>
              <p className="text-xs text-slate-500">Quy đổi giữa Picomet (pm), Angstrom (Å), Nanomet (nm), Mét (m)</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Giá trị nhập vào:</label>
                <input
                  type="number"
                  value={lengthVal}
                  onChange={(e) => setLengthVal(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Đơn vị:</label>
                <select
                  value={lengthUnit}
                  onChange={(e) => setLengthUnit(e.target.value as any)}
                  className="w-full px-2 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                >
                  <option value="pm">pm (Picomet)</option>
                  <option value="angstrom">Å (Angstrom)</option>
                  <option value="nm">nm (Nanomet)</option>
                  <option value="m">m (Mét)</option>
                </select>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              <span className="text-slate-500 text-[11px] self-center">Mẫu SGK:</span>
              <button
                onClick={() => { setLengthVal(53); setLengthUnit('pm'); }}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px]"
              >
                Bán kính H (53 pm)
              </button>
              <button
                onClick={() => { setLengthVal(1); setLengthUnit('angstrom'); }}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px]"
              >
                Đường kính NT (~1 Å)
              </button>
              <button
                onClick={() => { setLengthVal(0.01); setLengthUnit('pm'); }}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px]"
              >
                Đường kính Hạt nhân (10⁻² pm)
              </button>
            </div>

            {/* Results Grid */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-600">Picomet (pm):</span>
                <span className="font-mono font-bold text-blue-700">{inPm.toLocaleString('vi-VN', { maximumFractionDigits: 4 })} pm</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-600">Angstrom (Å):</span>
                <span className="font-mono font-bold text-indigo-700">{inAngstrom.toLocaleString('vi-VN', { maximumFractionDigits: 6 })} Å</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-600">Nanomet (nm):</span>
                <span className="font-mono font-bold text-cyan-700">{inNm.toLocaleString('vi-VN', { maximumFractionDigits: 6 })} nm</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-600">Mét (m):</span>
                <span className="font-mono font-bold text-slate-900">{meters.toExponential(4)} m</span>
              </div>
            </div>
          </div>
        </div>

        {/* Converter 2: Mass (Khối lượng amu <-> kg) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Đổi Đơn Vị Khối Lượng (amu ↔ kg ↔ g)</h3>
              <p className="text-xs text-slate-500">Chuẩn 1 amu = 1/12 m(¹²C) ≈ 1,661 × 10⁻²⁷ kg</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Giá trị nhập vào:</label>
                <input
                  type="number"
                  value={massVal}
                  onChange={(e) => setMassVal(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Đơn vị:</label>
                <select
                  value={massUnit}
                  onChange={(e) => setMassUnit(e.target.value as any)}
                  className="w-full px-2 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                >
                  <option value="amu">amu (đvC)</option>
                  <option value="kg">kg (Kilôgam)</option>
                  <option value="g">gam (g)</option>
                </select>
              </div>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              <span className="text-slate-500 text-[11px] self-center">Mẫu SGK:</span>
              <button
                onClick={() => { setMassVal(15.99); setMassUnit('amu'); }}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px]"
              >
                1 nguyên tử O (15,99 amu)
              </button>
              <button
                onClick={() => { setMassVal(12); setMassUnit('amu'); }}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px]"
              >
                Carbon-12 (12 amu)
              </button>
              <button
                onClick={() => { setMassVal(2.656e-26); setMassUnit('kg'); }}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px]"
              >
                Oxy kg (2,656 × 10⁻²⁶ kg)
              </button>
            </div>

            {/* Results Grid */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-600">Đơn vị khối lượng (amu):</span>
                <span className="font-mono font-bold text-emerald-700">{massAmu.toLocaleString('vi-VN', { maximumFractionDigits: 5 })} amu</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-600">Kilôgam (kg):</span>
                <span className="font-mono font-bold text-blue-700">{massKg.toExponential(5)} kg</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-600">Gam (g):</span>
                <span className="font-mono font-bold text-slate-900">{massG.toExponential(5)} g</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Solver: A = Z + N */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-700">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Máy Giải Hệ Thức Số Khối: A = Z + N</h3>
            <p className="text-xs text-slate-500">Dùng giải nhanh các bài tập xác định số proton, neutron, electron</p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveMode('calcN')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeMode === 'calcN'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tính Số Neutron: N = A - Z
          </button>
          <button
            onClick={() => setActiveMode('calcA')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeMode === 'calcA'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tính Số Khối: A = Z + N
          </button>
          <button
            onClick={() => setActiveMode('calcZ')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeMode === 'calcZ'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tính Số Proton (Z): Z = A - N
          </button>
        </div>

        {/* Interactive Formula Form */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {activeMode === 'calcN' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Số proton / Điện tích hạt nhân (Z):</label>
                <input
                  type="number"
                  value={solverZ}
                  onChange={(e) => setSolverZ(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 font-mono"
                  min={1}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Số khối (A):</label>
                <input
                  type="number"
                  value={solverA}
                  onChange={(e) => setSolverA(parseInt(e.target.value) || solverZ)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 font-mono"
                  min={solverZ}
                />
              </div>
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 flex flex-col justify-center text-center">
                <span className="text-[11px] text-purple-700 font-bold">Số neutron N = A - Z:</span>
                <span className="text-2xl font-extrabold text-purple-950 font-mono">{Math.max(0, solverA - solverZ)}</span>
                <span className="text-[10px] text-purple-600">Số e = p = {solverZ}</span>
              </div>
            </>
          )}

          {activeMode === 'calcA' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Số proton (Z):</label>
                <input
                  type="number"
                  value={solverZ}
                  onChange={(e) => setSolverZ(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 font-mono"
                  min={1}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Số neutron (N):</label>
                <input
                  type="number"
                  value={solverN}
                  onChange={(e) => setSolverN(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 font-mono"
                  min={0}
                />
              </div>
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 flex flex-col justify-center text-center">
                <span className="text-[11px] text-purple-700 font-bold">Số khối A = Z + N:</span>
                <span className="text-2xl font-extrabold text-purple-950 font-mono">{solverZ + solverN}</span>
                <span className="text-[10px] text-purple-600">Số e = {solverZ}, Điện tích hạt nhân = +{solverZ}</span>
              </div>
            </>
          )}

          {activeMode === 'calcZ' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Số khối (A):</label>
                <input
                  type="number"
                  value={solverA}
                  onChange={(e) => setSolverA(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 font-mono"
                  min={1}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Số neutron (N):</label>
                <input
                  type="number"
                  value={solverN}
                  onChange={(e) => setSolverN(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-300 font-mono"
                  min={0}
                />
              </div>
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 flex flex-col justify-center text-center">
                <span className="text-[11px] text-purple-700 font-bold">Số proton Z = A - N:</span>
                <span className="text-2xl font-extrabold text-purple-950 font-mono">{Math.max(1, solverA - solverN)}</span>
                <span className="text-[10px] text-purple-600">Số e = p = {Math.max(1, solverA - solverN)}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
