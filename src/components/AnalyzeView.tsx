import React, { useState } from 'react';
import type { AlgorithmMeta } from '../types/algorithm';
import { EXAM_LOOP_SUMMATION_PROBLEMS } from '../data/curriculumIndex';
import {
  EXTRA_ANALYZE_QUESTIONS,
  type ArchiveComplexityQuestion,
} from '../data/assignmentsAndSlidesData';
import {
  Activity,
  Cpu,
  Sigma,
  CheckCircle2,
  FileText,
} from 'lucide-react';

interface AnalyzeViewProps {
  algorithm: AlgorithmMeta;
}

interface SimpleSolvedExample {
  id: string;
  category: 'Summation Formula' | 'Loop Analysis (Exam)';
  title: string;
  source: string;
  problemStatement: string;
  codeOrMath: string[];
  basicOp?: string;
  steps: {
    stepTitle: string;
    formula: string;
    explanation: string;
  }[];
  finalAnswer: string;
}

const SIMPLE_SOLVED_EXAMPLES: SimpleSolvedExample[] = [
  {
    id: 'slide-123-const',
    category: 'Summation Formula',
    title: 'Example 1: Constant Summation from k = 0 to n',
    source: 'File 01 — Slide 123 Review Question #51',
    problemStatement: 'Find the closed-form value of the summation Σ (from k = 0 to n) of 3:',
    codeOrMath: ['∑_{k = 0}^{n} 3 = ?'],
    steps: [
      {
        stepTitle: 'Step 1: Factor out the constant 3',
        formula: '∑_{k = 0}^{n} 3 = 3 × ∑_{k = 0}^{n} 1',
        explanation: 'Pull the constant out of the Σ.',
      },
      {
        stepTitle: 'Step 2: Apply the Upper − Lower + 1 rule',
        formula: '∑_{k = 0}^{n} 1 = (n − 0 + 1) = n + 1',
        explanation: 'k = 0 to n has n + 1 terms, not n.',
      },
      {
        stepTitle: 'Step 3: Multiply by 3',
        formula: '3 × (n + 1) = 3n + 3',
        explanation: 'Distribute 3 over (n + 1).',
      },
    ],
    finalAnswer: '3n + 3',
  },
  {
    id: 'slide-124-linear',
    category: 'Summation Formula',
    title: 'Example 2: Linear Summation Σ (k − 1)',
    source: 'File 01 — Slide 124 Review Question #52',
    problemStatement: 'Find the expansion of the summation Σ (from k = 0 to n) of (k − 1):',
    codeOrMath: ['∑_{k = 0}^{n} (k − 1) = ?'],
    steps: [
      {
        stepTitle: 'Step 1: Split the summation into two parts',
        formula: '∑_{k = 0}^{n} (k − 1) = ∑_{k = 0}^{n} k − ∑_{k = 0}^{n} 1',
        explanation: 'Split the linear term k from the constant 1.',
      },
      {
        stepTitle: 'Step 2: Substitute the Arithmetic Series formula for Σ k',
        formula: '∑_{k = 0}^{n} k = n(n + 1) / 2 = (n² + n) / 2',
        explanation: 'Starting at k = 0 adds nothing: 1 + 2 + … + n = n(n + 1) / 2.',
      },
      {
        stepTitle: 'Step 3: Combine over a common denominator 2',
        formula: 'Slide shortcut: (n² + n)/2 − 1 = (n² + n − 2) / 2   |   Exact math: (n² + n)/2 − (n + 1) = (n² − n − 2) / 2',
        explanation:
          'Slide Q52 treats the "- 1" outside the sum: (n² + n)/2 − 1 = (n² + n − 2)/2.',
      },
    ],
    finalAnswer: '(n² + n − 2) / 2  (Slide Q52 Key)',
  },
  {
    id: 'slide-125-cancel',
    category: 'Summation Formula',
    title: 'Example 3: Canceling Two Summations',
    source: 'File 01 — Slide 125 Review Question #53',
    problemStatement: 'Simplify the difference between the two summations:',
    codeOrMath: ['∑_{k = 0}^{n − 2} k  −  ∑_{k = 2}^{n − 1} k = ?'],
    steps: [
      {
        stepTitle: 'Step 1: Write out the terms of the first summation (k = 0 to n − 2)',
        formula: '∑_{k = 0}^{n − 2} k = 0 + 1 + [2 + 3 + ... + (n − 2)]',
        explanation: 'Keep 0 + 1; the shared middle is [2 … n − 2].',
      },
      {
        stepTitle: 'Step 2: Write out the terms of the second summation (k = 2 to n − 1)',
        formula: '∑_{k = 2}^{n − 1} k = [2 + 3 + ... + (n − 2)] + (n − 1)',
        explanation: 'Same middle [2 … n − 2], plus the last term (n − 1).',
      },
      {
        stepTitle: 'Step 3: Subtract and cancel the identical middle terms [2 ... n − 2]',
        formula: '(0 + 1) − (n − 1) = 1 − n + 1 = 2 − n',
        explanation: 'The middle cancels, leaving 1 − (n − 1) = 2 − n.',
      },
    ],
    finalAnswer: '2 − n',
  },
  {
    id: 'simple-single-loop',
    category: 'Loop Analysis (Exam)',
    title: 'Example 4: Simple Single Loop Analysis',
    source: 'File 02 — Sequential Search / Array Sum',
    problemStatement: 'Find the time complexity C(n) for counting the basic operation in a single loop:',
    codeOrMath: [
      's ← 0',
      'for i ← 0 to n − 1 do',
      '    s ← s + A[i]    // Basic Operation: Addition',
    ],
    basicOp: 'Addition (s + A[i]) inside the loop',
    steps: [
      {
        stepTitle: 'Step 1: Set up the summation for the loop bounds',
        formula: 'C(n) = ∑_{i = 0}^{n − 1} 1',
        explanation: 'i runs 0 → n − 1, one addition each time.',
      },
      {
        stepTitle: 'Step 2: Apply the rule (Upper − Lower + 1)',
        formula: 'C(n) = (n − 1) − 0 + 1 = n',
        explanation: 'Exact count of basic operations.',
      },
    ],
    finalAnswer: 'C(n) = n ∈ Θ(n)',
  },
  {
    id: 'simple-nested-loop',
    category: 'Loop Analysis (Exam)',
    title: 'Example 5: Simple Nested Loop (Triangular Loop)',
    source: 'File 02 & File 03 — Selection / Comparison Counting Sort',
    problemStatement: 'Set up and solve the summation for a nested loop where j starts at i + 1:',
    codeOrMath: [
      'for i ← 0 to n − 2 do',
      '    for j ← i + 1 to n − 1 do',
      '        if A[i] < A[j] then ...   // Basic Operation: Comparison',
    ],
    basicOp: 'Key Comparison (A[i] < A[j]) in the inner loop',
    steps: [
      {
        stepTitle: 'Step 1: Write the double summation (outer loop i, inner loop j)',
        formula: 'C(n) = ∑_{i = 0}^{n − 2} ∑_{j = i + 1}^{n − 1} 1',
        explanation: 'One comparison per inner iteration.',
      },
      {
        stepTitle: 'Step 2: Evaluate the inner summation using (Upper − Lower + 1)',
        formula: 'C(n) = ∑_{i = 0}^{n − 2} [ (n − 1) − (i + 1) + 1 ] = ∑_{i = 0}^{n − 2} (n − 1 − i)',
        explanation: 'Inner loop runs n − 1 times for i = 0, n − 2 for i = 1, … down to 1.',
      },
      {
        stepTitle: 'Step 3: Apply the Arithmetic Series formula Σ k = n(n − 1) / 2',
        formula: 'C(n) = (n − 1) + (n − 2) + ... + 1 = n(n − 1) / 2 ≈ ½ n²',
        explanation: 'Sum of 1 … n − 1 is n(n − 1) / 2.',
      },
    ],
    finalAnswer: 'C(n) = n(n − 1) / 2 ∈ Θ(n²)',
  },
  {
    id: 'exam-mystry-loop',
    category: 'Loop Analysis (Exam)',
    title: 'Example 6: Past Exam Question — Algorithm Mystry(C, v, n)',
    source: 'Fall 2020 MidTerm Q4 & Fall 2025 MidTerm Q5',
    problemStatement: 'Find the Worst-Case and Best-Case time complexity of Algorithm Mystry(C, v, n):',
    codeOrMath: [
      'Algorithm Mystry(C, v, n)',
      'for i ← 1 to n do',
      '    x ← C[i];  j ← i − 1',
      '    while j ≥ 0 and C[j] > v do',
      '        C[j + 1] ← C[j]',
      '        j ← j − 1',
      '    C[j + 1] ← x',
    ],
    basicOp: 'Comparison C[j] > v in the while loop',
    steps: [
      {
        stepTitle: 'Step 1: Worst-Case Setup (when C[j] > v is always true)',
        formula: 'C_worst(n) = ∑_{i = 1}^{n} ∑_{j = 0}^{i − 1} 1',
        explanation: 'Worst case: j slides from i − 1 down to 0, so the inner loop runs i times.',
      },
      {
        stepTitle: 'Step 2: Solve the Worst-Case Summation',
        formula: 'C_worst(n) = ∑_{i = 1}^{n} (i − 1 − 0 + 1) = ∑_{i = 1}^{n} i = n(n + 1) / 2 ∈ Θ(n²)',
        explanation: 'Arithmetic series: Σ i = n(n + 1) / 2.',
      },
      {
        stepTitle: 'Step 3: Solve the Best-Case Summation (when C[j] ≤ v immediately)',
        formula: 'C_best(n) = ∑_{i = 1}^{n} 1 = n ∈ Θ(n)',
        explanation: 'Best case: C[j] > v fails immediately, so one comparison per i.',
      },
    ],
    finalAnswer: 'Worst Case: n(n + 1)/2 ∈ Θ(n²)  |  Best Case: n ∈ Θ(n)',
  },
  {
    id: 'matrix-multiplication-loop',
    category: 'Loop Analysis (Exam)',
    title: 'Example 7: Matrix Multiplication (Triple Nested Loop)',
    source: 'File 01 Slide 56 & Levitin Section 2.3',
    problemStatement: 'Find the multiplication count M(n) for two n × n matrices:',
    codeOrMath: [
      'Algorithm MatrixMultiplication(A, B, n)',
      'for i ← 0 to n − 1 do',
      '    for j ← 0 to n − 1 do',
      '        C[i, j] ← 0.0',
      '        for k ← 0 to n − 1 do',
      '            C[i, j] ← C[i, j] + A[i, k] ∗ B[k, j]',
    ],
    basicOp: 'Multiplication (A[i, k] ∗ B[k, j]) inside innermost loop',
    steps: [
      {
        stepTitle: 'Step 1: Set up the triple summation (i, j, k)',
        formula: 'M(n) = ∑_{i = 0}^{n − 1} ∑_{j = 0}^{n − 1} ∑_{k = 0}^{n − 1} 1',
        explanation: 'Each of the 3 independent loops runs from 0 to n − 1.',
      },
      {
        stepTitle: 'Step 2: Solve the inner loop over k',
        formula: '∑_{k = 0}^{n − 1} 1 = (n − 1) − 0 + 1 = n',
        explanation: 'n multiplications per (i, j) pair.',
      },
      {
        stepTitle: 'Step 3: Solve the middle and outer loops',
        formula: 'M(n) = ∑_{i = 0}^{n − 1} ∑_{j = 0}^{n − 1} n = ∑_{i = 0}^{n − 1} n² = n × n² = n³',
        explanation: 'Middle loop adds n across n passes (n²); outer loop adds n² across n passes (n³).',
      },
    ],
    finalAnswer: 'M(n) = n³ ∈ Θ(n³)',
  },
  {
    id: 'logarithmic-while-loop',
    category: 'Loop Analysis (Exam)',
    title: 'Example 8: While Loop with Halving (Binary Count)',
    source: 'File 01 Slide 69 & Levitin Section 2.3',
    problemStatement: 'Find C(n) when n is repeatedly halved:',
    codeOrMath: [
      'Algorithm CountBits(n)',
      'count ← 1',
      'while n > 1 do',
      '    count ← count + 1',
      '    n ← ⌊n / 2⌋    // Basic Operation: Integer Division',
      'return count',
    ],
    basicOp: 'Integer division (⌊n / 2⌋) / loop check',
    steps: [
      {
        stepTitle: 'Step 1: Track n after each pass',
        formula: 'Pass 1: n/2   |   Pass 2: n/2²   |   Pass 3: n/2³   ...   Pass i: n/2ⁱ',
        explanation: 'Each iteration halves n, leaving ≈ n / 2ⁱ after i passes.',
      },
      {
        stepTitle: 'Step 2: Solve for stopping condition',
        formula: 'n / 2ⁱ ≤ 1   ⇒   2ⁱ ≥ n   ⇒   i = ⌊log₂ n⌋ = ⌊lg n⌋',
        explanation: 'Loop exits when n ≤ 1, after ⌊log₂ n⌋ halvings.',
      },
      {
        stepTitle: 'Step 3: State final complexity',
        formula: 'C(n) = ⌊log₂ n⌋ + 1 = ⌊lg n⌋ + 1 ∈ Θ(log n)',
        explanation: 'Rule: dividing input by a constant factor (> 1) per step gives Θ(log n).',
      },
    ],
    finalAnswer: 'C(n) = ⌊log₂ n⌋ + 1 ∈ Θ(log n)',
  },
];

