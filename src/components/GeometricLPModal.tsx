import React, { useState } from 'react';
import { X, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

interface GeometricLPModalProps {
  onClose: () => void;
}

const CH19_MCQS = [
  {
    q: 'Iterative Improvement is primarily an approach used to design algorithms for:',
    a: 'Optimization problems (NOT Decision problems)',
  },
  {
    q: 'An Iterative Improvement algorithm always begins with:',
    a: 'A feasible solution',
  },
  {
    q: 'Which of the following best describes a feasible solution?',
    a: 'A solution that satisfies all constraints',
  },
  {
    q: 'An Iterative Improvement algorithm terminates when:',
    a: 'No allowed local change improves the objective function',
  },
  {
    q: 'The issue of local vs. global optimum in Iterative Improvement means:',
    a: 'The algorithm may stop at a locally optimal but globally suboptimal solution',
  },
  {
    q: 'Which real-world analogy is used in the slides to explain local vs. global optimum?',
    a: 'Finding the highest point in a hilly area on a foggy day',
  },
  {
    q: 'Which problem is solved using Iterative Improvement?',
    a: 'Linear Programming (also Max-Flow, Bipartite Matching, Stable Marriage)',
  },
];

export const GeometricLPModal: React.FC<GeometricLPModalProps> = ({ onClose }) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<'bounded' | 'unbounded' | 'infeasible' | 'mcqs'>('bounded');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-indigo-500/40 bg-slate-900 text-slate-100 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/95 px-5 py-3.5 backdrop-blur">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-indigo-500/20 border border-indigo-400/40 px-2 py-0.5 font-mono text-[11px] font-bold text-indigo-300">
                Lecture 19 · Included in Final
              </span>
              <span className="rounded bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                F: 2/6 Finals
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white mt-1">
              Iterative Improvement — Geometric LP &amp; Theory MCQs
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* 4-Step Quick Method */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              ['1. Intercepts', 'Set = and plug x=0 (get y), y=0 (get x). Draw lines.'],
              ['2. Shade Side', 'Test (0,0). True → toward origin; False → away.'],
              ['3. Corners', 'Solve intersection of boundary line pairs.'],
              ['4. Plug z', 'Evaluate z at every corner. Best = Optimal!'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-1">
                <div className="font-mono text-[11px] font-bold text-indigo-300">{t}</div>
                <p className="text-xs text-slate-300 leading-snug">{d}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'bounded', label: 'Case 1: Bounded (MakeUp Q4a)', color: 'emerald' },
              { id: 'unbounded', label: 'Case 2: Unbounded (MakeUp Q4b)', color: 'amber' },
              { id: 'infeasible', label: 'Case 3: Infeasible', color: 'rose' },
              { id: 'mcqs', label: 'Fall 2025 Q4 MCQs (8 pts)', color: 'indigo' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'border-indigo-400 bg-indigo-600 text-white'
                      : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab 1: Bounded Optimal */}
          {activeTab === 'bounded' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-xl border border-emerald-500/35 bg-slate-950 p-4">
              <div className="md:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Winter 2023 MakeUp Final Q4(a) — 5 pts (Optimal Exists)</span>
                </div>
                <pre className="rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-amber-200 leading-relaxed">
{`Maximize    z = 3x + y
Subject to: −x + y ≤ 1   → (0,1), (−1,0)
             2x + y ≤ 4   → (0,4), (2,0)
             x ≥ 0, y ≥ 0`}
                </pre>
                <div className="text-xs text-slate-300 font-mono">
                  Intersection: y = x + 1 ⇒ 2x + (x + 1) = 4 ⇒ <b>x = 1, y = 2</b>
                </div>
                <table className="w-full border-collapse border border-slate-700 text-xs font-mono text-center">
                  <thead>
                    <tr className="bg-slate-900 text-slate-200">
                      <th className="border border-slate-700 py-1.5 px-2">Corner Point</th>
                      <th className="border border-slate-700 py-1.5 px-2">z = 3x + y</th>
                      <th className="border border-slate-700 py-1.5 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-slate-700 py-1">(0, 0)</td><td className="border border-slate-700 py-1">0</td><td className="border border-slate-700 py-1">—</td></tr>
                    <tr className="bg-emerald-950/50 text-emerald-300 font-bold"><td className="border border-slate-700 py-1">(2, 0)</td><td className="border border-slate-700 py-1">6</td><td className="border border-slate-700 py-1">MAX ★</td></tr>
                    <tr><td className="border border-slate-700 py-1">(1, 2)</td><td className="border border-slate-700 py-1">5</td><td className="border border-slate-700 py-1">—</td></tr>
                    <tr><td className="border border-slate-700 py-1">(0, 1)</td><td className="border border-slate-700 py-1">1</td><td className="border border-slate-700 py-1">—</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="md:col-span-5 flex justify-center">
                <svg viewBox="0 0 250 235" className="w-full max-w-[270px] rounded-lg border border-slate-700 bg-white">
                  <g stroke="#e2e8f0" strokeWidth="0.8">
                    <line x1="85" y1="20" x2="85" y2="210" /><line x1="130" y1="20" x2="130" y2="210" />
                    <line x1="175" y1="20" x2="175" y2="210" /><line x1="220" y1="20" x2="220" y2="210" />
                    <line x1="40" y1="165" x2="230" y2="165" /><line x1="40" y1="120" x2="230" y2="120" />
                    <line x1="40" y1="75" x2="230" y2="75" /><line x1="40" y1="30" x2="230" y2="30" />
                  </g>
                  <polygon points="40,210 130,210 85,120 40,165" fill="#93c5fd" fillOpacity="0.6" stroke="#1d4ed8" strokeWidth="1.5" />
                  <line x1="30" y1="210" x2="235" y2="210" stroke="#0f172a" strokeWidth="1.8" />
                  <line x1="40" y1="220" x2="40" y2="15" stroke="#0f172a" strokeWidth="1.8" />
                  <text x="233" y="224" fontSize="10" fontWeight="bold" fill="#0f172a">x</text>
                  <text x="26" y="18" fontSize="10" fontWeight="bold" fill="#0f172a">y</text>
                  <line x1="40" y1="165" x2="175" y2="30" stroke="#0f172a" strokeWidth="1.6" />
                  <text x="115" y="72" fontSize="8.5" fontWeight="bold" fill="#0f172a">−x+y=1</text>
                  <line x1="40" y1="30" x2="130" y2="210" stroke="#0f172a" strokeWidth="1.6" />
                  <text x="58" y="42" fontSize="8.5" fontWeight="bold" fill="#0f172a">2x+y=4</text>
                  <circle cx="40" cy="210" r="3.5" fill="#1e293b" /><text x="12" y="225" fontSize="8.5" fill="#0f172a">(0,0)</text>
                  <circle cx="40" cy="165" r="3.5" fill="#1e293b" /><text x="9" y="168" fontSize="8.5" fill="#0f172a">(0,1)</text>
                  <circle cx="85" cy="120" r="3.5" fill="#1e293b" /><text x="93" y="122" fontSize="8.5" fontWeight="bold" fill="#0f172a">(1,2)</text>
                  <circle cx="130" cy="210" r="5" fill="#dc2626" /><text x="116" y="226" fontSize="8.8" fontWeight="bold" fill="#dc2626">(2,0) ★</text>
                  <text x="56" y="185" fontSize="8.5" fontWeight="bold" fill="#1e3a8a">Feasible</text>
                </svg>
              </div>
            </div>
          )}

          {/* Tab 2: Unbounded */}
          {activeTab === 'unbounded' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-xl border border-amber-500/35 bg-slate-950 p-4">
              <div className="md:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Winter 2023 MakeUp Final Q4(b) — 5 pts (Unbounded)</span>
                </div>
                <pre className="rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-amber-200 leading-relaxed">
{`Maximize    z = x + 2y
Subject to: 4x ≥ y  (y ≤ 4x)  → (0,0), (1,4)
            y ≤ x + 3         → (0,3), (1,4)
            x ≥ 0, y ≥ 0`}
                </pre>
                <div className="text-xs text-slate-300 leading-relaxed space-y-1.5">
                  <p>Intersection: <code className="text-amber-300">4x = x + 3 ⇒ x = 1, y = 4</code>.</p>
                  <p>Both constraints shade <b>BELOW</b> the lines with <b>NO upper wall on x</b>. Points like <code>(n, 0)</code> remain feasible for any arbitrarily large n → ∞, so <b>z = x + 2y → +∞</b>.</p>
                </div>
                <div className="rounded-lg border border-amber-500/50 bg-amber-950/30 px-3 py-2 font-mono text-xs font-bold text-amber-200">
                  Result: UNBOUNDED — No finite optimal solution exists!
                </div>
              </div>
              <div className="md:col-span-5 flex justify-center">
                <svg viewBox="0 0 250 235" className="w-full max-w-[270px] rounded-lg border border-slate-700 bg-white">
                  <g stroke="#e2e8f0" strokeWidth="0.8">
                    <line x1="67" y1="20" x2="67" y2="210" /><line x1="99" y1="20" x2="99" y2="210" />
                    <line x1="131" y1="20" x2="131" y2="210" /><line x1="163" y1="20" x2="163" y2="210" />
                    <line x1="195" y1="20" x2="195" y2="210" />
                    <line x1="35" y1="178" x2="230" y2="178" /><line x1="35" y1="146" x2="230" y2="146" />
                    <line x1="35" y1="114" x2="230" y2="114" /><line x1="35" y1="82" x2="230" y2="82" />
                    <line x1="35" y1="50" x2="230" y2="50" />
                  </g>
                  <polygon points="35,210 67,82 133,20 228,20 228,210" fill="#fde68a" fillOpacity="0.6" />
                  <line x1="25" y1="210" x2="235" y2="210" stroke="#0f172a" strokeWidth="1.8" />
                  <line x1="35" y1="220" x2="35" y2="15" stroke="#0f172a" strokeWidth="1.8" />
                  <text x="233" y="224" fontSize="10" fontWeight="bold" fill="#0f172a">x</text>
                  <text x="22" y="18" fontSize="10" fontWeight="bold" fill="#0f172a">y</text>
                  <line x1="35" y1="210" x2="80" y2="30" stroke="#0f172a" strokeWidth="1.7" />
                  <text x="42" y="70" fontSize="8.5" fontWeight="bold" fill="#0f172a">y = 4x</text>
                  <line x1="35" y1="114" x2="140" y2="20" stroke="#0f172a" strokeWidth="1.7" />
                  <text x="108" y="34" fontSize="8.5" fontWeight="bold" fill="#0f172a">y = x + 3</text>
                  <circle cx="35" cy="210" r="3.5" fill="#1e293b" /><text x="9" y="225" fontSize="8.5" fill="#0f172a">(0,0)</text>
                  <circle cx="67" cy="82" r="4.2" fill="#d97706" /><text x="74" y="87" fontSize="8.5" fontWeight="bold" fill="#92400e">(1,4)</text>
                  <text x="115" y="135" fontSize="9.5" fontWeight="bold" fill="#92400e">Unbounded ↗</text>
                  <text x="122" y="150" fontSize="8.5" fill="#92400e">z → +∞</text>
                </svg>
              </div>
            </div>
          )}

          {/* Tab 3: Infeasible */}
          {activeTab === 'infeasible' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-xl border border-rose-500/35 bg-slate-950 p-4">
              <div className="md:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-rose-300 font-bold text-sm">
                  <XCircle className="w-4 h-4" />
                  <span>Infeasible Problem (Empty Feasible Region ∅)</span>
                </div>
                <pre className="rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-rose-200">
{`Subject to:  x + y ≤ 2   AND   x + y ≥ 4   (x, y ≥ 0)`}
                </pre>
                <p className="text-xs text-slate-300 leading-relaxed">
                  The two half-planes <b>never overlap</b>. Their intersection is empty (∅), so <b>no feasible solution exists</b>.
                </p>
              </div>
              <div className="md:col-span-5 flex justify-center">
                <svg viewBox="0 0 250 155" className="w-full max-w-[270px] rounded-lg border border-slate-700 bg-white">
                  <polygon points="35,135 95,135 35,75" fill="#93c5fd" fillOpacity="0.65" stroke="#1d4ed8" strokeWidth="1.4" />
                  <polygon points="155,135 230,135 230,20 155,20 35,20" fill="#fca5a5" fillOpacity="0.45" />
                  <line x1="155" y1="135" x2="40" y2="20" stroke="#dc2626" strokeWidth="1.6" />
                  <line x1="25" y1="135" x2="235" y2="135" stroke="#0f172a" strokeWidth="1.6" />
                  <line x1="35" y1="145" x2="35" y2="12" stroke="#0f172a" strokeWidth="1.6" />
                  <text x="43" y="122" fontSize="8" fontWeight="bold" fill="#1e3a8a">x+y≤2</text>
                  <text x="155" y="55" fontSize="8" fontWeight="bold" fill="#991b1b">x+y≥4</text>
                  <text x="88" y="96" fontSize="8.5" fontWeight="bold" fill="#334155">No Overlap!</text>
                </svg>
              </div>
            </div>
          )}

          {/* Tab 4: Fall 2025 Final Q4 MCQs */}
          {activeTab === 'mcqs' && (
            <div className="space-y-2.5">
              {CH19_MCQS.map((item, idx) => {
                const isOpen = Boolean(revealed[idx]);
                return (
                  <div
                    key={idx}
                    onClick={() => setRevealed((p) => ({ ...p, [idx]: !isOpen }))}
                    className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 cursor-pointer hover:border-indigo-500/50 transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-xs sm:text-sm font-medium text-slate-100">
                        <strong className="text-indigo-300 font-mono mr-2">Q{idx + 1}.</strong>
                        {item.q}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-slate-400">
                        {isOpen ? 'Hide' : 'Reveal'}
                      </span>
                    </div>
                    {isOpen && (
                      <div className="mt-2 rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3 py-1.5 text-xs font-bold text-emerald-300">
                        ✓ {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
