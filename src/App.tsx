import React, { useState, useMemo, useEffect } from 'react';
import type { AlgorithmId, PillarMode } from './types/algorithm';
import {
  ALL_ALGORITHMS,
  ALGORITHM_CORE_PURPOSE,
  TOTAL_MIDTERM_EXAMS,
  TOTAL_FINAL_EXAMS,
  generateTraceForAlgorithm,
  generateRandomExamInputForAlgorithm,
} from './data/curriculumIndex';
import { ALGORITHM_DETAIL_CARDS } from './data/algorithmDetailCards';
import { TraceView } from './components/TraceView';
import { DesignView } from './components/DesignView';
import { AnalyzeView } from './components/AnalyzeView';
import { GeometricLPModal } from './components/GeometricLPModal';
import {
  PlayCircle,
  Compass,
  Sigma,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  BookOpen,
  Layers,
  Database,
  GitBranch,
  ChevronRight,
  ChevronLeft,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  Ban,
  X,
  RotateCcw,
  Cpu,
  Eye,
  EyeOff,
  Lightbulb,
  Globe,
} from 'lucide-react';

export const App: React.FC = () => {
  const [selectedAlgId, setSelectedAlgId] = useState<AlgorithmId>('simplex');
  const [activePillar, setActivePillar] = useState<PillarMode>('trace');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const handlePillarChange = (pillar: PillarMode) => {
    setActivePillar(pillar);
    if (pillar === 'design' || pillar === 'analyze') {
      setSidebarOpen(false);
    } else {
      setSidebarOpen(typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);
    }
  };
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showExclusionsGuide, setShowExclusionsGuide] = useState<boolean>(false);
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const [showCh19LP, setShowCh19LP] = useState<boolean>(false);

  const currentAlgorithm = useMemo(
    () => ALL_ALGORITHMS.find((a) => a.id === selectedAlgId) || ALL_ALGORITHMS[0],
    [selectedAlgId]
  );

  const currentHasTraceAssignment = useMemo(
    () => currentAlgorithm.examples.some((ex) => ex.badge === 'Assignment'),
    [currentAlgorithm]
  );

  // Helper: default to the textbook / slide example first, leaving exam & assignment problems for the student to select
  const getInitialExample = (alg: typeof currentAlgorithm) => {
    return (
      alg.examples.find(
        (ex) => ex.badge === 'Slide Example'
      ) || alg.examples[0]
    );
  };

  const initialEx = getInitialExample(currentAlgorithm);

  // Trace state for current algorithm
  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    initialEx?.id || ''
  );
  const [customInputs, setCustomInputs] = useState<Record<string, string>>(
    initialEx?.customInputDefaults || {}
  );
  const [appliedInputs, setAppliedInputs] = useState<Record<string, string>>(
    initialEx?.customInputDefaults || {}
  );
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [randomExamSummary, setRandomExamSummary] = useState<string | null>(null);

  // Reset example and inputs to slide example when algorithm changes
  useEffect(() => {
    const slideEx = getInitialExample(currentAlgorithm);
    if (slideEx) {
      setSelectedExampleId(slideEx.id);
      setCustomInputs({ ...slideEx.customInputDefaults });
      setAppliedInputs({ ...slideEx.customInputDefaults });
      setCurrentStepIdx(0);
      setRandomExamSummary(null);
    }
  }, [currentAlgorithm]);

  const handleSelectExample = (exampleId: string) => {
    const found = currentAlgorithm.examples.find((ex) => ex.id === exampleId);
    if (found) {
      setSelectedExampleId(found.id);
      setCustomInputs({ ...found.customInputDefaults });
      setAppliedInputs({ ...found.customInputDefaults });
      setCurrentStepIdx(0);
      setRandomExamSummary(null);
    }
  };

  const handleCustomInputChange = (key: string, val: string) => {
    setCustomInputs((prev) => ({
      ...prev,
      [key]: val,
    }));
  };

  const handleApplyCustomInputs = () => {
    setSelectedExampleId('custom');
    setAppliedInputs({ ...customInputs });
    setCurrentStepIdx(0);
    setRandomExamSummary(null);
  };

  const handleGenerateRandomExam = () => {
    const generated = generateRandomExamInputForAlgorithm(currentAlgorithm.id);
    setSelectedExampleId('random-exam');
    setCustomInputs({ ...generated.inputs });
    setAppliedInputs({ ...generated.inputs });
    setRandomExamSummary(generated.summaryLabel);
    setCurrentStepIdx(0);
  };

  const traceSteps = useMemo(
    () => generateTraceForAlgorithm(currentAlgorithm.id, appliedInputs),
    [currentAlgorithm.id, appliedInputs]
  );

  const currentIndex = useMemo(
    () => ALL_ALGORITHMS.findIndex((a) => a.id === selectedAlgId),
    [selectedAlgId]
  );

  const filteredAlgorithms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_ALGORITHMS;
    return ALL_ALGORITHMS.filter(
      (alg) =>
        alg.title.toLowerCase().includes(q) ||
        alg.shortTitle.toLowerCase().includes(q) ||
        alg.categoryLabel.toLowerCase().includes(q) ||
        alg.lectureFile.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const moduleGroups = useMemo(
    () => [
      {
        id: 'input-enhancement',
        title: 'Module 1: Input Enhancement',
        subtitle: 'Space-for-Time Preprocessing',
        icon: <Layers className="w-3.5 h-3.5 text-indigo-400" />,
        algorithms: filteredAlgorithms.filter((a) => a.category === 'input-enhancement'),
      },
      {
        id: 'pre-structuring',
        title: 'Module 2: Pre-Structuring',
        subtitle: 'Hashing & B-Tree Indexing',
        icon: <Database className="w-3.5 h-3.5 text-emerald-400" />,
        algorithms: filteredAlgorithms.filter((a) => a.category === 'pre-structuring'),
      },
      {
        id: 'dynamic-programming',
        title: 'Module 3: Dynamic Programming',
        subtitle: 'Optimization & Memory Functions',
        icon: <GitBranch className="w-3.5 h-3.5 text-violet-400" />,
        algorithms: filteredAlgorithms.filter((a) => a.category === 'dynamic-programming'),
      },
      {
        id: 'greedy',
        title: 'Module 4: Greedy Techniques',
        subtitle: 'Prim, Kruskal, Dijkstra & Huffman',
        icon: <Compass className="w-3.5 h-3.5 text-amber-400" />,
        algorithms: filteredAlgorithms.filter((a) => a.category === 'greedy'),
      },
      {
        id: 'iterative-improvement',
        title: 'Module 5: Iterative Improvement',
        subtitle: 'Simplex, Max-Flow, Matching & Marriage',
        icon: <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />,
        algorithms: filteredAlgorithms.filter((a) => a.category === 'iterative-improvement'),
      },
      {
        id: 'limitations-of-power',
        title: 'Module 6: Coping with Limitations',
        subtitle: 'Backtracking, B&B, P, NP & NP-Complete',
        icon: <Cpu className="w-3.5 h-3.5 text-rose-400" />,
        algorithms: filteredAlgorithms.filter((a) => a.category === 'limitations-of-power'),
      },
    ],
    [filteredAlgorithms]
  );

  const goPrevAlg = () => {
    if (currentIndex > 0) {
      setSelectedAlgId(ALL_ALGORITHMS[currentIndex - 1].id);
    }
  };

  const goNextAlg = () => {
    if (currentIndex < ALL_ALGORITHMS.length - 1) {
      setSelectedAlgId(ALL_ALGORITHMS[currentIndex + 1].id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-slate-950/95 backdrop-blur-md">
        <div className="px-2.5 sm:px-4 py-2 min-h-16 flex flex-wrap items-center justify-between gap-2">
          {/* Left: Sidebar Toggle & Brand */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors cursor-pointer"
              title={sidebarOpen ? 'Collapse Algorithm Sidebar' : 'Expand Algorithm Sidebar'}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" />
              ) : (
                <PanelLeftOpen className="w-4 h-4" />
              )}
            </button>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/30 to-emerald-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shadow-inner shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm tracking-tight text-white">
                    CPCS-324 Interactive Studio
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 hidden md:block">
                  Algorithms &amp; Data Structures II — Space-for-Time, DP, Greedy, Iterative Improvement &amp; Limitations
                </p>
              </div>
            </div>
          </div>

          {/* Center: 3 Core Pillar Mode Tabs */}
          <nav className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 overflow-x-auto max-w-full">
            <button
              onClick={() => handlePillarChange('trace')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activePillar === 'trace'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5 shrink-0" />
              <span>1. TRACE</span>
              <span className="hidden lg:inline text-[10px] font-mono opacity-80">
                (Visualizer &amp; Exam Sim)
              </span>
              {currentHasTraceAssignment && (
                <span
                  className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/75 font-mono text-[10px] font-extrabold shadow-[0_0_8px_rgba(245,197,66,0.5)] shrink-0"
                  title="Contains Assignment Question (Lab Quiz Source)"
                >
                  A
                </span>
              )}
            </button>

            <button
              onClick={() => handlePillarChange('design')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activePillar === 'design'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>2. DESIGN</span>
              <span className="hidden lg:inline text-[10px] font-mono opacity-80">
                (Blueprints &amp; Exam Qs)
              </span>
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/75 font-mono text-[10px] font-extrabold shadow-[0_0_8px_rgba(245,197,66,0.5)] shrink-0"
                title="Contains Assignment 1, 2 & 3 Design Questions (Lab Quiz Source)"
              >
                A
              </span>
            </button>

            <button
              onClick={() => handlePillarChange('analyze')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activePillar === 'analyze'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sigma className="w-3.5 h-3.5 shrink-0" />
              <span>3. ANALYZE</span>
              <span className="hidden lg:inline text-[10px] font-mono opacity-80">
                (Complexity &amp; Exam Qs)
              </span>
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/75 font-mono text-[10px] font-extrabold shadow-[0_0_8px_rgba(245,197,66,0.5)] shrink-0"
                title="Contains Assignment 1, 2 & 3 Analysis Questions (Lab Quiz Source)"
              >
                A
              </span>
            </button>
          </nav>

          {/* Right: Global Show Details Toggle, Syllabus Exclusions & Prev / Next Algorithm Switcher */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                showDetails
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm shadow-emerald-500/25'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700 hover:border-indigo-500/50'
              }`}
              title={
                showDetails
                  ? 'Hide extra explanations, formula cards & clutter across all algorithms'
                  : 'Show Exam Formula box, Core Idea, Real-World Example & full step explanations across all algorithms'
              }
            >
              {showDetails ? (
                <EyeOff className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              )}
              <span>{showDetails ? 'Hide Details' : 'Show Details'}</span>
            </button>

            <button
              onClick={() => setShowExclusionsGuide((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                showExclusionsGuide
                  ? 'bg-rose-600 text-white border-rose-400 shadow-sm'
                  : 'bg-rose-950/50 hover:bg-rose-900/60 text-rose-200 border-rose-500/40'
              }`}
              title="View Official Syllabus Exclusions & Past Exam Compliance"
            >
              <Ban className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span className="hidden sm:inline">Syllabus Exclusions</span>
              <span className="sm:hidden">Rules</span>
            </button>

            <div className="flex items-center gap-1.5">
              <span className="hidden xl:inline text-xs font-mono text-slate-400">
                Topic {currentIndex + 1}/{ALL_ALGORITHMS.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={goPrevAlg}
                  disabled={currentIndex <= 0}
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-300 border border-slate-800 cursor-pointer"
                  title="Previous Algorithm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={goNextAlg}
                  disabled={currentIndex >= ALL_ALGORITHMS.length - 1}
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-300 border border-slate-800 cursor-pointer"
                  title="Next Algorithm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      {showCh19LP && <GeometricLPModal onClose={() => setShowCh19LP(false)} />}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Mobile Backdrop Overlay when Sidebar is Open on Small Screens */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* Left Collapsible / Responsive Curriculum Sidebar */}
        {sidebarOpen && (
          <aside className="fixed lg:sticky top-16 left-0 z-50 lg:z-20 w-72 max-w-[84vw] shrink-0 border-r border-slate-800/90 bg-slate-950/95 lg:bg-slate-950/75 flex flex-col h-[calc(100vh-4rem)] shadow-2xl lg:shadow-none">
            {/* Search Box + M / F Legend */}
            <div className="p-3 border-b border-slate-800/80 space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter 31 algorithms or lectures..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Module Tree List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-5">
              {moduleGroups.map((group) => (
                <div key={group.id} className="space-y-1.5">
                  <div className="px-2 py-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                      {group.icon}
                      <span>{group.title}</span>
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 pl-5">
                      {group.subtitle}
                    </div>
                  </div>

                  <div className="space-y-1">
                    {group.id === 'iterative-improvement' && (
                      <button
                        type="button"
                        onClick={() => setShowCh19LP(true)}
                        className="w-full text-left px-2.5 py-2 rounded-lg border border-indigo-500/40 bg-indigo-950/35 hover:bg-indigo-900/45 transition-all cursor-pointer flex items-center justify-between gap-2 mb-1"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-indigo-200 truncate">
                            Ch 19: Geometric LP &amp; MCQs
                          </div>
                          <div className="text-[10px] font-mono text-indigo-400 truncate">
                            19-IterativeImprovement-Intro
                          </div>
                        </div>
                        <span className="shrink-0 text-[10px] font-mono px-1.5 py-0.5 rounded border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 font-bold">
                          F:2/6
                        </span>
                      </button>
                    )}
                    {group.algorithms.map((alg) => {
                      const isSelected = alg.id === selectedAlgId;
                      const mCount = alg.midtermCount ?? 0;
                      const mPapers = alg.midtermPapers ?? [];
                      const fCount = alg.finalCount ?? 0;
                      const fPapers = alg.finalPapers ?? [];
                      const sylStatus = alg.syllabusInfo?.status ?? 'required';

                      const getRecurrenceBadgeStyle = (cnt: number) => {
                        if (cnt >= 3) return 'bg-rose-500/25 text-rose-300 border-rose-500/50 font-bold';
                        if (cnt === 2) return 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold';
                        if (cnt === 1) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold';
                        return 'bg-slate-900 text-slate-500 border-slate-800 font-normal';
                      };

                      const mBadgeStyle = getRecurrenceBadgeStyle(mCount);
                      const fBadgeStyle = getRecurrenceBadgeStyle(fCount);

                      const mPct = Math.round((mCount / TOTAL_MIDTERM_EXAMS) * 100);
                      const fPct = Math.round((fCount / TOTAL_FINAL_EXAMS) * 100);
                      const mTooltip =
                        mCount > 0
                          ? `Midterm: ${mCount}/${TOTAL_MIDTERM_EXAMS} exams (${mPct}%) — ${mPapers.join(' • ')}`
                          : `0/${TOTAL_MIDTERM_EXAMS} Midterm exams (0%)`;
                      const fTooltip =
                        fCount > 0
                          ? `Final Exam: ${fCount}/${TOTAL_FINAL_EXAMS} exams (${fPct}%) — ${fPapers.join(' • ')}`
                          : `0/${TOTAL_FINAL_EXAMS} Final exams (0%)`;

                      return (
                        <button
                          key={alg.id}
                          onClick={() => {
                            setSelectedAlgId(alg.id);
                            if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                              setSidebarOpen(false);
                            }
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-all flex items-start justify-between gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-600/20 text-white border border-indigo-500/50 font-semibold shadow-sm'
                              : sylStatus === 'excluded'
                              ? 'text-slate-500 hover:text-slate-300 hover:bg-rose-950/25 border border-rose-500/20 bg-rose-950/10'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/70 border border-transparent'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`truncate ${
                                   sylStatus === 'excluded' ? 'line-through decoration-rose-500/70' : ''
                                }`}
                              >
                                {alg.shortTitle}
                              </span>
                            </div>
                            <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                              {alg.lectureFile.split('(')[0]}
                            </div>
                            {sylStatus === 'excluded' && (
                              <div
                                className="mt-1 inline-flex items-center gap-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40"
                                title={`${alg.syllabusInfo?.excludedSlides} — ${alg.syllabusInfo?.reason}`}
                              >
                                <Ban className="w-2.5 h-2.5" />
                                <span>{alg.syllabusInfo?.badgeLabel || 'EXCLUDED'}</span>
                              </div>
                            )}
                            {sylStatus === 'partial-exclusion' && (
                              <div
                                className="mt-1 inline-flex items-center gap-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40"
                                title={`Excluded: ${alg.syllabusInfo?.excludedSlides} | Required: ${alg.syllabusInfo?.requiredScope}`}
                              >
                                <AlertTriangle className="w-2.5 h-2.5" />
                                <span>{alg.syllabusInfo?.badgeLabel || 'PARTIAL DEL'}</span>
                              </div>
                            )}
                          </div>
                          <div className="shrink-0 flex items-center gap-1">
                            {(() => {
                              const algAssignments = Array.from(
                                new Set(
                                  alg.examples
                                    .filter((ex) => ex.badge === 'Assignment')
                                    .map((ex) =>
                                      ex.assignmentNumber ? `Assignment ${ex.assignmentNumber}` : 'Assignment'
                                    )
                                )
                              );
                              if (algAssignments.length === 0) return null;
                              return (
                                <span
                                  className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/75 font-mono text-[9px] font-extrabold shadow-[0_0_8px_rgba(245,197,66,0.45)]"
                                  title={`${algAssignments.join(', ')} — Lab Quiz Source`}
                                >
                                  A
                                </span>
                              );
                            })()}
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${mBadgeStyle}`}
                              title={mTooltip}
                            >
                              M:{mCount}/{TOTAL_MIDTERM_EXAMS}
                            </span>
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${fBadgeStyle}`}
                              title={fTooltip}
                            >
                              F:{fCount}/{TOTAL_FINAL_EXAMS}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar Footer Scope Guarantee */}
            <div className="p-3 border-t border-slate-800/80 bg-slate-900/50 text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Scope: Files 01–27 Complete</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-snug">
                Includes all 6 Modules (Lectures 01–27) + Midterm (M:) &amp; Final (F:) Exam Archives.
              </p>
            </div>
          </aside>
        )}

        {/* Right Main Workspace */}
        <main className="flex-1 min-w-0 overflow-y-auto">
          <div className="w-full max-w-[1760px] mx-auto px-3 sm:px-5 py-4 sm:py-5 space-y-5">
            {/* Collapsible Syllabus Exclusions & Past Exam Compliance Guide */}
            {showExclusionsGuide && (
              <div className="rounded-2xl border-2 border-rose-500/40 bg-slate-900/95 p-5 shadow-2xl space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <Ban className="w-5 h-5 text-rose-400" />
                      <h2 className="text-base sm:text-lg font-bold text-white">
                        Official Syllabus Exclusions &amp; Past Exam Compliance Guide
                      </h2>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-500/40">
                        Instructor Rules &amp; Blacklist
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      Complete reference of removed slide ranges (Instructor Blacklist &amp; Red Syllabus Strikethroughs) and which past exam papers violate the <strong className="text-white">No-MCQ</strong> or <strong className="text-white">Excluded Topic</strong> rules.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowExclusionsGuide(false)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                    title="Close Exclusions Guide"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Part 1: Lecture Files Containing Exclusions */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold">
                    1. Lecture Files with Excluded Topics (Exact Slide Ranges)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div
                      onClick={() => setSelectedAlgId('brute-force-sm')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 03: Brute Force SM</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Brute Force String Matching (excluded from Final Exam).
                      </p>
                      <p className="text-[11px] text-rose-300 font-mono">
                        ✗ Final Scope: Not included in Final Exam.
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('hashing')}
                      className="p-3 rounded-xl bg-slate-950/90 border border-amber-500/30 hover:border-amber-400/60 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 06: Hashing</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          Slides 3–14 Excluded
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Dictionary ADT theoretical intro (Slides 3–14, crossed out in red).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Slide 15 to End (Hash Table).
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('b-trees')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 07: B-Trees</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Entire B-Trees chapter is excluded from Final Exam (Deletion Slides 95–128 also excluded from Midterm).
                      </p>
                      <p className="text-[11px] text-rose-300 font-mono">
                        ✗ Final Scope: Not included (Slides 1–94 were Midterm-only).
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('matrix-chain')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 09: Matrix Chain (MCM)</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Matrix Chain Multiplication (listed as Lect 8 in Final notice).
                      </p>
                      <p className="text-[11px] text-rose-300 font-mono">
                        ✗ Final Scope: Not included in Final Exam.
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('assembly-line')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 08: Assembly Line</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Slides 9–102 Excluded
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Assembly Line Scheduling Problem (Slides 9–102, most of File 08).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Slides 1–8 ONLY (General DP Intro).
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('lcs')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 10: LCS</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Entire File Excluded
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Longest Common Subsequence (File 10 is completely removed from first to last slide).
                      </p>
                      <p className="text-[11px] text-rose-300 font-mono">
                        ✗ Required: None (Entire File 10 excluded).
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('coin-collecting')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 11: Coin Collecting</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Slides 117–141 Excluded
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Last section on Robot Coin Collecting (Slides 117–141).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Slides 1–116 (Coin-Row &amp; Change-Making).
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('knapsack-01')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 12: 0/1 Knapsack (DP)</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Entire 0/1 Knapsack DP chapter (listed as Lect 10 in Final notice; Memory Function also excluded from Midterm).
                      </p>
                      <p className="text-[11px] text-rose-300 font-mono">
                        ✗ Final Scope: Not included (Slides 1–122 were Midterm-only).
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('obst')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 13: OBST</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Optimal Binary Search Tree (listed as Lect 11 in Final notice).
                      </p>
                      <p className="text-[11px] text-rose-300 font-mono">
                        ✗ Final Scope: Not included in Final Exam.
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('floyd')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 14: Floyd Only</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Floyd’s Algorithm from File 14 (listed as Lect 12 in Final notice).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Warshall’s Algorithm (File 14) stays in Final!
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('prim')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 16: Prim’s MST</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Entire Prim’s MST chapter (listed as Lect 14 in Final notice).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Kruskal’s MST (File 17) stays in Final!
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('huffman')}
                      className="p-3 rounded-xl bg-slate-950/90 border border-amber-500/30 hover:border-amber-400/60 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 18: Huffman Trees</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          Slides 105–107 Excluded
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Expected Coding Length &amp; Compression Ratio (crossed out in red in Week 9).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Huffman Tree Construction, Encoding &amp; Decoding.
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('simplex')}
                      className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">Files 20–21: Simplex Method</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-500/50">
                          🚫 Excluded from Final
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Entire Simplex Method &amp; Examples (listed as Lect 18 &amp; 19 in Final notice).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Max-Flow, Matching &amp; Stable Marriage stay in Final!
                      </p>
                    </div>

                    <div
                      onClick={() => setSelectedAlgId('max-flow')}
                      className="p-3 rounded-xl bg-slate-950/90 border border-amber-500/30 hover:border-amber-400/60 transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">File 22: Maximum Flow</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          Min-Cut Thm Excluded
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        <strong className="text-rose-300">Excluded:</strong> Max-Flow–Min-Cut Theorem (crossed out in red in Week 11).
                      </p>
                      <p className="text-[11px] text-emerald-300 font-mono">
                        ✓ Required: Shortest-Augmenting-Path (BFS Labeling &amp; Flow Augmentation).
                      </p>
                    </div>
                  </div>
                </div>

                {/* Part 2: Past Exam Compliance vs Instructor Rules */}
                <div className="space-y-2.5 pt-2 border-t border-slate-800">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                    2. Past Exam Papers Compliance vs. Instructor Rules (No MCQs &amp; Excluded Topics)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/40 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-emerald-300">
                          ✅ MidTerm Exam — Fall 2025 (Model Compliant Exam)
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-500/40">
                          100% COMPLIANT
                        </span>
                      </div>
                      <p className="text-slate-300 text-[11px]">
                        The ONLY past midterm that is 100% compliant with instructor guidelines: contains <strong className="text-white">zero MCQs</strong> (8 written tracing/analysis questions) and every single question falls strictly within the required syllabus (Distribution Counting V2, Horspool, Boyer-Moore, Bottom-Up 0/1 Knapsack, Mystry Loop Analysis, OBST, Floyd, B-Tree Insertion).
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/90 border border-rose-500/30 space-y-1.5 text-[11px]">
                      <div className="font-bold text-rose-300">
                        ⚠️ Past Exams with Excluded Questions or MCQs:
                      </div>
                      <ul className="space-y-1 text-slate-300 list-disc list-inside">
                        <li>
                          <strong className="text-white">MidTerm — Winter 2023:</strong> Contains MCQs in Q1 &amp; Q4 (violates No-MCQ rule) and Q4 tests <span className="text-rose-300 font-semibold">Assembly Line Scheduling (Excluded)</span>.
                        </li>
                        <li>
                          <strong className="text-white">MidTerm — Fall 2020:</strong> Question 05 asks to delete key <code>M</code> from a B-Tree (<span className="text-rose-300 font-semibold">B-Tree Deletion is Excluded</span>).
                        </li>
                        <li>
                          <strong className="text-white">MidTerm — Spring 2021:</strong> Question 05 asks to delete keys <code>2, 8, 22</code> from a B-Tree (<span className="text-rose-300 font-semibold">B-Tree Deletion is Excluded</span>).
                        </li>
                        <li>
                          <strong className="text-white">Final Exams — Fall 2021 &amp; Spring 2021:</strong> Question 01 asks about <span className="text-rose-300 font-semibold">Robot Coin-Collection (Excluded section of File 11)</span>.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Always show Syllabus Exclusion Banner at top of any excluded chapter (Trace, Design, or Analyze) */}
            {activePillar !== 'trace' &&
              currentAlgorithm.syllabusInfo &&
              currentAlgorithm.syllabusInfo.status !== 'required' && (
                <div
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    currentAlgorithm.syllabusInfo.status === 'excluded'
                      ? 'bg-rose-950/40 border-rose-500/50 text-rose-100'
                      : 'bg-amber-950/35 border-amber-500/40 text-amber-100'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                          currentAlgorithm.syllabusInfo.status === 'excluded'
                            ? 'bg-rose-500/30 text-rose-200 border-rose-400/50'
                            : 'bg-amber-500/25 text-amber-200 border-amber-400/50'
                        }`}
                      >
                        {currentAlgorithm.syllabusInfo.status === 'excluded' ? (
                          <Ban className="w-3.5 h-3.5" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {currentAlgorithm.syllabusInfo.status === 'excluded'
                            ? 'EXCLUDED FROM SYLLABUS'
                            : 'PARTIAL SYLLABUS EXCLUSION'}
                        </span>
                      </span>
                      <span className="text-xs font-semibold">
                        {currentAlgorithm.syllabusInfo.reason}
                      </span>
                    </div>
                    {currentAlgorithm.syllabusInfo.affectedExams &&
                      currentAlgorithm.syllabusInfo.affectedExams.length > 0 && (
                        <div className="text-xs font-mono">
                          <span className="text-amber-300 font-bold">
                            ⚠️ Affected Past Exam Questions:{' '}
                          </span>
                          <span className="text-slate-300">
                            {currentAlgorithm.syllabusInfo.affectedExams.join(' • ')}
                          </span>
                        </div>
                      )}
                  </div>
                </div>
              )}

            {/* Algorithm Header Card (shown only in Trace mode; Analyze & Design modes focus on general principles & examples) */}
            {activePillar === 'trace' && (
              <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-indigo-950/30 p-5 sm:p-6 shadow-lg space-y-5">
                {/* Per-Algorithm Syllabus Exclusion / Partial Exclusion Banner */}
                {currentAlgorithm.syllabusInfo &&
                  currentAlgorithm.syllabusInfo.status !== 'required' && (
                    <div
                      className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        currentAlgorithm.syllabusInfo.status === 'excluded'
                          ? 'bg-rose-950/40 border-rose-500/50 text-rose-100'
                          : 'bg-amber-950/35 border-amber-500/40 text-amber-100'
                      }`}
                    >
                      <div className="space-y-2.5 w-full">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                              currentAlgorithm.syllabusInfo.status === 'excluded'
                                ? 'bg-rose-500/30 text-rose-200 border-rose-400/50'
                                : 'bg-amber-500/25 text-amber-200 border-amber-400/50'
                            }`}
                          >
                            {currentAlgorithm.syllabusInfo.status === 'excluded' ? (
                              <Ban className="w-3.5 h-3.5" />
                            ) : (
                              <AlertTriangle className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {currentAlgorithm.syllabusInfo.status === 'excluded'
                                ? 'EXCLUDED FROM SYLLABUS'
                                : 'PARTIAL SYLLABUS EXCLUSION'}
                            </span>
                          </span>
                          <span className="text-xs font-semibold">
                            {currentAlgorithm.syllabusInfo.reason}
                          </span>
                        </div>
                        <div className="text-xs space-y-1.5 font-mono leading-relaxed">
                          <div>
                            <span className="text-rose-300 font-bold">✗ Excluded Slides: </span>
                            <span className="text-slate-200">
                              {currentAlgorithm.syllabusInfo.excludedSlides}
                            </span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-bold">✓ Required Scope: </span>
                            <span className="text-slate-200">
                              {currentAlgorithm.syllabusInfo.requiredScope}
                            </span>
                          </div>
                          {currentAlgorithm.syllabusInfo.affectedExams &&
                            currentAlgorithm.syllabusInfo.affectedExams.length > 0 && (
                              <div className="pt-1">
                                <div className="text-amber-300 font-bold mb-1.5">
                                  ⚠️ Affected Past Exam Questions:
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {currentAlgorithm.syllabusInfo.affectedExams.map((examLabel, idx) => (
                                    <span
                                      key={idx}
                                      className="inline-block px-2 py-0.5 rounded-md bg-slate-950/80 border border-amber-500/30 text-[11px] text-slate-200"
                                    >
                                      {examLabel}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                        </div>
                      </div>
                    </div>
                  )}

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-3 w-full">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                        {currentAlgorithm.lectureFile}
                      </span>
                      {(() => {
                        const mC = currentAlgorithm.midtermCount ?? 0;
                        const fC = currentAlgorithm.finalCount ?? 0;
                        const getRecurrenceBadgeStyle = (cnt: number) => {
                          if (cnt >= 3) return 'bg-rose-500/25 text-rose-300 border-rose-500/50 font-bold';
                          if (cnt === 2) return 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold';
                          if (cnt === 1) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold';
                          return 'bg-slate-800 text-slate-400 border-slate-700 font-normal';
                        };
                        const mPct = Math.round((mC / TOTAL_MIDTERM_EXAMS) * 100);
                        const fPct = Math.round((fC / TOTAL_FINAL_EXAMS) * 100);
                        return (
                          <>
                            <span
                              className={`text-xs font-mono px-2.5 py-1 rounded-md border ${getRecurrenceBadgeStyle(mC)}`}
                              title={
                                currentAlgorithm.midtermPapers && currentAlgorithm.midtermPapers.length > 0
                                  ? `Midterm (${mC}/${TOTAL_MIDTERM_EXAMS} · ${mPct}%): ${currentAlgorithm.midtermPapers.join(' • ')}`
                                  : `0/${TOTAL_MIDTERM_EXAMS} Midterm appearances`
                              }
                            >
                              M: {mC}/{TOTAL_MIDTERM_EXAMS} Midterm{mC > 0 ? ` (${mPct}%)` : ''}
                            </span>
                            <span
                              className={`text-xs font-mono px-2.5 py-1 rounded-md border ${getRecurrenceBadgeStyle(fC)}`}
                              title={
                                currentAlgorithm.finalPapers && currentAlgorithm.finalPapers.length > 0
                                  ? `Final Exam (${fC}/${TOTAL_FINAL_EXAMS} · ${fPct}%): ${currentAlgorithm.finalPapers.join(' • ')}`
                                  : `0/${TOTAL_FINAL_EXAMS} Final appearances`
                              }
                            >
                              F: {fC}/{TOTAL_FINAL_EXAMS} Final{fC > 0 ? ` (${fPct}%)` : ''}
                            </span>
                            {currentHasTraceAssignment && (
                              <span
                                className="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/60 shadow-[0_0_10px_rgba(245,197,66,0.28)]"
                                title="Contains Assignment Questions (Lab Quiz Source)"
                              >
                                <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#F5C542]/25 border border-[#F5C542]/80 text-[10px] font-extrabold">
                                  A
                                </span>
                                <span>Assignment Q (Lab Quiz)</span>
                              </span>
                            )}
                          </>
                        );
                      })()}
                    </div>

                    {showDetails && (
                      <div>
                        <span className="inline-block text-xs font-mono px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          Indexing: {currentAlgorithm.indexingRule}
                        </span>
                      </div>
                    )}

                    <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight pt-1">
                      {currentAlgorithm.title}
                    </h1>

                    {showDetails && (
                      <>
                        <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/15 border border-indigo-500/30 text-[11px] font-mono font-semibold text-indigo-300 shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                            What It Does
                          </span>
                          <span className="text-slate-200 font-medium">
                            {ALGORITHM_CORE_PURPOSE[currentAlgorithm.id]}
                          </span>
                        </div>

                        {(() => {
                          const detail = ALGORITHM_DETAIL_CARDS[currentAlgorithm.id];
                          if (!detail) return null;
                          return (
                            <div className="mt-4 pt-4 border-t border-slate-800/90 space-y-4">
                              {/* Official Exam Formula Dashed Box */}
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
                                    Exam Formula &amp; Key Rule — {detail.formulaLabel}
                                  </span>
                                </div>
                                <div className="bg-white text-black border-2 border-dashed border-black rounded-sm px-4 sm:px-6 py-4 shadow-md overflow-x-auto">
                                  {detail.piecewise ? (
                                    <div className="inline-flex items-center gap-2 sm:gap-3 font-serif text-black min-w-fit">
                                      <span className="text-base sm:text-xl font-normal tracking-wide whitespace-nowrap">
                                        {detail.piecewise.lhs}
                                      </span>
                                      <svg
                                        viewBox="0 0 22 100"
                                        preserveAspectRatio="none"
                                        className="w-4 sm:w-5 self-stretch shrink-0 text-black"
                                        style={{ minHeight: `${Math.max(54, detail.piecewise.cases.length * 30)}px` }}
                                        aria-hidden="true"
                                      >
                                        <path
                                          d="M 19 2 C 11 2 11 8 11 18 L 11 39 C 11 46 8 50 3 50 C 8 50 11 54 11 61 L 11 82 C 11 92 11 98 19 98"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2.4"
                                          strokeLinecap="round"
                                        />
                                      </svg>
                                      <div className="flex flex-col justify-center gap-2 sm:gap-2.5">
                                        {detail.piecewise.cases.map((c, idx) => (
                                          <div
                                            key={idx}
                                            className="grid grid-cols-[minmax(140px,auto)_auto] items-baseline gap-x-6 sm:gap-x-10 text-sm sm:text-lg leading-snug"
                                          >
                                            <span className="font-normal whitespace-nowrap">
                                              {c.expr}
                                            </span>
                                            <span className="font-normal whitespace-nowrap text-slate-900">
                                              {c.cond}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="space-y-1.5 font-serif text-sm sm:text-base text-black">
                                      {detail.formulaLines?.map((line, idx) => (
                                        <div key={idx} className="leading-relaxed">
                                          {line}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Core Idea & Real-World Example Cards */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/25 p-3.5 space-y-1.5">
                                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">
                                    <Lightbulb className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                                    Core Idea (Quick Recall)
                                  </div>
                                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                    {detail.coreIdea}
                                  </p>
                                </div>

                                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 space-y-1.5">
                                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                                    <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                    Real-World Example
                                  </div>
                                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                    {detail.realWorldExample}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Active Pillar View */}
            {activePillar === 'trace' && (
              <TraceView
                algorithm={currentAlgorithm}
                steps={traceSteps}
                currentStepIdx={currentStepIdx}
                setCurrentStepIdx={setCurrentStepIdx}
                selectedExampleId={selectedExampleId}
                onSelectExample={handleSelectExample}
                customInputs={customInputs}
                onCustomInputChange={handleCustomInputChange}
                onApplyCustomInputs={handleApplyCustomInputs}
                onGenerateRandomExam={handleGenerateRandomExam}
                randomExamSummary={randomExamSummary}
                showDetails={showDetails}
              />
            )}
            {activePillar === 'design' && <DesignView algorithm={currentAlgorithm} />}
            {activePillar === 'analyze' && <AnalyzeView algorithm={currentAlgorithm} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