interface PastExamComplexityQuestion extends ArchiveComplexityQuestion {}

const PAST_EXAM_COMPLEXITY_QUESTIONS: PastExamComplexityQuestion[] = [
  ...EXAM_LOOP_SUMMATION_PROBLEMS.map((p) => {
    const isFinal = p.examSource.toLowerCase().includes('final');
    const examType: 'M' | 'F' | 'S' = p.examType === 'Slide' ? 'S' : isFinal ? 'F' : 'M';
    return {
      id: p.id,
      examType,
      slideExerciseLabel: p.examType === 'Slide' ? p.examSource : undefined,
      examPaper: p.examSource,
      marks: p.examType === 'Slide' ? 'Slide Exercise' : '4 Marks',
      title: p.title,
      questionPrompt: 'Formal asymptotic analysis:',
      codeOrFormulaBlock: p.pseudocode.join('\n'),
      howToSolveSteps: p.steps.map((st) =>
        st.explanation && st.explanation.startsWith('Since ')
          ? `${st.equation}   // ${st.explanation}`
          : st.equation
      ),
      finalAnswer: p.finalResult,
    };
  }),
  {
    id: 'm-winter2023-q3-btree-height-bound',
    examType: 'M',
    examPaper: 'Winter 2023 MidTerm Q3 & Fall 2023 MidTerm Q2',
    marks: '4 Marks',
    title: 'B-Tree Height Upper Bound & Complexity O(log_m n)',
    questionPrompt:
      'State the height upper bound h for a B-Tree of order m with n keys, and show why Search, Insert, and Delete run in Θ(log n) time.',
    codeOrFormulaBlock: `Height Upper Bound (Order m, n Keys):
  h ≤ ⌊ log_{⌈m/2⌉} ((n + 1) / 2) ⌋ + 1

Minimum Keys per Level (Root = Level 1):
  Level 1 (Root): ≥ 1 key (≥ 2 children)
  Level 2:        ≥ 2 · (⌈m/2⌉ - 1) keys
  Level 3:        ≥ 2 · ⌈m/2⌉ · (⌈m/2⌉ - 1) keys
  Total n ≥ 2 · ⌈m/2⌉^(h - 1) - 1`,
    howToSolveSteps: [
      'Minimum degree: let c = ⌈m/2⌉ (min children per non-root internal node; root ≥ 2).',
      'Geometric sum: n ≥ 1 + 2(c - 1)(1 + c + ... + c^{h-2}) = 2·c^{h-1} - 1.',
      'Solve for h: c^{h-1} ≤ (n + 1)/2 ⇒ h ≤ ⌊log_{⌈m/2⌉}((n + 1)/2)⌋ + 1.',
      'Disk I/O: Search, Insert, and Delete follow one root-to-leaf path (≤ h pages) → O(log_m n) = O(log n).',
    ],
    finalAnswer: 'h ≤ ⌊log_{⌈m/2⌉}((n + 1)/2)⌋ + 1 ∈ O(log_m n)',
  },
  {
    id: 'f-winter2023-q1a-hashing-complexity',
    examType: 'F',
    examPaper: 'Winter 2023 Final Exam Q1(a)',
    marks: '4 Marks',
    title: 'Hashing Load Factor α & Probe Complexity',
    questionPrompt:
      'Define load factor α (m slots, n keys) and compare average probes for successful (S) and unsuccessful (U) search in Open vs. Closed Hashing.',
    codeOrFormulaBlock: `Load Factor:  α = n / m
Open Hashing (Separate Chaining):
  • Successful Search:   S ≈ 1 + α / 2    ∈ Θ(1) if α ≈ 1
  • Unsuccessful Search: U = α            ∈ Θ(1) if α ≈ 1
Closed Hashing (Linear Probing, requires α < 1):
  • Successful Search:   S ≈ ½ (1 + 1 / (1 - α))
  • Unsuccessful Search: U ≈ ½ (1 + 1 / (1 - α)²)`,
    howToSolveSteps: [
      'Load factor: α = n / m (keys per table slot).',
      'Open Hashing: average chain length is α ⇒ U = α and S ≈ 1 + α/2.',
      'Closed Hashing (Linear Probing): requires α < 1; as α → 1, clustering blows up probes via 1/(1 - α)².',
      'Worst case: if all n keys hash to one bucket/cluster, both degrade to Θ(n).',
    ],
    finalAnswer: 'Avg: Θ(1) when α is constant | Worst-Case: Θ(n)',
  },
  {
    id: 'f-spring2021-q2-q4a-dijkstra-prim-complexity',
    examType: 'F',
    examPaper: 'Spring 2021 Final Exam Q2 & Q4(a)',
    marks: '6 Marks',
    title: 'Dijkstra & Prim Complexity: Matrix + Array vs. List + Min-Heap',
    questionPrompt:
      'Compare Prim’s and Dijkstra’s time complexity for: (1) Weight Matrix + Unordered Array PQ, and (2) Adjacency Lists + Binary Min-Heap PQ.',
    codeOrFormulaBlock: `1. Weight Matrix + Unordered Array PQ
  • Extract min u* (|V| times):    |V| × O(|V|) = Θ(|V|²)
  • Scan row u* to update keys:    |V| × O(|V|) = Θ(|V|²)
  ⇒ Total = Θ(|V|²)

2. Adjacency Lists + Binary Min-Heap PQ
  • |V| DeleteMin(Q) calls:        |V| × O(log |V|) = O(|V| log |V|)
  • |E| DecreaseKey(Q) updates:    |E| × O(log |V|) = O(|E| log |V|)
  ⇒ Total = O((|V| + |E|) log |V|) = O(|E| log |V|) (connected graphs)`,
    howToSolveSteps: [
      'Two costs: (A) |V| DeleteMin calls to pick fringe vertex u*, and (B) |E| edge relaxations/key updates.',
      'Matrix + Array: each DeleteMin scans O(|V|) entries and scanning row u* takes Θ(|V|) ⇒ |V|·Θ(|V|) = Θ(|V|²).',
      'Adj Lists + Min-Heap: |V| DeleteMin calls take O(|V| log |V|); |E| DecreaseKey updates take O(|E| log |V|).',
      'Sum (connected): O((|V| + |E|) log |V|) = O(|E| log |V|) since |E| ≥ |V| - 1.',
    ],
    finalAnswer: 'Matrix + Array: Θ(|V|²)  |  Adj List + Min-Heap: O(|E| log |V|)',
  },
  {
    id: 'f-fall2025cfe-q2c-knapsack-pseudopolynomial',
    examType: 'F',
    examPaper: 'Fall 2025 CFE Final Exam Q2(c)',
    marks: '4 Marks',
    title: 'Why DP 0-1 Knapsack Θ(nW) is Pseudo-Polynomial',
    questionPrompt:
      'DP 0-1 Knapsack solves table F[0..n, 0..W] in Θ(nW) time. Explain why Θ(nW) is pseudo-polynomial rather than true polynomial time.',
    codeOrFormulaBlock: `DP Table Size & Time:  Θ(n · W)
Binary Input Size of W:
  b = ⌊log₂ W⌋ + 1 bits   ⇒   W ≈ 2^b
Time in terms of bit-length b:
  Θ(n · W) = Θ(n · 2^b)   (Exponential in b!)`,
    howToSolveSteps: [
      'Table cost: n × W cells × O(1) per cell = Θ(nW) time and Θ(nW) space.',
      'Input bit-length: capacity W is encoded in b = ⌊log₂ W⌋ + 1 binary bits.',
      'Express W in bits: W = Θ(2^b).',
      'Substitute W: Θ(nW) = Θ(n · 2^b), which is exponential in input size b (pseudo-polynomial).',
    ],
    finalAnswer: 'Θ(nW) = Θ(n · 2^{log₂ W}) — Pseudo-Polynomial (exponential in bit-length of W)',
  },
  {
    id: 'f-fall2025cfe-q3b-kruskal-union-find-complexity',
    examType: 'F',
    examPaper: 'Fall 2025 CFE Final Exam Q3(b)',
    marks: '4 Marks',
    title: 'Kruskal’s MST Complexity with Union-Find',
    questionPrompt:
      'Break down Kruskal’s time complexity on G = (V, E) using Disjoint-Set (Union-Find) cycle detection.',
    codeOrFormulaBlock: `Phase 1 (Sort |E| edges):       T_sort = O(|E| log |E|)
Phase 2 (MakeSet |V| vertices): T_init = Θ(|V|)
Phase 3 (Scan edges: ≤ 2|E| Finds + ≤ |V|-1 Unions):
  T_uf ≈ O(|E| α(|V|)) ≪ O(|E| log |E|)
Total Time:
  T_total = O(|E| log |E|) = O(|E| log |V|)   (|E| ≤ |V|² ⇒ log |E| ≤ 2 log |V|)`,
    howToSolveSteps: [
      'Phase 1 (Sort): sorting |E| edges by weight takes O(|E| log |E|).',
      'Phase 2 (Init): |V| MakeSet calls take Θ(|V|).',
      'Phase 3 (Union-Find): ≤ 2|E| Finds + (|V|-1) Unions take nearly linear O(|E| log* |V|) with rank + path compression.',
      'Dominant term: sorting dominates ⇒ O(|E| log |E|) = O(|E| log |V|) since |E| ≤ |V|².',
    ],
    finalAnswer: 'Dominated by Edge Sorting: O(|E| log |E|) = O(|E| log |V|)',
  },
  {
    id: 'f-warshall-floyd-obst-cubic-complexity',
    examType: 'F',
    examPaper: 'Fall 2025 CFE Final Q2(b) & Question Pool',
    marks: '4 Marks',
    title: 'Warshall, Floyd, MCM & OBST — Cubic Θ(n³) Time',
    questionPrompt:
      'Compare the triple nested loop summations of Warshall/Floyd against the diagonal loops of Matrix Chain (MCM) and Optimal BST (OBST).',
    codeOrFormulaBlock: `1. Warshall & Floyd (Full Loops k, i, j = 1..n):
   C(n) = ∑_{k=1}^n ∑_{i=1}^n ∑_{j=1}^n 1 = n³ ∈ Θ(n³) Time, Θ(n²) Space

2. MCM & OBST (Diagonal Loops):
   C(n) = ∑_{l=2}^n ∑_{i=1}^{n-l+1} ∑_{k=i}^{i+l-2} 1 = ∑_{l=2}^n (n - l + 1)(l - 1)
        = (n³ - n) / 6 ≈ ⅙ n³ ∈ Θ(n³) Time, Θ(n²) Space`,
    howToSolveSteps: [
      'Warshall/Floyd: 3 full loops (1..n) with O(1) update ⇒ n³ ∈ Θ(n³) time, Θ(n²) in-place space.',
      'MCM/OBST: outer chain length l = 2..n, start i = 1..n-l+1, split k = i..j-1.',
      'Sum over diagonals: ∑(n - l + 1)(l - 1) simplifies to (n³ - n)/6 ∈ Θ(n³) time and Θ(n²) table space.',
    ],
    finalAnswer: 'All four run in Cubic Time Θ(n³) and Quadratic Space Θ(n²)',
  },
];

const ALL_COMPLEXITY_QUESTIONS: PastExamComplexityQuestion[] = [
  ...EXTRA_ANALYZE_QUESTIONS.filter((q) => q.examType === 'A'),
  ...PAST_EXAM_COMPLEXITY_QUESTIONS,
  ...EXTRA_ANALYZE_QUESTIONS.filter((q) => q.examType !== 'A'),
];

/**
 * Renders a stacked, hand-written style summation sign:
 *      upper
 *        Σ
 *      lower
 * Supports the notations `∑_{lower}^{upper}` and `∑_(lower to upper)` inside plain text.
 */
const SIGMA_PATTERN = /∑_(?:\{([^}]*)\}\^\{([^}]*)\}|\(([^)]*?) to ([^)]*)\))/g;

const StackedSigma: React.FC<{ lower: string; upper: string }> = ({ lower, upper }) => (
  <span className="mx-1.5 inline-flex flex-col items-center align-middle leading-none">
    <span className="text-[10px] text-amber-300">{upper}</span>
    <span className="text-3xl font-light leading-[1.1] text-white">∑</span>
    <span className="text-[10px] text-amber-300">{lower}</span>
  </span>
);

const MathLine: React.FC<{ text: string }> = ({ text }) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(SIGMA_PATTERN)) {
    const idx = match.index ?? 0;
    if (idx > last) parts.push(<span key={key++}>{text.slice(last, idx)}</span>);
    const lower = match[1] ?? match[3] ?? '';
    const upper = match[2] ?? match[4] ?? '';
    parts.push(<StackedSigma key={key++} lower={lower} upper={upper} />);
    last = idx + match[0].length;
  }
  if (last < text.length) parts.push(<span key={key++}>{text.slice(last)}</span>);
  return <span className="whitespace-pre-wrap">{parts}</span>;
};

/** Interactive "how a human reads and expands a Σ" mini-lab */
const SigmaReadingLab: React.FC = () => {
  const [lo, setLo] = useState(1);
  const [hi, setHi] = useState(5);
  const [expr, setExpr] = useState<'1' | 'k' | 'k²'>('k');

  const safeHi = Math.max(lo, hi);
  const ks: number[] = [];
  for (let k = lo; k <= safeHi && ks.length < 50; k++) ks.push(k);
  const term = (k: number) => (expr === '1' ? 1 : expr === 'k' ? k : k * k);
  const total = ks.reduce((s, k) => s + term(k), 0);
  const count = safeHi - lo + 1;

  const shown = ks.length > 7 ? [...ks.slice(0, 3), null, ...ks.slice(-2)] : ks;

  return (
    <div className="rounded-xl border border-amber-500/30 bg-slate-950/90 p-4 space-y-4">
      <div>
        <div className="text-xs font-mono font-bold uppercase text-amber-300">
          Read a Σ like a for-loop
        </div>
        <p className="mt-1 text-xs text-slate-400">
          <strong className="text-white">bottom</strong> = start, <strong className="text-white">top</strong> = stop,{' '}
          <strong className="text-white">right</strong> = what you add each time.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900 p-3">
          <div className="flex flex-wrap items-center justify-center gap-2 py-2 font-mono text-lg text-white">
            <StackedSigma lower={`k = ${lo}`} upper={String(safeHi)} />
            <span className="text-amber-200">{expr}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <label className="flex items-center gap-1.5">
              start
              <input
                type="number"
                value={lo}
                min={0}
                max={20}
                onChange={(e) => setLo(Math.min(20, Math.max(0, Number(e.target.value) || 0)))}
                className="w-14 rounded border border-slate-700 bg-slate-950 px-1.5 py-1 text-white"
              />
            </label>
            <label className="flex items-center gap-1.5">
              stop
              <input
                type="number"
                value={hi}
                min={0}
                max={30}
                onChange={(e) => setHi(Math.min(30, Math.max(0, Number(e.target.value) || 0)))}
                className="w-14 rounded border border-slate-700 bg-slate-950 px-1.5 py-1 text-white"
              />
            </label>
            <div className="flex gap-1">
              {(['1', 'k', 'k²'] as const).map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setExpr(e)}
                  className={`rounded border px-2 py-1 font-mono cursor-pointer ${
                    expr === e
                      ? 'border-amber-400 bg-amber-500/20 text-white'
                      : 'border-slate-700 bg-slate-950 text-slate-400'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          <pre className="overflow-x-auto rounded bg-slate-950 p-2.5 font-mono text-[11px] leading-relaxed text-emerald-200">
{`total ← 0
for k ← ${lo} to ${safeHi} do
    total ← total + ${expr}`}
          </pre>
        </div>

        <div className="space-y-2.5 rounded-lg border border-slate-800 bg-slate-900 p-3 text-xs">
          <div className="font-bold text-indigo-300">1. Write out the terms</div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm text-white">
            {shown.map((k, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="text-slate-500">+</span>}
                {k === null ? (
                  <span className="text-slate-400">…</span>
                ) : (
                  <span className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5">
                    {expr === '1' ? '1' : expr === 'k' ? k : `${k}²`}
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="font-bold text-indigo-300">2. Count the terms: upper − lower + 1</div>
          <div className="rounded border border-slate-800 bg-slate-950 px-2.5 py-1.5 font-mono text-white">
            {safeHi} − {lo} + 1 = <span className="font-bold text-emerald-300">{count}</span> terms
          </div>
          <div className="font-bold text-indigo-300">3. Add them up</div>
          <div className="rounded border border-emerald-500/40 bg-emerald-950/30 px-2.5 py-1.5 font-mono font-bold text-white">
            Total = {total}
            {expr === 'k' && lo === 1 && (
              <span className="ml-2 font-normal text-emerald-300">
                check: n(n+1)/2 = {safeHi}·{safeHi + 1}/2 = {(safeHi * (safeHi + 1)) / 2}
              </span>
            )}
            {expr === '1' && (
              <span className="ml-2 font-normal text-emerald-300">(every term is 1, so total = count)</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AnalyzeView: React.FC<AnalyzeViewProps> = ({ algorithm }) => {
  const [activeSection, setActiveSection] = useState<'cheatsheet' | 'examples' | 'questions'>('cheatsheet');
  const [selectedExampleId, setSelectedExampleId] = useState<string>(SIMPLE_SOLVED_EXAMPLES[0].id);
  const [examFilter, setExamFilter] = useState<'all' | 'A' | 'M' | 'F' | 'S'>('all');
  const [revealedStepsById, setRevealedStepsById] = useState<Record<string, number>>({});

  const activeExample =
    SIMPLE_SOLVED_EXAMPLES.find((ex) => ex.id === selectedExampleId) || SIMPLE_SOLVED_EXAMPLES[0];

  const assignmentAnalysisCount = ALL_COMPLEXITY_QUESTIONS.filter((q) => q.examType === 'A').length;
  const midtermAnalysisCount = ALL_COMPLEXITY_QUESTIONS.filter((q) => q.examType === 'M').length;
  const finalAnalysisCount = ALL_COMPLEXITY_QUESTIONS.filter((q) => q.examType === 'F').length;
  const slideAnalysisCount = ALL_COMPLEXITY_QUESTIONS.filter((q) => q.examType === 'S').length;
  const filteredExamComplexityQuestions = ALL_COMPLEXITY_QUESTIONS.filter((q) => {
    if (examFilter === 'A') return q.examType === 'A';
    if (examFilter === 'M') return q.examType === 'M';
    if (examFilter === 'F') return q.examType === 'F';
    if (examFilter === 'S') return q.examType === 'S';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* General Exam Analysis Hub Header (General Exam Solving Guide & Methodology) */}
      <div className="rounded-2xl border border-indigo-500/35 bg-slate-900/95 p-5 sm:p-6 space-y-4 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-indigo-500/20 border border-indigo-500/40 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-300">
                General Exam Analysis Guide
              </span>
              <span className="rounded-md bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-300">
                {PAST_EXAM_COMPLEXITY_QUESTIONS.length} Past Exam Questions
              </span>
              <span className="rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
                Summations &amp; Loop Analysis
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Complexity Analysis Guide
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
              Find the basic operation, set up the summation, solve it, state Θ. Choose a focused tab below.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2 bg-slate-950/90 p-1.5 rounded-xl border border-slate-800 w-fit">
              <button
                type="button"
                onClick={() => setActiveSection('cheatsheet')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-mono font-bold transition cursor-pointer ${
                  activeSection === 'cheatsheet'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <span>📐 Cheat Sheet &amp; Laws</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('examples')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-mono font-bold transition cursor-pointer ${
                  activeSection === 'examples'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <span>💡 Worked Examples ({SIMPLE_SOLVED_EXAMPLES.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('questions')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-mono font-bold transition cursor-pointer ${
                  activeSection === 'questions'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <span>📝 Exam &amp; Assignment Qs ({ALL_COMPLEXITY_QUESTIONS.length})</span>
              </button>
            </div>
          </div>

          {/* Quick Methodology Steps Card */}
          <div className="shrink-0 flex flex-wrap lg:flex-col gap-2 font-mono text-xs">
            <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-slate-200">
              <strong className="text-indigo-300">1.</strong> Find basic op &amp; loop bounds
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-slate-200">
              <strong className="text-amber-300">2.</strong> Set up the summation Σ
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-slate-200">
              <strong className="text-emerald-300">3.</strong> Solve it &amp; state Θ(g(n))
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: Quick Summary of Analysis Rules & Summation Laws (From Lecture Slides 01 & 02) */}
      {activeSection === 'cheatsheet' && (
      <div className="rounded-2xl border border-indigo-500/30 bg-slate-900/90 p-5 sm:p-6 space-y-5 shadow-lg">
        <div className="border-b border-slate-800 pb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-indigo-500/20 border border-indigo-500/40 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-300">
                CPCS-324 Cheat Sheet
              </span>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Analysis Cheat Sheet
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              The formulas you need on the exam.
            </p>
          </div>
        </div>

        {/* Row 1: Core Running Time Law, Trade-off, Classifications, Log Bases */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Running Time & Trade-off */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 space-y-2">
            <div className="text-xs font-mono font-bold uppercase text-indigo-300 flex items-center gap-1.5">
              <Cpu className="w-4 h-4" />
              1. Running Time Law
            </div>
            <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5 font-mono text-xs text-white space-y-1">
              <div className="text-amber-300 font-bold">T(n) ≈ c_op × C(n)</div>
              <div className="text-[11px] text-slate-300">• T(n): running time</div>
              <div className="text-[11px] text-slate-300">• c_op: time of one basic operation</div>
              <div className="text-[11px] text-slate-300">• C(n): how many times it runs</div>
            </div>
            <div className="rounded-lg bg-indigo-500/10 border border-indigo-500/30 px-3 py-1.5 font-mono text-xs text-indigo-200">
              <strong>Trade-off:</strong> more memory ⇒ less time
            </div>
          </div>

          {/* Card 2: Best / Worst / Average & Logarithms */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 space-y-2">
            <div className="text-xs font-mono font-bold uppercase text-emerald-300 flex items-center gap-1.5">
              <Activity className="w-4 h-4" />
              2. Cases &amp; Log Bases
            </div>
            <div className="space-y-1 text-xs text-slate-300">
              <div>
                • <strong className="text-emerald-300">Best:</strong> minimum time / space
              </div>
              <div>
                • <strong className="text-indigo-300">Average:</strong> typical time / space
              </div>
              <div>
                • <strong className="text-amber-300">Worst:</strong> maximum time / space
              </div>
            </div>
            <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5 font-mono text-xs space-y-1 mt-2">
              <div className="text-slate-400 text-[10px] uppercase font-bold">Log notation:</div>
              <div className="text-white">• <code>log n</code> = base 10</div>
              <div className="text-white">• <code>lg n</code>  = base 2</div>
              <div className="text-white">• <code>ln n</code>  = base e ≈ 2.718</div>
            </div>
          </div>

          {/* Card 3: Standard Basic Operations Table (Slide 56) */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 space-y-2">
            <div className="text-xs font-mono font-bold uppercase text-amber-300 flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              3. Basic Operation by Problem
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="rounded bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <strong className="text-white">Searching a list:</strong>
                <div className="text-slate-400 text-[11px]">Basic Op: <strong className="text-emerald-300">key comparison</strong></div>
              </div>
              <div className="rounded bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <strong className="text-white">Matrix multiplication:</strong>
                <div className="text-slate-400 text-[11px]">Basic Op: <strong className="text-emerald-300">multiplication</strong></div>
              </div>
              <div className="rounded bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <strong className="text-white">Primality check:</strong>
                <div className="text-slate-400 text-[11px]">Basic Op: <strong className="text-emerald-300">division</strong></div>
              </div>
              <div className="rounded bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <strong className="text-white">Graph problems:</strong>
                <div className="text-slate-400 text-[11px]">Basic Op: <strong className="text-emerald-300">visit a vertex / traverse an edge</strong></div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Essential Summation Formulas Table (Slides 64–68) */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
            <Sigma className="w-4 h-4" />
            4. Essential Summation Formulas
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-mono text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-left">
                  <th className="py-2.5 px-3 text-indigo-300">Rule / Series Name</th>
                  <th className="py-2.5 px-3 text-indigo-300">Summation Formula (Σ)</th>
                  <th className="py-2.5 px-3 text-indigo-300">Closed-Form Expansion</th>
                  <th className="py-2.5 px-3 text-indigo-300">Order of Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-950/60">
                <tr>
                  <td className="py-2.5 px-3 font-sans font-semibold text-white">
                    Constant Series (Count of Terms)
                  </td>
                  <td className="py-2.5 px-3 text-amber-200"><MathLine text="∑_(i = l to u) 1" /></td>
                  <td className="py-2.5 px-3 text-emerald-300 font-bold">u − l + 1  (Upper − Lower + 1)</td>
                  <td className="py-2.5 px-3 text-slate-300">Θ(n) when u = n</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-semibold text-white">
                    Arithmetic Series (Sum of k)
                  </td>
                  <td className="py-2.5 px-3 text-amber-200"><MathLine text="∑_(k = 1 to n) k = 1 + 2 + ... + n" /></td>
                  <td className="py-2.5 px-3 text-emerald-300 font-bold">n(n + 1) / 2</td>
                  <td className="py-2.5 px-3 text-slate-300">≈ ½ n² ∈ Θ(n²)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-semibold text-white">
                    Sum of Squares (k²)
                  </td>
                  <td className="py-2.5 px-3 text-amber-200"><MathLine text="∑_(k = 0 to n) k² = 1² + 2² + ... + n²" /></td>
                  <td className="py-2.5 px-3 text-emerald-300 font-bold">n(n + 1)(2n + 1) / 6</td>
                  <td className="py-2.5 px-3 text-slate-300">≈ ⅓ n³ ∈ Θ(n³)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-semibold text-white">
                    Sum of Cubes (k³)
                  </td>
                  <td className="py-2.5 px-3 text-amber-200"><MathLine text="∑_(k = 0 to n) k³ = 1³ + 2³ + ... + n³" /></td>
                  <td className="py-2.5 px-3 text-emerald-300 font-bold">n²(n + 1)² / 4</td>
                  <td className="py-2.5 px-3 text-slate-300">≈ ¼ n⁴ ∈ Θ(n⁴)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-semibold text-white">
                    Finite Geometric Series (x ≠ 1)
                  </td>
                  <td className="py-2.5 px-3 text-amber-200"><MathLine text="∑_(k = 0 to n) x^k = 1 + x + x² + ... + x^n" /></td>
                  <td className="py-2.5 px-3 text-emerald-300 font-bold">(x^(n+1) − 1) / (x − 1)</td>
                  <td className="py-2.5 px-3 text-slate-300">For x = 2: 2^(n+1) − 1 ∈ Θ(2^n)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-semibold text-white">
                    Infinite Geometric Series (|x| &lt; 1)
                  </td>
                  <td className="py-2.5 px-3 text-amber-200"><MathLine text="∑_(k = 0 to ∞) x^k   (for |x| < 1)" /></td>
                  <td className="py-2.5 px-3 text-emerald-300 font-bold">1 / (1 − x)</td>
                  <td className="py-2.5 px-3 text-slate-300">Θ(1) Constant</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-semibold text-white">
                    Harmonic Series
                  </td>
                  <td className="py-2.5 px-3 text-amber-200"><MathLine text="∑_(k = 1 to n) (1 / k) = 1 + ½ + ⅓ + ... + 1/n" /></td>
                  <td className="py-2.5 px-3 text-emerald-300 font-bold">ln n + O(1)</td>
                  <td className="py-2.5 px-3 text-slate-300">Θ(log n)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      )}

      {/* SECTION 2: Simple Solved Examples (Matching Slide Review Questions & Past Exams) */}
      {activeSection === 'examples' && (
      <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-5 sm:p-6 space-y-5 shadow-lg">
        <div className="border-b border-slate-800 pb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-300">
                Step-by-Step Solved Examples
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Solved Examples
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Pick an example to see its 2–3 step solution.
            </p>
          </div>
        </div>

        <SigmaReadingLab />

        {/* Example Selector Buttons */}
        <div className="flex flex-wrap gap-2">
          {SIMPLE_SOLVED_EXAMPLES.map((ex) => {
            const isSelected = ex.id === activeExample.id;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => setSelectedExampleId(ex.id)}
                className={`rounded-xl border px-3.5 py-2 text-left text-xs transition cursor-pointer ${
                  isSelected
                    ? 'border-emerald-400 bg-emerald-500/20 text-white font-bold shadow-sm'
                    : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <div className="text-[10px] font-mono uppercase text-emerald-300">{ex.category}</div>
                <div className="mt-0.5">{ex.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Solved Example Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 5 Cols: Problem Box */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-emerald-300 font-mono">{activeExample.title}</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400">{activeExample.source}</div>
            <p className="text-xs text-slate-200 leading-relaxed">{activeExample.problemStatement}</p>

            <pre className="rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-amber-200 overflow-x-auto leading-relaxed">
              <MathLine text={activeExample.codeOrMath.join('\n')} />
            </pre>

            {activeExample.basicOp && (
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs font-mono">
                <span className="text-slate-400 uppercase text-[10px] block">Basic Operation:</span>
                <span className="text-white font-semibold">{activeExample.basicOp}</span>
              </div>
            )}
          </div>

          {/* Right 7 Cols: Pure Aligned Formal Math Derivation (Zero Fluff) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="rounded-xl border border-slate-700 bg-slate-950 p-5 shadow-inner space-y-2.5 overflow-x-auto">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-300 border-b border-slate-800 pb-1.5">
                Formal Analysis
              </div>
              <div className="space-y-2 pt-1 font-mono text-sm sm:text-base text-slate-100">
                {activeExample.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-0.5"
                  >
                    <div className="whitespace-nowrap">
                      <MathLine text={st.formula} />
                    </div>
                    {st.explanation && st.explanation.length <= 48 && (
                      <span className="text-xs font-serif italic text-amber-300/90">
                        {st.explanation}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border-2 border-emerald-500/60 bg-emerald-950/30 px-4 py-3 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="text-sm sm:text-base font-mono font-bold text-white">
                <MathLine text={activeExample.finalAnswer} />
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* SECTION 3: Official Past Midterm (M) & Final (F) Exam Complexity & Loop Summation Archive */}
      {activeSection === 'questions' && (
      <div id="analyze-questions-section" className="rounded-2xl border-2 border-amber-500/35 bg-slate-900/95 p-5 sm:p-6 space-y-5 shadow-xl scroll-mt-20">
        <div className="space-y-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-indigo-500/20 border border-indigo-500/40 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-indigo-300">
                Analysis Questions Archive
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F5C542]/15 border border-[#F5C542]/60 px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#F5C542]">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#F5C542] text-[10px] font-black text-slate-950 shadow-[0_0_8px_rgba(245,197,66,0.75)]">
                  A
                </span>
                Assignment ({assignmentAnalysisCount}) · Lab Quiz Source
              </span>
              <span className="rounded-md bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 font-mono text-xs font-extrabold text-amber-300">
                M: {midtermAnalysisCount} Midterm
              </span>
              <span className="rounded-md bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 font-mono text-xs font-extrabold text-rose-300">
                F: {finalAnalysisCount} Final
              </span>
              <span className="rounded-md bg-cyan-500/20 border border-cyan-500/40 px-2.5 py-0.5 font-mono text-xs font-extrabold text-cyan-300">
                S: {slideAnalysisCount} Slide Exercises
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-2">
              Assignments, Past Exam &amp; Slide Complexity Questions
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Every loop-summation and complexity question, with step-by-step reveal so you can solve first.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mr-1">
              Filter by Source:
            </span>
            <button
              type="button"
              onClick={() => setExamFilter('all')}
              className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                examFilter === 'all'
                  ? 'border-indigo-400 bg-indigo-500/30 text-white ring-1 ring-indigo-400/50 shadow-sm'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
            >
              All ({ALL_COMPLEXITY_QUESTIONS.length})
            </button>
            <button
              type="button"
              onClick={() => setExamFilter('A')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                examFilter === 'A'
                  ? 'border-[#F5C542] bg-[#F5C542]/25 text-[#F5C542] ring-1 ring-[#F5C542]/60 shadow-sm'
                  : 'border-[#F5C542]/40 bg-[#F5C542]/5 text-[#F5C542] hover:bg-[#F5C542]/15'
              }`}
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#F5C542] text-[10px] font-black text-slate-950 shadow-[0_0_8px_rgba(245,197,66,0.75)]">
                A
              </span>
              Assignments ({assignmentAnalysisCount})
            </button>
            <button
              type="button"
              onClick={() => setExamFilter('M')}
              className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                examFilter === 'M'
                  ? 'border-amber-400 bg-amber-500/30 text-amber-100 ring-1 ring-amber-400/50 shadow-sm'
                  : 'border-amber-500/35 bg-amber-950/20 text-amber-300 hover:border-amber-400/70'
              }`}
            >
              M: Midterm ({midtermAnalysisCount})
            </button>
            <button
              type="button"
              onClick={() => setExamFilter('F')}
              className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                examFilter === 'F'
                  ? 'border-rose-400 bg-rose-500/30 text-rose-100 ring-1 ring-rose-400/50 shadow-sm'
                  : 'border-rose-500/35 bg-rose-950/20 text-rose-300 hover:border-rose-400/70'
              }`}
            >
              F: Final ({finalAnalysisCount})
            </button>
            <button
              type="button"
              onClick={() => setExamFilter('S')}
              className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                examFilter === 'S'
                  ? 'border-cyan-400 bg-cyan-500/30 text-cyan-100 ring-1 ring-cyan-400/50 shadow-sm'
                  : 'border-cyan-500/35 bg-cyan-950/20 text-cyan-300 hover:border-cyan-400/70'
              }`}
            >
              Slide Exercises ({slideAnalysisCount})
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredExamComplexityQuestions.map((eq, idx) => {
            const totalSteps = eq.howToSolveSteps.length;
            const revealedCount = revealedStepsById[eq.id] ?? 0;
            const allRevealed = revealedCount >= totalSteps;
            const isAssignment = eq.examType === 'A';
            const isSlideEx = eq.examType === 'S';

            return (
            <div
              key={eq.id}
              className={`rounded-xl border p-5 space-y-4 transition ${
                isAssignment
                  ? 'border-[#F5C542]/45 bg-slate-950/90 hover:border-[#F5C542]/70'
                  : isSlideEx
                  ? 'border-cyan-500/35 bg-slate-950/85 hover:border-cyan-400/60'
                  : 'border-slate-800 bg-slate-950/85 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {isAssignment ? (
                      <span className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-xs font-extrabold bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/60">
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#F5C542] text-[10px] font-black text-slate-950 shadow-[0_0_8px_rgba(245,197,66,0.75)]">
                          A
                        </span>
                        Assignment {eq.assignmentNumber ?? ''} · Lab Quiz Source
                      </span>
                    ) : isSlideEx ? (
                      <span className="rounded px-2 py-0.5 font-mono text-xs font-extrabold bg-cyan-500/20 text-cyan-200 border border-cyan-400/50">
                        Slide Exercise
                      </span>
                    ) : (
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-xs font-extrabold ${
                          eq.examType === 'F'
                            ? 'bg-rose-500/25 text-rose-200 border border-rose-400/50'
                            : 'bg-amber-500/25 text-amber-200 border border-amber-400/50'
                        }`}
                      >
                        {eq.examType === 'F' ? `F #${idx + 1}: Final Exam` : `M #${idx + 1}: Midterm Exam`}
                      </span>
                    )}
                    <span className="rounded border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-300">
                      {eq.examPaper}
                    </span>
                    <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
                      {eq.marks}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white pt-1">{eq.title}</h4>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <div className="rounded-lg border border-amber-500/30 bg-amber-950/15 p-3">
                    <div className="font-mono text-[11px] font-bold uppercase text-amber-300 mb-1">
                      Question
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                      {eq.questionPrompt}
                    </p>
                  </div>
                  <pre className="rounded-lg border border-slate-800 bg-slate-900 p-3.5 font-mono text-xs text-amber-200 whitespace-pre-wrap overflow-x-auto leading-relaxed">
                    <MathLine text={eq.codeOrFormulaBlock} />
                  </pre>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  {/* Step-by-Step Reveal Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2">
                    <span className="font-mono text-xs text-slate-300">
                      Derivation Progress:{' '}
                      <strong className="text-indigo-300">
                        {revealedCount} / {totalSteps}
                      </strong>
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {!allRevealed && (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedStepsById((prev) => ({
                              ...prev,
                              [eq.id]: Math.min(totalSteps, (prev[eq.id] ?? 0) + 1),
                            }))
                          }
                          className="rounded-md bg-indigo-600 hover:bg-indigo-500 px-3 py-1 font-mono text-xs font-bold text-white transition cursor-pointer"
                        >
                          Next Step ▶
                        </button>
                      )}
                      {!allRevealed && (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedStepsById((prev) => ({ ...prev, [eq.id]: totalSteps }))
                          }
                          className="rounded-md border border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 px-3 py-1 font-mono text-xs font-bold text-emerald-300 transition cursor-pointer"
                        >
                          Show Full Solution
                        </button>
                      )}
                      {revealedCount > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedStepsById((prev) => ({ ...prev, [eq.id]: 0 }))
                          }
                          className="rounded-md border border-slate-700 bg-slate-800 hover:bg-slate-700 px-2.5 py-1 font-mono text-xs font-semibold text-slate-300 transition cursor-pointer"
                        >
                          Hide
                        </button>
                      )}
                    </div>
                  </div>

                  {revealedCount === 0 ? (
                    <div className="rounded-lg border border-dashed border-slate-800 bg-slate-900/50 p-6 text-center">
                      <span className="font-mono text-xs text-slate-400">
                        Solution hidden so you can derive it first. Click <strong>Next Step ▶</strong> or{' '}
                        <strong>Show Full Solution</strong> to reveal.
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="rounded-xl border border-slate-700 bg-slate-950 p-4 sm:p-5 space-y-2.5 overflow-x-auto">
                        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300 border-b border-slate-800 pb-1.5">
                          Formal Analysis Steps
                        </div>
                        <div className="space-y-2 font-mono text-xs sm:text-sm text-slate-100 pt-1">
                          {eq.howToSolveSteps.slice(0, revealedCount).map((st, sIdx) => {
                            const noteSplit = st.split('   // ');
                            const mathPart = noteSplit[0];
                            const notePart = noteSplit[1];
                            return (
                              <div
                                key={sIdx}
                                className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 py-0.5"
                              >
                                <div className="flex items-baseline gap-2.5">
                                  <span className="text-[10px] font-mono text-slate-500 select-none w-4 text-right shrink-0">
                                    {sIdx + 1}.
                                  </span>
                                  <span className="font-medium text-white">
                                    <MathLine text={mathPart} />
                                  </span>
                                </div>
                                {notePart && (
                                  <span className="text-xs font-serif italic text-amber-300/90 border border-amber-400/30 bg-amber-500/10 rounded-full px-2.5 py-0.5">
                                    {notePart}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {allRevealed && (
                        <div className="rounded-lg border-2 border-emerald-500/60 bg-emerald-950/30 px-4 py-3 flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                          <div className="font-mono text-sm sm:text-base font-bold text-white">
                            <MathLine text={eq.finalAnswer} />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
      )}
    </div>
  );
};
