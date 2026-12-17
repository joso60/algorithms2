import React, { useState, useEffect } from 'react';
import type { AlgorithmMeta, ModuleCategory } from '../types/algorithm';
import {
  EXTRA_DESIGN_QUESTIONS,
  type ArchiveDesignQuestion,
} from '../data/assignmentsAndSlidesData';
import {
  Compass,
  Layers,
  Database,
  GitBranch,
  CheckCircle2,
  XCircle,
  Sparkles,
  BookOpen,
  Code2,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  Table,
  Cpu,
} from 'lucide-react';

interface DesignViewProps {
  algorithm: AlgorithmMeta;
}

interface ParadigmBlueprintStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  bullets: string[];
  formulaTemplate: string;
  pseudocodeTemplate: string;
}

interface ParadigmMasterData {
  id: ModuleCategory;
  badge: string;
  title: string;
  subtitle: string;
  coreIdea: string;
  whenToUseOnExam: string[];
  tradeOffEquation: string;
  blueprintTitle: string;
  steps: ParadigmBlueprintStep[];
  patternMatrixTitle: string;
  patternMatrixHeaders: string[];
  patternMatrixRows: string[][];
  workshopTitle: string;
  workshopScenario: string;
  workshopQuestions: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

const PARADIGM_MASTER_DATA: Record<ModuleCategory, ParadigmMasterData> = {
  'input-enhancement': {
    id: 'input-enhancement',
    badge: 'Core Concept 1 (Lectures 01–04)',
    title: 'Space-for-Time: Input Enhancement (Preprocessing)',
    subtitle:
      'Preprocess the input once into a lookup table, then run the main loop with O(1) lookups.',
    coreIdea:
      'Pay a small upfront cost to build a table (counts, distributions, or shifts) so the main phase never repeats work.',
    whenToUseOnExam: [
      'Keys from a small known range, or ranking without swaps → counting sorts.',
      'Search pattern P in text T, skipping characters on mismatch → Horspool / Boyer-Moore.',
      'Question says "precompute a table so each step is O(1)".',
    ],
    tradeOffEquation:
      'Extra space Θ(n) or Θ(|Σ| + m)  ⇒  fewer comparisons (≈ O(n/m) in matching, Θ(n) counting sort)',
    blueprintTitle: 'The 4-Step Input Enhancement Design Blueprint',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1: Identify Redundant Work in Brute Force',
        subtitle: 'Spot the repeated work',
        bullets: [
          'Brute force: a mismatch always shifts the pattern by just 1.',
          'Comparison sorts: elements move many times instead of going straight to their final slot.',
          'Goal: capture that structure once, before the main loop.',
        ],
        formulaTemplate:
          'Brute Force Shift = 1 (always)\nInput-Enhanced Shift = t(c) or max(d₁, d₂) ≥ 1',
        pseudocodeTemplate:
          '// Ask: What property of input A[] or pattern P[0..m-1]\n// can be tabulated in advance so the main loop does O(1) lookups?',
      },
      {
        stepNumber: 2,
        title: 'Step 2: Define the Auxiliary Preprocessing Table',
        subtitle: 'Choose the table and what each cell means',
        bullets: [
          'Comparison Counting: Count[i] = number of elements smaller than A[i].',
          'Distribution Counting: D[j] = number of elements ≤ l + j.',
          'Horspool: t(c) = distance from c’s rightmost spot in P[0..m-2] to the end of P.',
          'Boyer-Moore: bad-symbol t₁(c) + good-suffix d₂(k), 1 ≤ k < m.',
        ],
        formulaTemplate:
          'Horspool Shift Formula:\nt(c) = m  (if c is not among first m - 1 characters of P)\nt(c) = m - 1 - j  (where j is rightmost index in 0..m-2 with P[j] == c)',
        pseudocodeTemplate:
          'Algorithm ShiftTable(P[0..m-1])\n  for i ← 0 to size - 1 do Table[i] ← m\n  for j ← 0 to m - 2 do Table[P[j]] ← m - 1 - j\n  return Table',
      },
      {
        stepNumber: 3,
        title: 'Step 3: Populate the Preprocessing Table in One Pass',
        subtitle: 'Fill the table in one linear pass',
        bullets: [
          'Distribution: zero D, count frequencies, then take running sums.',
          'Horspool: set every entry to m, then scan j = 0..m-2 so later occurrences overwrite earlier ones.',
          'Boyer-Moore d₂(k): rightmost earlier copy of the k-suffix not preceded by the same character; otherwise the longest matching prefix.',
        ],
        formulaTemplate:
          'Cumulative Distribution:\nD[0] = freq[0]\nD[j] = D[j - 1] + freq[j]   for j = 1 .. (u - l)',
        pseudocodeTemplate:
          'for j ← 0 to u - l do D[j] ← 0\nfor i ← 0 to n - 1 do D[A[i] - l] ← D[A[i] - l] + 1\nfor j ← 1 to u - l do D[j] ← D[j - 1] + D[j]',
      },
      {
        stepNumber: 4,
        title: 'Step 4: Execute the Main Algorithm Using O(1) Table Lookups',
        subtitle: 'Run the main loop with O(1) lookups',
        bullets: [
          'Distribution: scan A right → left (stable); place at S[D[A[i]-l] - 1], then decrement.',
          'Horspool: compare right → left; on mismatch shift by Table[T[i]] (the text character under P[m-1]).',
          'Boyer-Moore: d₁ = max(t₁(T[i-k]) - k, 1); shift d = max(d₁, d₂(k)).',
        ],
        formulaTemplate:
          'Boyer-Moore Combined Shift (when 0 < k < m):\nd₁ = max(t₁(T[i - k]) - k, 1)\nd  = max(d₁, d₂(k))',
        pseudocodeTemplate:
          'while i ≤ n - 1 do\n  k ← 0\n  while k ≤ m - 1 and P[m - 1 - k] == T[i - k] do k ← k + 1\n  if k == m return i - m + 1\n  else i ← i + Table[T[i]] // Horspool O(1) lookup',
      },
    ],
    patternMatrixTitle: 'How Input Enhancement Applies Across Course Algorithms',
    patternMatrixHeaders: [
      'Algorithm',
      'Auxiliary Table Stored',
      'Table Size (Extra Space)',
      'Core Formula / Rule',
      'Main Phase Speedup',
    ],
    patternMatrixRows: [
      [
        'Comparison Counting Sort',
        'Count[0..n-1]',
        'Θ(n) + S[0..n-1]',
        'If A[i] < A[j] then Count[j]++ else Count[i]++',
        'Direct final placement S[Count[i]] ← A[i]',
      ],
      [
        'Distribution Counting Sort',
        'Frequency & Cumulative D[0..u-l]',
        'Θ(u - l) + S[0..n-1]',
        'D[j] = D[j-1] + D[j]; S[D[j]-1] ← A[i]',
        'Linear Θ(n + (u - l)) time with zero key-to-key comparisons',
      ],
      [
        'Horspool’s Algorithm',
        'Bad-Symbol Shift Table t(c)',
        'Θ(|Σ|)',
        't(c) = m - 1 - j (rightmost in P[0..m-2]); Shift by t(T[i])',
        'Average Θ(n) (often sublinear O(n/m) comparisons)',
      ],
      [
        'Boyer-Moore Algorithm',
        't₁(c) (size |Σ|) + d₂(1..m-1)',
        'Θ(|Σ| + m)',
        'd₁ = max(t₁(c) - k, 1); d = max(d₁, d₂(k))',
        'Maximizes skip using both bad-symbol and good-suffix rules',
      ],
    ],
    workshopTitle: 'Interactive Input Enhancement Design Workshop',
    workshopScenario:
      'Choose the right table, shift rule, and avoid classic traps.',
    workshopQuestions: [
      {
        prompt:
          'Sort n = 1,000,000 grades in [50..100] stably (preserve equal-key order). Which design works?',
        options: [
          'Comparison Counting Sort with Count[0..n-1] in Θ(n²)',
          'Distribution Counting Sort with D[0..50] scanning n - 1 down to 0',
          'Distribution Counting Sort scanning 0 to n - 1',
          'Horspool shift table of size 51',
        ],
        correctIndex: 1,
        explanation:
          'Small range [50..100] → Distribution Counting with D of size 51, Θ(n). Scanning right → left keeps it stable.',
      },
      {
        prompt:
          'For Horspool on P = "GCAGAG" (m = 6), why does ShiftTable stop at j = m - 2 (index 4)?',
        options: [
          'P[m - 1] is never compared against the text.',
          'Including j = m - 1 sets Table[P[m - 1]] = 0, causing an infinite loop.',
          'Horspool uses 1-based indexing.',
          'To save 1 byte in the shift table.',
        ],
        correctIndex: 1,
        explanation:
          'Including j = m-1 makes t(P[m-1]) = 0 (zero shift). G still gets shift 2 from index 3 (6 - 1 - 3 = 2).',
      },
      {
        prompt:
          'How do Horspool and Boyer-Moore differ on bad-symbol lookup after k > 0 matched suffix chars?',
        options: [
          'Horspool reads T[i]; Boyer-Moore reads T[i - k] and shifts d₁ = max(t₁(T[i - k]) - k, 1).',
          'Horspool reads T[i - k]; Boyer-Moore reads T[i].',
          'Both always shift by t(T[i]) - k.',
          'Boyer-Moore only uses the bad-symbol table when k = m.',
        ],
        correctIndex: 0,
        explanation:
          'Horspool uses T[i]. Boyer-Moore uses the mismatched char T[i-k], computes d₁ = max(t₁(c) - k, 1), and takes max(d₁, d₂(k)).',
      },
    ],
  },

  'pre-structuring': {
    id: 'pre-structuring',
    badge: 'Core Concept 2 (Lectures 05–06)',
    title: 'Space-for-Time: Pre-Structuring (Hashing & B-Trees)',
    subtitle:
      'Organize keys in an access-optimized structure so search, insert, and delete skip sequential scans.',
    coreIdea:
      'Replace the plain array (Θ(n) search) with a hash function h(K) or a balanced multiway B-Tree.',
    whenToUseOnExam: [
      'Fast average O(1) lookups in RAM → Hashing (chaining or linear probing).',
      'Disk-based data, range queries, guaranteed O(log n) → B-Tree of order m.',
      'n may exceed table size m (α = n/m > 1) → Open Hashing.',
    ],
    tradeOffEquation:
      'Extra space (buckets, pointers, index nodes)  ⇒  search Θ(n) → Θ(1) avg (hashing) or Θ(log_m n) worst (B-Tree)',
    blueprintTitle: 'The 4-Step Pre-Structuring Design Blueprint',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1: Select the Access Model (Hash Table vs. Multiway Search Tree)',
        subtitle: 'Match the structure to storage and query type',
        bullets: [
          'Exact-match lookups in RAM → hash table with h(K) = K mod m.',
          'Ordered or range queries, disk pages → B-Tree of order m.',
          'Pick m prime to spread keys evenly.',
        ],
        formulaTemplate:
          'Hash Function:   h(K) = K mod m   (produces index in 0 .. m - 1)\nLoad Factor:     α = n / m        (n = number of keys, m = table size)',
        pseudocodeTemplate:
          '// Design Choice:\n// Exact key lookup in RAM  -> Hash Table T[0..m-1]\n// Disk-based ordered index -> B-Tree of order m',
      },
      {
        stepNumber: 2,
        title: 'Step 2: Design the Collision Resolution or Node Capacity Rules',
        subtitle: 'Define collision handling or node capacity',
        bullets: [
          'Open Hashing: each cell heads a linked list; α = n/m may exceed 1.',
          'Closed Hashing: keys live in T[0..m-1] (α ≤ 1); probe (h(K) + i) mod m.',
          'B-Tree (order m): non-root nodes hold ⌈m/2⌉ - 1 … m - 1 keys; all leaves share one depth.',
        ],
        formulaTemplate:
          'Linear Probing Sequence:    probe(K, i) = (h(K) + i) mod m\nQuadratic Probing Sequence: probe(K, i) = (h(K) + i²) mod m\nB-Tree Non-Root Keys J:     ⌈m/2⌉ - 1  ≤  J  ≤  m - 1',
        pseudocodeTemplate:
          '// Closed Hashing (Linear Probing) Insert(K):\ni ← h(K)\nwhile T[i] is occupied do\n  i ← (i + 1) mod m\nT[i] ← K',
      },
      {
        stepNumber: 3,
        title: 'Step 3: Maintain Structural Invariants During Insert & Delete',
        subtitle: 'Keep the invariants on insert and delete',
        bullets: [
          'Closed hashing delete: mark DELETED, never EMPTY, or probe chains break.',
          'B-Tree insert: add to a leaf; on overflow (m keys) split at the median and promote it.',
          'B-Tree delete: swap with the inorder predecessor; on underflow borrow from a sibling or merge with the parent separator.',
        ],
        formulaTemplate:
          'B-Tree Overflow Split (at m keys):\nLeft Node gets first ⌈m/2⌉ - 1 keys | Median key promoted to Parent | Right Node gets remaining keys',
        pseudocodeTemplate:
          'if leaf.keyCount == m then // Overflow!\n  median ← leaf.keys[⌈m/2⌉ - 1]\n  split leaf into Left and Right around median\n  promote median into Parent (split Parent if needed)',
      },
      {
        stepNumber: 4,
        title: 'Step 4: Tune Load Factor α or Tree Order m for Target Performance',
        subtitle: 'Quantify probes or disk accesses',
        bullets: [
          'Open Hashing: keep α ≈ 1 → S ≈ 1 + α/2, U = α.',
          'Linear Probing: keep α ≤ 0.7 to avoid primary clustering.',
          'B-Tree: one node = one disk page, so height stays ≤ 3-4 even for millions of keys.',
        ],
        formulaTemplate:
          'Open Hashing Avg Probes:   S ≈ 1 + α/2,          U = α\nLinear Probing Avg Probes: S ≈ ½(1 + 1/(1-α)),   U ≈ ½(1 + 1/(1-α)²)',
        pseudocodeTemplate:
          '// B-Tree Minimum Keys at Level L (Root = Level 1):\n// Level 1 (Root): min 1 key\n// Level 2:        min 2 * (⌈m/2⌉ - 1) keys\n// Level 3:        min 2 * ⌈m/2⌉ * (⌈m/2⌉ - 1) keys',
      },
    ],
    patternMatrixTitle: 'Pre-Structuring Architecture Comparison Matrix',
    patternMatrixHeaders: [
      'Structure',
      'Where Keys Live',
      'Load Factor / Capacity',
      'Collision / Overflow Handling',
      'Search Complexity',
    ],
    patternMatrixRows: [
      [
        'Open Hashing (Separate Chaining)',
        'Linked list nodes outside T[0..m-1]',
        'α = n / m (can be > 1)',
        'Append/insert key into bucket linked list at h(K)',
        'Avg Θ(1 + α), Worst Θ(n)',
      ],
      [
        'Closed Hashing (Linear Probing)',
        'Directly inside array T[0..m-1]',
        'α = n / m ≤ 1 (must not exceed 1)',
        'Probe (h(K) + i) mod m; suffers from primary clustering',
        'Avg Θ(1) for α < 0.7, Worst Θ(n)',
      ],
      [
        'Closed Hashing (Quadratic / Double)',
        'Directly inside array T[0..m-1]',
        'α = n / m ≤ 1',
        'Probe (h(K) + i²) mod m or (h₁(K) + i·h₂(K)) mod m',
        'Reduces clustering; Avg Θ(1)',
      ],
      [
        'B-Tree Index (Order m)',
        'Sorted arrays inside balanced multiway nodes',
        '⌈m/2⌉ - 1 to m - 1 keys per non-root node',
        'Split node on m keys & promote median; grow at root',
        'Guaranteed Θ(log n) in both Avg & Worst case',
      ],
    ],
    workshopTitle: 'Interactive Pre-Structuring Design Workshop',
    workshopScenario:
      'Choose and configure hashing and B-Trees.',
    workshopQuestions: [
      {
        prompt:
          'A Hash Table has size m = 13, but keys may grow to n = 30 before resizing. Which scheme MUST you use?',
        options: [
          'Linear Probing (supports α = 30/13 > 1)',
          'Open Hashing / Separate Chaining (supports α = n/m > 1 via bucket lists)',
          'Double Hashing',
          'Comparison Counting Sort',
        ],
        correctIndex: 1,
        explanation:
          'Closed hashing stores keys inside the array, so it fails when n > m. Chaining handles α > 1.',
      },
      {
        prompt:
          'In a B-Tree of order m = 5, what are the min and max keys for any non-root internal node?',
        options: [
          'Min 1 key, Max 5 keys',
          'Min ⌈5/2⌉ - 1 = 2 keys (3 children), Max 5 - 1 = 4 keys (5 children)',
          'Min 3 keys, Max 5 keys',
          'Min 2 keys, Max 6 keys',
        ],
        correctIndex: 1,
        explanation:
          'Non-root nodes need ⌈m/2⌉ - 1 to m - 1 keys. For m = 5: 2 to 4.',
      },
      {
        prompt:
          'In Linear Probing, what goes wrong if Delete(K) simply sets T[idx] = EMPTY?',
        options: [
          'Future searches become faster with no issues.',
          'Later Search(K₂) stops at EMPTY and falsely reports "Not Found" for collided keys past idx.',
          'The hash function overflows.',
          'The table turns into Open Hashing.',
        ],
        correctIndex: 1,
        explanation:
          'Probing stops at EMPTY. Clearing a mid-chain slot hides later keys, so use a DELETED tombstone.',
      },
    ],
  },

  'dynamic-programming': {
    id: 'dynamic-programming',
    badge: 'Core Concept 3 (Lectures 07–14)',
    title: 'Dynamic Programming: The 4-Step Optimal Substructure Framework',
    subtitle:
      'Solve overlapping subproblems once: define the subproblem, write a recurrence, fill a table, then backtrack.',
    coreIdea:
      'Naive recursion re-solves identical subproblems exponentially often. DP stores each answer once in a table.',
    whenToUseOnExam: [
      'Optimization (min cost, max profit, longest, shortest) where each choice leaves a smaller problem of the same type.',
      'Optimal substructure: an optimal solution contains optimal solutions to its subproblems.',
      'Overlapping subproblems: the recursion revisits the same small cases.',
    ],
    tradeOffEquation:
      'Extra space: DP table (Θ(n), Θ(nW), Θ(n²))  ⇒  exponential O(2ⁿ) recursion becomes polynomial',
    blueprintTitle: 'The 4-Step Dynamic Programming Design Blueprint (Used for Every DP Problem)',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1: Characterize the Structure of an Optimal Solution',
        subtitle: 'Define what a subproblem means',
        bullets: [
          'Ask: what is the LAST decision, and what smaller problem remains?',
          '1D prefix (Coin-Row, Change-Making, Assembly Line): F[i] = first i items/stations, or amount i.',
          '2D prefix / capacity (LCS, Coin Collecting, Knapsack): cell (i, j).',
          '2D interval (MCM, OBST): chain or keys i..j; choose a split point k.',
        ],
        formulaTemplate:
          '4 Common Subproblem Shapes in CPCS-324:\n• 1D Prefix:     F[i]       (i = 0..n)\n• 2D Grid/Knap:  F[i, j]    (i = 0..n, j = 0..W or m)\n• 2D Diagonal:   m[i, j]    (1 ≤ i ≤ j ≤ n, filled by chain length l = j - i + 1)\n• k-Stage Graph: R^(k)[i,j] / D^(k)[i,j] (intermediate vertices ≤ k)',
        pseudocodeTemplate:
          '// Step 1 Checklist on the Exam:\n// 1. State clearly what Table[i] or Table[i, j] represents in English.\n// 2. Identify the choices available at state (i, j).\n// 3. Show why the remaining subproblem must also be optimal (Cut-and-Paste argument).',
      },
      {
        stepNumber: 2,
        title: 'Step 2: Recursively Define the Value of an Optimal Solution',
        subtitle: 'Write base cases and the recurrence',
        bullets: [
          'Base cases first: F[0] = 0, m[i,i] = 0, c[i,0] = c[0,j] = 0.',
          'Value = cost of the choice + optimal value of what remains.',
          'Wrap choices in min{…} (MCM, OBST, Change, Assembly, Floyd) or max{…} (LCS, Knapsack, Coin-Row).',
        ],
        formulaTemplate:
          'Include / Exclude Pattern (0/1 Knapsack & Coin-Row):\nF[i, j] = max( F[i-1, j],  v_i + F[i-1, j - w_i] )   if j ≥ w_i\n\nInterval Split Pattern (MCM & OBST):\nm[i, j] = min_{i ≤ k < j} { m[i, k] + m[k+1, j] + p_{i-1} p_k p_j }\nC[i, j] = min_{i ≤ k ≤ j} { C[i, k-1] + C[k+1, j] } + ∑_{s=i}^j p_s',
        pseudocodeTemplate:
          '// Always state BOTH parts in Step 2:\n// 1. Base Case:   Table[0] = 0  (or Table[i, i] = 0)\n// 2. Recurrence:  Table[i, j] = max/min over valid choices { ... }',
      },
      {
        stepNumber: 3,
        title: 'Step 3: Compute the Value of an Optimal Solution (Bottom-Up vs. Memory Function)',
        subtitle: 'Pick a fill order where dependencies are ready',
        bullets: [
          'Row by row: (i, j) needs (i-1, j), (i, j-1), (i-1, j-1) → LCS, Knapsack, Coin Collecting.',
          'Diagonal by length l: required for MCM and OBST, since (i, j) needs shorter chains.',
          'Memory function: init to -1, recurse, compute only needed cells, each once (MFKnapsack).',
        ],
        formulaTemplate:
          'Bottom-Up Diagonal Loop (MCM / OBST):\nfor l ← 2 to n do          // chain length\n  for i ← 1 to n - l + 1 do\n    j ← i + l - 1\n    for k ← i to j - 1 do  // split point',
        pseudocodeTemplate:
          'Algorithm MFKnapsack(i, j)\n  if F[i, j] < 0 then\n    if j < Weights[i] then value ← MFKnapsack(i - 1, j)\n    else value ← max(MFKnapsack(i - 1, j), Values[i] + MFKnapsack(i - 1, j - Weights[i]))\n    F[i, j] ← value\n  return F[i, j]',
      },
      {
        stepNumber: 4,
        title: 'Step 4: Construct the Optimal Solution from Computed Information',
        subtitle: 'Backtrack to recover the solution',
        bullets: [
          'Steps 1-3 give the optimal VALUE; Step 4 recovers the CHOICES.',
          'Record the winner while filling (s[i,j] = k, b[i,j] = ↖ ↑ ←, l_i[j], R[i,j]), or backtrack through F.',
          'Print recursively: POP(s,i,j), PRINT-LCS(b,X,i,j), Print-Stations(l,n).',
        ],
        formulaTemplate:
          'Backtracking Examples:\n• MCM:  POP(s, i, j) → "(" + POP(s, i, s[i,j]) + POP(s, s[i,j]+1, j) + ")"\n• LCS:  If b[i,j] == "↖", print X[i] after recursing on (i-1, j-1)\n• OBST: Root of subtree (i..j) is k = R[i, j]; Left is (i..k-1), Right is (k+1..j)',
        pseudocodeTemplate:
          'Algorithm POP(s, i, j)\n  if i == j then print "A" + i\n  else\n    print "("\n    POP(s, i, s[i, j])\n    POP(s, s[i, j] + 1, j)\n    print ")"',
      },
    ],
    patternMatrixTitle: 'Master Dynamic Programming Pattern Reference (Lectures 07–14)',
    patternMatrixHeaders: [
      'DP Problem',
      'Subproblem Table(s)',
      'Filling Order',
      'Core Recurrence Relation',
      'Step 4 Reconstruction',
    ],
    patternMatrixRows: [
      [
        'Assembly Line Scheduling',
        'f₁[1..n], f₂[1..n] & l₁[2..n], l₂[2..n]',
        'Station j = 1 to n (Left to Right)',
        'f₁[j] = min(f₁[j-1] + a_{1,j}, f₂[j-1] + t_{2,j-1} + a_{1,j})',
        'Trace l* then l_i[j] backward from j = n down to 2',
      ],
      [
        'Matrix Chain (MCM)',
        'Cost m[1..n, 1..n] & Split s[1..n, 1..n]',
        'Diagonal by chain length l = 2..n',
        'm[i,j] = min_{i≤k<j} {m[i,k] + m[k+1,j] + p_{i-1}p_kp_j}',
        'Recursive POP(s, 1, n) splitting at k = s[i,j]',
      ],
      [
        'Longest Common Subsequence',
        'Length c[0..m, 0..n] & Arrows b[1..m, 1..n]',
        'Row-by-row (i = 1..m, j = 1..n)',
        'If x_i==y_j: c[i-1,j-1]+1 (↖); else max(c[i-1,j] (↑), c[i,j-1] (←))',
        'PRINT-LCS(b, X, m, n) following ↖, ↑, ← arrows',
      ],
      [
        'Coin-Row Problem',
        'F[0..n]',
        'i = 1 to n (Left to Right)',
        'F[i] = max(C[i] + F[i-2], F[i-1]) with F[0]=0, F[1]=C[1]',
        'Backtrack from i = n: if C[i]+F[i-2] > F[i-1], pick coin i & jump to i-2',
      ],
      [
        'Change-Making Problem',
        'F[0..n] (min coins for amount i)',
        'i = 1 to n (Left to Right)',
        'F[i] = min_{j: i ≥ d_j} { F[i - d_j] } + 1, with F[0] = 0',
        'Subtract chosen denomination d_j repeatedly until amount = 0',
      ],
      [
        'Robot Coin Collecting',
        'F[1..n, 1..m]',
        'Row-by-row (i = 1..n, j = 1..m)',
        'F[i,j] = max(F[i-1, j], F[i, j-1]) + C[i, j]',
        'Trace from (n, m) to (1, 1) moving to larger of (i-1, j) or (i, j-1)',
      ],
      [
        '0/1 Knapsack & MFKnapsack',
        'F[0..n, 0..W] (Bottom-Up or -1 Memory Fn)',
        'Row-by-row OR Top-Down Memoized',
        'max(F[i-1, j], v_i + F[i-1, j - w_i]) if j ≥ w_i else F[i-1, j]',
        'If F[i,j] > F[i-1,j], include item i and move to (i-1, j - w_i)',
      ],
      [
        'Optimal BST (OBST)',
        'Cost C[1..n+1, 0..n] & Root R[1..n+1, 0..n]',
        'Diagonal by d = j - i = 1..n-1',
        'C[i,j] = min_{i≤k≤j} {C[i,k-1] + C[k+1,j]} + ∑_{s=i}^j p_s',
        'Root is k = R[1, n]; recursively build left R[1, k-1] & right R[k+1, n]',
      ],
      [
        'Warshall & Floyd',
        'R^(k)[1..n, 1..n] / D^(k)[1..n, 1..n]',
        'k = 1 to n matrices (in-place)',
        'Warshall: R[i,j] ∨ (R[i,k] ∧ R[k,j]) | Floyd: min(D[i,j], D[i,k]+D[k,j])',
        'Final matrix R^(n) gives transitive closure; D^(n) gives all-pairs shortest paths',
      ],
    ],
    workshopTitle: 'Interactive 4-Step Dynamic Programming Design Workshop',
    workshopScenario:
      'Pick recurrences, fill orders, and reconstruct solutions.',
    workshopQuestions: [
      {
        prompt:
          'Why do MCM and OBST fill tables diagonally (by length l = j - i + 1) instead of row-by-row?',
        options: [
          'Diagonal order uses less memory.',
          'Cell (i, j) reads (k+1, j) from a lower row (k+1 > i), which row-by-row order has not solved yet.',
          'The input matrices are symmetric.',
          'POP(s, 1, n) requires diagonal indexing.',
        ],
        correctIndex: 1,
        explanation:
          '(i, j) needs (i, k) in its row and (k+1, j) in a lower row. Filling by chain length guarantees both are already solved.',
      },
      {
        prompt:
          'What is the advantage of Top-Down Memory Function (`MFKnapsack`) over Bottom-Up DP?',
        options: [
          'It removes the table F[0..n, 0..W].',
          'Init F = -1 and recurse from (n, W) so only reachable states are computed (each at most once).',
          'It improves worst-case time from O(nW) to O(log n).',
          'It works without item weights.',
        ],
        correctIndex: 1,
        explanation:
          'Bottom-up fills every cell. The memory function starts at -1 and computes only the states actually reached.',
      },
      {
        prompt:
          'Paint n houses in a row (house i costs C[i]), with no two adjacent houses left unpainted. What is the DP?',
        options: [
          'F[i] = min cost for 1..i; F[i] = C[i] + min(F[i-1], F[i-2]), with F[0] = 0, F[1] = C[1].',
          'Build Horspool’s shift table on C[1..n].',
          'Use Warshall’s boolean matrix R^(k)[i, j].',
          'Use a 3D diagonal table of size n³.',
        ],
        correctIndex: 0,
        explanation:
          'If house i is painted, house i-1 was painted or skipped (so i-2 was painted): F[i] = C[i] + min(F[i-1], F[i-2]).',
      },
    ],
  },

  greedy: {
    id: 'greedy',
    badge: 'Core Concept 4 (Lectures 15–18)',
    title: 'Greedy Techniques: Feasible, Locally Optimal & Irrevocable Choices',
    subtitle:
      'Build a solution step by step, always taking the best immediate choice, never backtracking.',
    coreIdea:
      'Unlike DP, greedy commits to one locally optimal choice per step and shrinks to a single smaller problem.',
    whenToUseOnExam: [
      'Minimum Spanning Tree → Prim (grow one tree) or Kruskal (grow a forest of sorted edges).',
      'Single-source shortest paths, weights ≥ 0 → Dijkstra.',
      'Optimal prefix-free compression → Huffman (merge the two smallest trees).',
    ],
    tradeOffEquation:
      'Priority queue / sorting  ⇒  O(|E| lg |V|) for Prim, Kruskal, Dijkstra; O(n lg n) for Huffman',
    blueprintTitle: 'The 4-Step Greedy Algorithm Design Blueprint (Lectures 15–18)',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1: Verify the Three Greedy Choice Properties (Lecture 15 Slide 16)',
        subtitle: 'Every step must be Feasible, Locally Optimal, Irrevocable',
        bullets: [
          'Feasible: respects the constraints (no cycle, Change + dᵢ ≤ N, prefix-free).',
          'Locally optimal: best among feasible options (lightest cut edge, smallest d_u, two smallest weights).',
          'Irrevocable: never undone later.',
        ],
        formulaTemplate:
          'Greedy Choice = argmin / argmax over all FEASIBLE choices at the current step',
        pseudocodeTemplate:
          '// Check before applying Greedy:\n// Does the Locally Optimal choice always lead to a Globally Optimal solution?\n// Always TRUE for Prim, Kruskal, Dijkstra (w ≥ 0), and Huffman!\n// FALSE for general Coin Change (e.g. N=6, Coins={4,3,1}).',
      },
      {
        stepNumber: 2,
        title: 'Step 2: Preprocess / Initialize the Priority Queue or Sorted Order',
        subtitle: 'Organize candidates for fast extraction',
        bullets: [
          'Change-Making: sort coins d₁ > d₂ > … > dₖ.',
          'Kruskal: sort all edges by weight.',
          'Prim / Dijkstra: min-heap Q of fringe vertices keyed by w(v,u) (Prim) or d_u (Dijkstra).',
          'Huffman: queue of n one-node trees by frequency.',
        ],
        formulaTemplate:
          'Prim Priority Key:     d_u = min_{v ∈ V_T} w(v, u)\nDijkstra Priority Key: d_u = min_{v ∈ V_T} (d_v + w(v, u))',
        pseudocodeTemplate:
          'Initialize(Q)\nfor every vertex v in V do\n  d_v ← ∞; p_v ← null; Insert(Q, v, d_v)\nd_s ← 0; Decrease(Q, s, d_s)',
      },
      {
        stepNumber: 3,
        title: 'Step 3: Iteratively Extract the Best Candidate & Update State',
        subtitle: 'Extract the best candidate, update the state',
        bullets: [
          'Prim: take u* with the lightest cut edge; add to V_T and E_T; update neighbors.',
          'Kruskal: next edge (u, v); if Find(u) ≠ Find(v), add it and Union.',
          'Dijkstra: u* ← DeleteMin(Q); relax neighbors when d_{u*} + w(u*,u) < d_u.',
          'Huffman: merge the two smallest trees under a parent with their summed weight; re-insert.',
        ],
        formulaTemplate:
          'Dijkstra Edge Relaxation:\nif d_{u*} + w(u*, u) < d_u then\n  d_u ← d_{u*} + w(u*, u);  p_u ← u*;  Decrease(Q, u, d_u)',
        pseudocodeTemplate:
          'for i ← 0 to |V| - 1 do\n  u* ← DeleteMin(Q)\n  V_T ← V_T ∪ {u*}\n  for every u ∈ V - V_T adjacent to u* do\n    if d_{u*} + w(u*, u) < d_u then\n      d_u ← d_{u*} + w(u*, u); p_u ← u*; Decrease(Q, u, d_u)',
      },
      {
        stepNumber: 4,
        title: 'Step 4: Extract Final Tree, Paths, or Prefix Codes',
        subtitle: 'Read off the final answer',
        bullets: [
          'MST: sum the |V| - 1 edge weights.',
          'Shortest path: follow parent pointers p_v back to s.',
          'Huffman: left = 0, right = 1; L_avg = ∑ pᵢ·lᵢ.',
        ],
        formulaTemplate:
          'Huffman Average Length: L_avg = ∑_{i=1..n} (pᵢ × length(codeᵢ))\nCompression Ratio:      ((L_fixed - L_avg) / L_fixed) × 100%   where L_fixed = ⌈log₂ n⌉',
        pseudocodeTemplate:
          '// Decoding a Huffman Bitstream:\n// Start at root of Huffman Tree; read bit (0=Left, 1=Right)\n// When a leaf is reached, output its symbol and reset to root!',
      },
    ],
    patternMatrixTitle: 'Master Greedy Algorithms Reference Matrix (Lectures 15–18)',
    patternMatrixHeaders: [
      'Greedy Algorithm',
      'Problem Solved',
      'Greedy Choice at Each Step',
      'Feasibility / Constraint Check',
      'Time Efficiency',
    ],
    patternMatrixRows: [
      [
        'Greedy Change-Making',
        'Coin change for amount N',
        'Pick largest coin dᵢ ≤ remaining amount',
        'Change + dᵢ ≤ N (Not always globally optimal!)',
        'O(k log k + N)',
      ],
      [
        'Prim’s Algorithm',
        'Minimum Spanning Tree (MST)',
        'Lightest cut edge (v*, u*) with v* ∈ V_T, u* ∈ V - V_T',
        'u* ∉ V_T (guarantees expanding single tree is acyclic)',
        'Θ(|V|²) (Matrix) or O(|E| lg |V|) (Min-Heap)',
      ],
      [
        'Kruskal’s Algorithm',
        'Minimum Spanning Tree (MST)',
        'Lightest remaining edge e_{i_k} in sorted E',
        'E_T ∪ {e_{i_k}} is acyclic (Find(u) ≠ Find(v))',
        'O(|E| lg |E|) = O(|E| lg |V|)',
      ],
      [
        'Dijkstra’s Algorithm',
        'Single-Source Shortest Paths (w ≥ 0)',
        'Extract u* ∈ V - V_T with minimum distance d_{u*}',
        'Non-negative edge weights; relax d_{u*} + w(u*, u) < d_u',
        'Θ(|V|²) (Matrix) or O(|E| lg |V|) (Min-Heap)',
      ],
      [
        'Huffman’s Algorithm',
        'Optimal Prefix-Free Binary Code',
        'Merge two trees T_L, T_R with smallest weights in Q',
        'Symbols placed only at leaves (Prefix-Free Property)',
        'O(n lg n)',
      ],
    ],
    workshopTitle: 'Interactive Greedy Techniques Design Workshop',
    workshopScenario:
      'Greedy vs DP, Prim vs Kruskal, Dijkstra vs Prim.',
    workshopQuestions: [
      {
        prompt:
          'Which statement accurately compares Prim’s, Kruskal’s, and Dijkstra’s algorithms?',
        options: [
          'Prim grows one MST from v₀; Kruskal merges sorted acyclic edges into an MST; Dijkstra grows a Shortest-Path Tree via d_{u*} + w(u*, u) < d_u.',
          'Prim and Kruskal solve Shortest Path; Dijkstra solves MST.',
          'Dijkstra handles negative edges, while Prim does not.',
          'Kruskal needs a start vertex v₀, while Prim does not.',
        ],
        correctIndex: 0,
        explanation:
          'Prim and Kruskal build MSTs; Dijkstra builds a shortest-path tree by relaxing cumulative distances.',
      },
      {
        prompt:
          'Why are symbols placed strictly at LEAF nodes in a Huffman Tree?',
        options: [
          'To guarantee a Prefix-Free code (no codeword is a prefix of another) for unambiguous decoding.',
          'To give every codeword the same bit length.',
          'Internal nodes cannot store characters.',
          'To force height = log₂ n.',
        ],
        correctIndex: 0,
        explanation:
          'A symbol at an internal node would make its code a prefix of the codes below it, so decoding becomes ambiguous.',
      },
    ],
  },

  'iterative-improvement': {
    id: 'iterative-improvement',
    badge: 'Core Concept 5 (Lectures 19–24)',
    title: 'Iterative Improvement: Feasible Point to Optimal Solution',
    subtitle:
      'Start from a feasible solution and keep applying local improvements until none remain.',
    coreIdea:
      'Always hold a complete feasible state and improve it step by step: Simplex pivots, augmenting paths, or stability-improving proposals.',
    whenToUseOnExam: [
      'Linear program with ≤ constraints → add slack variables, run Simplex.',
      'Maximum transport from source s to sink t under capacities → Ford-Fulkerson / Edmonds-Karp (BFS labeling).',
      'Maximum pairing between two disjoint sets → bipartite matching via augmenting paths.',
      'n men, n women with rankings, no blocking pair → Gale-Shapley.',
    ],
    tradeOffEquation:
      'Pivot / augment tables  ⇒  guaranteed optimum (Max-Flow = Min-Cut, Berge, LP extreme-point theorem, man-optimal matching)',
    blueprintTitle: 'The 4-Step Iterative Improvement Design Blueprint (Lectures 19–24)',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1: Initialize a Trivial Feasible Starting State',
        subtitle: 'Start from a trivial feasible state',
        bullets: [
          'Simplex: add slacks; start at x = 0, sᵢ = bᵢ.',
          'Max-Flow: flow 0 on every edge; label s with (∞, -).',
          'Matching: M = ∅; queue all free vertices of V.',
          'Stable Marriage: everyone starts free.',
        ],
        formulaTemplate:
          'Standard LP Form: Maximize ∑ cⱼxⱼ  subject to  ∑ a_{ij}xⱼ + sᵢ = bᵢ  (xⱼ, sᵢ ≥ 0)\nInitial Basic Feasible Solution: x = 0, sᵢ = bᵢ, Z = 0',
        pseudocodeTemplate:
          '// Initialize Feasible Solution:\n// Simplex: Tableau with slack basis (s₁..sₘ)\n// Max-Flow: x_{ij} ← 0 for all edges (i,j)\n// Matching: M ← ∅, Q ← all free vertices in V',
      },
      {
        stepNumber: 2,
        title: 'Step 2: Search for an Improving Direction (Pivot / Augmenting Path / Proposal)',
        subtitle: 'Find an improving direction',
        bullets: [
          'Simplex: the most negative coefficient in the objective row enters.',
          'Max-Flow: label via forward edges with residual > 0 (+i) and backward edges with flow > 0 (-i).',
          'Matching: follow unmatched edges from V to U; a free u means an augmenting path.',
          'Marriage: a free man proposes to his best woman not yet tried.',
        ],
        formulaTemplate:
          'Simplex Minimum Ratio Test (Leaving Row r):\nr = argmin_{i : a_{ie} > 0} { bᵢ / a_{ie} }  (Ignore zero or negative column entries!)',
        pseudocodeTemplate:
          'while improvement exists do\n  Find Entering Variable / Augmenting Path / Next Proposal\n  Update Feasible State (Gauss-Jordan Pivot / Augment Flow / Symmetric Difference M ⊕ P)',
      },
      {
        stepNumber: 3,
        title: 'Step 3: Apply the State Transition (Pivot / Augment / Re-Engage)',
        subtitle: 'Apply the update, keep feasibility',
        bullets: [
          'Simplex: normalize the pivot row, eliminate the entering column elsewhere.',
          'Max-Flow: from t, add Δ on + edges, subtract Δ on - edges.',
          'Matching: flip the path (M ⊕ P); |M| grows by 1.',
          'Marriage: a woman accepts if she is free or prefers m to her fiancé.',
        ],
        formulaTemplate:
          'Flow Augmentation: x_{ij} ← x_{ij} + Δ  (on + edges),  x_{ji} ← x_{ji} - Δ  (on - edges)\nMatching Update:   |M_new| = |M_old| + 1  (via alternating path flip)',
        pseudocodeTemplate:
          '// Symmetric Difference along Augmenting Path P:\n// Unmatched edges in P join M; matched edges in P leave M\n// Net gain: +1 matched pair!',
      },
      {
        stepNumber: 4,
        title: 'Step 4: Verify Optimality / Termination Certificate',
        subtitle: 'Prove optimality at termination',
        bullets: [
          'Simplex: objective row all ≥ 0.',
          'Max-Flow: t unlabeled → cut capacity equals max flow.',
          'Matching: queue empties without reaching a free u → M is maximum.',
          'Marriage: ≤ n² proposals; man-optimal, no blocking pair.',
        ],
        formulaTemplate:
          'Max-Flow = Min-Cut Certificate:\nMax Flow Value v* = Capacity c(V_L, V_U) = ∑_{i ∈ V_L, j ∈ V_U} u_{ij}',
        pseudocodeTemplate:
          '// Stability Check for Matching M in O(n²):\n// For every pair (m, w) ∉ M:\n//   if m prefers w over M(m) AND w prefers m over M(w) -> Blocking Pair!',
      },
    ],
    patternMatrixTitle: 'Master Iterative Improvement Algorithms Reference (Lectures 19–24)',
    patternMatrixHeaders: [
      'Algorithm',
      'Feasible State Maintained',
      'Local Improvement Step',
      'Stopping / Optimality Criterion',
      'Time Complexity',
    ],
    patternMatrixRows: [
      [
        'Simplex Method (LP)',
        'Basic Feasible Solution (Extreme Point)',
        'Pivot: most negative obj coeff enters; min positive ratio leaves',
        'All objective row coefficients ≥ 0',
        'Polynomial average; exponential worst-case',
      ],
      [
        'Max-Flow (Edmonds-Karp)',
        'Feasible edge flow x_{ij} (0 ≤ x_{ij} ≤ u_{ij})',
        'Augment flow by bottleneck l_t along shortest BFS path s→t',
        'Sink t cannot be reached in residual network (Min-Cut reached)',
        'O(|V|·|E|²)',
      ],
      [
        'Max Bipartite Matching',
        'Valid 1-to-1 matching M ⊆ E',
        'Flip alternating path P between free v ∈ V and free u ∈ U',
        'No augmenting path exists (Queue Q empties)',
        'O(|V|·(|V| + |E|))',
      ],
      [
        'Stable Marriage (Gale-Shapley)',
        'Set of tentative engagements',
        'Free man m proposes to next w; w trades up if she prefers m',
        'All n men are engaged (no blocking pair exists)',
        'O(n²)',
      ],
    ],
    workshopTitle: 'Interactive Iterative Improvement Design Workshop',
    workshopScenario:
      'Simplex rules, min-cut, matching, and stability.',
    workshopQuestions: [
      {
        prompt:
          'In Simplex, if every entry in the entering variable’s column has a_{ie} ≤ 0, what does it mean?',
        options: [
          'The LP is UNBOUNDED (entering variable grows toward +∞ without hitting any constraint).',
          'The current solution is already optimal.',
          'The LP has no feasible solution.',
          'Pick the most negative ratio as the pivot row.',
        ],
        correctIndex: 0,
        explanation:
          'Only a_{ie} > 0 limits growth. If none exist, the entering variable grows forever: the LP is unbounded.',
      },
      {
        prompt:
          'In Gale-Shapley, does the order in which free men propose change the final matching?',
        options: [
          'No — every proposal order yields the exact same Man-Optimal (and Woman-Pessimal) stable matching.',
          'Yes — earlier men get their #1 choices.',
          'Only alphabetical order yields stability.',
          'Changing order switches to Woman-Optimal.',
        ],
        correctIndex: 0,
        explanation:
          'Proposal order never matters: Gale-Shapley always returns the man-optimal matching. Women proposing gives woman-optimal.',
      },
    ],
  },

  'limitations-of-power': {
    id: 'limitations-of-power',
    badge: 'Core Concept 6 (Lectures 25–26)',
    title: 'Coping with Limitations: P, NP, NP-Complete, Backtracking & Branch-and-Bound',
    subtitle:
      'Spot intractable (NP-Complete / NP-Hard) problems; solve them exactly by pruning a state-space tree.',
    coreIdea:
      'Exhaustive search is O(2ⁿ) or O(n!). Backtracking and Branch-and-Bound prune whole subtrees the moment a node is non-promising.',
    whenToUseOnExam: [
      'Find any/all exact solutions (n-Queens, Hamiltonian, Subset-Sum) → Backtracking (DFS + feasibility check).',
      'Find an optimal solution (0-1 Knapsack, Assignment, TSP) → Best-First Branch-and-Bound (ub / lb).',
      'Classify a problem as P, NP, NP-Hard, or NP-Complete.',
    ],
    tradeOffEquation:
      'Feasibility check + optimistic bound (ub / lb)  ⇒  early pruning with an exact, globally optimal answer',
    blueprintTitle: 'The 4-Step State-Space Tree Design Blueprint (Lectures 25–26)',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1: Classify the Problem (P vs. NP vs. NP-Complete)',
        subtitle: 'Classify first: P, NP, NP-Complete',
        bullets: [
          'P: solvable in polynomial time (Sorting, MST, Shortest Path, Bipartite Matching).',
          'NP: a proposed solution is verifiable in polynomial time (P ⊆ NP).',
          'NP-Complete: in NP, and every NP problem reduces to it (SAT, Clique, Vertex Cover, Hamiltonian, Subset-Sum, Coloring).',
        ],
        formulaTemplate:
          'Complexity Hierarchy:\nP ⊆ NP   |   NP-Complete = NP ∩ NP-Hard\nPolynomial Reduction: L₁ ≤_p L₂  (if L₂ ∈ P then L₁ ∈ P)',
        pseudocodeTemplate:
          '// Exam Classification Rule:\n// Shortest Path, MST, Sorting, Binary Search -> Class P\n// Hamiltonian Circuit, TSP, Subset-Sum, 0-1 Knapsack, SAT, Clique -> NP-Complete / NP-Hard',
      },
      {
        stepNumber: 2,
        title: 'Step 2: Define the State-Space Tree Tuple & Branching Rule',
        subtitle: 'Define the tree: one choice per level',
        bullets: [
          'n-Queens: level i places Queen i in a column.',
          'Subset-Sum: sort S ascending; branch with / without s_{i+1}.',
          'Knapsack B&B: sort by v/w descending; branch include / exclude.',
          'Assignment B&B: level i assigns person i to an unused job.',
        ],
        formulaTemplate:
          'Subset-Sum Node State: (current sum s, remaining sum r = ∑_{j=i+1}^n sⱼ)\nKnapsack Node State:   (weight w, value v, upper bound ub)',
        pseudocodeTemplate:
          '// Always preprocess/sort before building the State-Space Tree:\n// Subset-Sum: sort s₁ ≤ s₂ ≤ ... ≤ sₙ\n// 0-1 Knapsack B&B: sort by v₁/w₁ ≥ v₂/w₂ ≥ ... ≥ vₙ/wₙ',
      },
      {
        stepNumber: 3,
        title: 'Step 3: Formulate the Pruning / Bounding Function (Promising Test)',
        subtitle: 'Write the pruning rule',
        bullets: [
          'Subset-Sum: prune if s + s_{i+1} > d, or s + remaining sum < d.',
          'Knapsack: ub = v + (W - w)(v_{i+1}/w_{i+1}); prune if w > W or ub ≤ V_best.',
          'Assignment: lb = cost so far + row minima of unassigned; prune if lb ≥ C_best.',
        ],
        formulaTemplate:
          '0-1 Knapsack Upper Bound:   ub = v + (W - w) · (v_{i+1} / w_{i+1})\nAssignment Lower Bound:     lb = c_assigned + ∑_{unassigned p} min_j C[p, j]',
        pseudocodeTemplate:
          'if Node is Non-Promising (Infeasible OR Bound worse than Best Solution) then\n  Mark Node as PRUNED (×) and do NOT expand its children!\nelse\n  Expand children of Node',
      },
      {
        stepNumber: 4,
        title: 'Step 4: Choose Tree Traversal Strategy (DFS for Backtracking vs. Best-First for B&B)',
        subtitle: 'Pick the traversal',
        bullets: [
          'Backtracking = DFS: go deep, back up when a node is pruned.',
          'B&B = Best-First: expand the live node with the best bound (largest ub / smallest lb).',
          'New best leaf → update BestSoFar and prune every live node that cannot beat it.',
        ],
        formulaTemplate:
          'Pruning Rule in Branch-and-Bound:\nMaximization: Prune if ub ≤ V_best\nMinimization: Prune if lb ≥ C_best',
        pseudocodeTemplate:
          'while LiveNodes queue is not empty do\n  u ← ExtractBestBound(LiveNodes)\n  if u.bound is better than BestSolution then\n    Generate children of u, compute their bounds, and prune non-promising ones',
      },
    ],
    patternMatrixTitle: 'Backtracking vs. Branch-and-Bound Comparison Matrix (Lectures 25–26)',
    patternMatrixHeaders: [
      'Technique / Problem',
      'Problem Type',
      'Tree Search Order',
      'Pruning / Bound Formula',
      'Why Preprocessing Matters',
    ],
    patternMatrixRows: [
      [
        'Backtracking: n-Queens',
        'Constraint Satisfaction',
        'Depth-First Search (DFS)',
        'Col conflict c_i == c_k OR Diag conflict |c_i - c_k| == |i - k|',
        'Row-by-row placement eliminates row conflicts automatically',
      ],
      [
        'Backtracking: Subset-Sum',
        'Exact Sum = d',
        'Depth-First Search (DFS)',
        'Prune if s + s_{i+1} > d OR s + ∑_{j=i+1}^n s_j < d',
        'Sorting s₁ ≤ ... ≤ sₙ enables the s + s_{i+1} > d cutoff',
      ],
      [
        'Backtracking: Hamiltonian',
        'Graph Cycle Visiting All V',
        'Depth-First Search (DFS)',
        'Vertex must be adjacent & unvisited; last must connect to v₀',
        'Fixes start vertex v₀ to avoid cyclic duplicates',
      ],
      [
        'B&B: 0-1 Knapsack',
        'Maximization (Profit)',
        'Best-First (Largest ub)',
        'ub = v + (W - w)·(v_{i+1}/w_{i+1}); Prune if w > W or ub ≤ V_best',
        'Sorting by vᵢ/wᵢ ↓ makes fractional relaxation a valid upper bound',
      ],
      [
        'B&B: Assignment Problem',
        'Minimization (Cost)',
        'Best-First (Smallest lb)',
        'lb = cost_so_far + ∑ min remaining row entries; Prune if lb ≥ C_best',
        'Row-minimum sum gives an O(n) optimistic lower bound per node',
      ],
    ],
    workshopTitle: 'Interactive Backtracking, Branch-and-Bound & NP-Completeness Workshop',
    workshopScenario:
      'Bounds, pruning conditions, and P/NP classification.',
    workshopQuestions: [
      {
        prompt:
          '0-1 Knapsack Branch-and-Bound (W = 10): Item 1 (w=4, v=40, v/w=10), Item 2 (w=7, v=42, v/w=6), Item 3 (w=5, v=25, v/w=5). What is ub at Node 1 (with Item 1: w=4, v=40)?',
        options: [
          'ub = 40 + (10 - 4) × 6 = 76',
          'ub = 40 + (10 - 4) × 10 = 100',
          'ub = 40 + 42 = 82',
          'ub = 40 + (10 - 4) × 5 = 70',
        ],
        correctIndex: 0,
        explanation:
          'The next item is Item 2 with v/w = 42/7 = 6, so ub = 40 + (10 - 4) × 6 = 76.',
      },
      {
        prompt:
          'Which statement about P, NP, and NP-Complete is TRUE?',
        options: [
          'P ⊆ NP, and D is NP-Complete if D ∈ NP and every problem in NP reduces to D in polynomial time.',
          'Dijkstra’s Shortest Path and MST are NP-Complete.',
          'Backtracking and Branch-and-Bound solve NP-Complete problems in worst-case O(n²).',
          'NP stands for "Not Polynomial".',
        ],
        correctIndex: 0,
        explanation:
          'NP = Nondeterministic Polynomial (verifiable in polynomial time). Anything in P is verifiable, so P ⊆ NP.',
      },
    ],
  },
};

interface PastExamDesignQuestion extends ArchiveDesignQuestion {}

const PAST_EXAM_DESIGN_QUESTIONS: PastExamDesignQuestion[] = [
  {
    id: 'm-horspool-preprocess-design',
    examType: 'M',
    examPaper: 'Spring 2025 MidTerm & Winter 2023 MidTerm Q1',
    marks: '4 Marks',
    paradigm: 'input-enhancement',
    title: 'Horspool ShiftTable Design & Avoiding the Zero-Shift Trap',
    questionPrompt:
      'Write ShiftTable(P[0..m-1]), state the piecewise formula for t(c), and explain why j stops at m - 2.',
    howToSolveSteps: [
      'Piecewise t(c): m if c ∉ P[0..m-2]; otherwise m - 1 - j for the rightmost j ∈ [0..m-2] with P[j] = c.',
      'Init: set every alphabet entry Table[i] ← m.',
      'Fill: scan j = 0 to m - 2 and set Table[P[j]] ← m - 1 - j (rightmost occurrence overwrites earlier ones).',
      'Why stop at m - 2? Including j = m - 1 sets Table[P[m-1]] = 0, causing an infinite zero-shift loop on mismatch.',
    ],
    officialSolution:
      'Stop at j = m - 2 so a char appearing only at P[m-1] gets full shift m, while earlier chars get distance m - 1 - j from P[m-1].',
    codeOrFormula: `Algorithm ShiftTable(P[0..m - 1])
// Input: Pattern P[0..m - 1] and alphabet
// Output: Table[0..size - 1] indexed by alphabet chars
for i ← 0 to size - 1 do
    Table[i] ← m
for j ← 0 to m - 2 do
    Table[P[j]] ← m - 1 - j
return Table`,
  },
  {
    id: 'm-dist-counting-stability-design',
    examType: 'M',
    examPaper: 'Question Pool & Fall 2023 MidTerm Q1',
    marks: '3 Marks',
    paradigm: 'input-enhancement',
    title: 'Stable Distribution Counting Sort in Θ(n + (u - l))',
    questionPrompt:
      'Write DistributionCounting(A[0..n-1], l, u) for integers in [l..u] and explain why the last loop goes backward.',
    howToSolveSteps: [
      'Allocate: D[0..u-l] ← 0 and output S[0..n-1].',
      'Frequencies: increment D[A[i] - l] for i = 0..n - 1.',
      'Prefix sums: D[j] ← D[j - 1] + D[j] for j = 1..u - l (gives 1-based end index of value l + j).',
      'Backward scan (n - 1 down to 0): places rightmost duplicate into its rightmost slot first, preserving stability.',
    ],
    officialSolution:
      'Sorts in linear Θ(n + (u - l)) time with zero element comparisons by turning prefix sums D[j] into direct output positions.',
    codeOrFormula: `Algorithm DistributionCounting(A[0..n - 1], l, u)
for j ← 0 to u - l do D[j] ← 0
for i ← 0 to n - 1 do D[A[i] - l] ← D[A[i] - l] + 1
for j ← 1 to u - l do D[j] ← D[j - 1] + D[j]
for i ← n - 1 down to 0 do
    j ← A[i] - l
    S[D[j] - 1] ← A[i]
    D[j] ← D[j] - 1
return S`,
  },
  {
    id: 'm-btree-node-capacity-design',
    examType: 'M',
    examPaper: 'Winter 2023 MidTerm Q3 & Fall 2023 MidTerm Q2',
    marks: '4 Marks',
    paradigm: 'pre-structuring',
    title: 'B-Tree Node Bounds & Leaf Overflow Split',
    questionPrompt:
      'State root and non-root bounds for a B-Tree of order m ≥ 2, and explain how insertion splits an overflowing leaf.',
    howToSolveSteps: [
      'Root bounds: 1 to m - 1 keys (2 to m children if internal).',
      'Non-root internal bounds: ⌈m/2⌉ - 1 to m - 1 keys (⌈m/2⌉ to m children).',
      'Leaf depth: all leaves stay at the exact same level.',
      'Overflow split: inserting into a full leaf gives m keys → promote median key at ⌈m/2⌉ to parent; split into left (⌈m/2⌉ - 1 keys) and right (⌊m/2⌋ keys), cascading upward if parent overflows.',
    ],
    officialSolution:
      'Height only grows when the root splits into a 1-key root with 2 children, keeping all leaves balanced and operations in O(log_m n).',
    codeOrFormula: `B-Tree of Order m Node Capacity Rules:
• Max Keys per Node:        m - 1       (Max Children = m)
• Min Keys (Root):          1           (Min Children = 2 if internal)
• Min Keys (Non-Root):      ⌈m/2⌉ - 1   (Min Children = ⌈m/2⌉)
• Median Key on Split (m):  Key at 1-based index ⌈m/2⌉ promoted to Parent`,
  },
  {
    id: 'm-dp-memory-function-design',
    examType: 'M',
    examPaper: 'Spring 2025 MidTerm & Question Pool DP Design',
    marks: '4 Marks',
    paradigm: 'dynamic-programming',
    title: 'Top-Down Memory Function (MFKnapsack)',
    questionPrompt:
      'How does Memory Function combine Top-Down recursion and Bottom-Up DP for 0-1 Knapsack? Write MFKnapsack(i, j).',
    howToSolveSteps: [
      'Hybrid trade-off: computes only needed states (like Top-Down) and caches each state once in F (like Bottom-Up).',
      'Init table: F[0, j] = 0, F[i, 0] = 0; set all F[1..n, 1..W] = -1 ("uncomputed").',
      'Memo check: if F[i, j] ≥ 0, return cached F[i, j] in O(1).',
      'Otherwise compute recurrence value, save F[i, j] ← value, and return it.',
    ],
    officialSolution:
      'MFKnapsack(n, W) skips unreachable capacities while evaluating every reachable (i, j) state at most once.',
    codeOrFormula: `Algorithm MFKnapsack(i, j)
// Array F[0..n, 0..W]: row 0 & col 0 = 0, rest = -1
if F[i, j] < 0 then
    if j < Weights[i] then
        value ← MFKnapsack(i - 1, j)
    else
        value ← max(MFKnapsack(i - 1, j),
                    Values[i] + MFKnapsack(i - 1, j - Weights[i]))
    F[i, j] ← value
return F[i, j]`,
  },
  {
    id: 'f-fall2020-q2-max-spanning-tree',
    examType: 'F',
    examPaper: 'Fall 2020 Final Exam Q2',
    marks: '4 Marks',
    paradigm: 'greedy',
    title: 'Maximum Spanning Tree (Modifying Kruskal / Prim)',
    questionPrompt:
      'How do you modify Kruskal’s or Prim’s algorithm—or transform weights—to find a Maximum Spanning Tree?',
    howToSolveSteps: [
      'Kruskal: sort edges in decreasing weight order w(e₁) ≥ w(e₂) ≥ ... and pick edges that do not form a cycle.',
      'Prim: replace Min-Heap with a Max-Heap and pick the maximum-weight cut edge at each step.',
      'Weight transform: negate all weights w′(e) = -w(e) and run standard MST (minimizing −∑w equals maximizing ∑w).',
    ],
    officialSolution:
      'Reversing edge order in Kruskal/Prim (or negating weights w′ = -w) yields a Maximum Spanning Tree in O(|E| log |V|) time.',
    codeOrFormula: `Algorithm MaxKruskal(G = (V, E))
// Sort E in decreasing weight order: w(e_{i_1}) ≥ w(e_{i_2}) ≥ ...
E_T ← ∅;  ecounter ← 0;  k ← 0
while ecounter < |V| - 1 do
    k ← k + 1
    if E_T ∪ {e_{i_k}} is acyclic then
        E_T ← E_T ∪ {e_{i_k}};  ecounter ← ecounter + 1
return E_T`,
  },
  {
    id: 'f-fall2020-q3a-unweighted-mst',
    examType: 'F',
    examPaper: 'Fall 2020 Final Exam Q3(a)',
    marks: '3 Marks',
    paradigm: 'greedy',
    title: 'Spanning Tree When All Edge Weights Are Equal',
    questionPrompt:
      'If every edge in a connected graph G = (V, E) has the same weight c, what is the fastest MST algorithm and its complexity?',
    howToSolveSteps: [
      'Fixed edge count: every spanning tree has exactly |V| - 1 edges.',
      'Equal total cost: every spanning tree has weight (|V| - 1)·c, so ANY spanning tree is an MST.',
      'Algorithm: skip sorting/heaps—just run BFS or DFS from any vertex.',
      'Complexity: Θ(|V| + |E|) linear time (faster than O(|E| log |V|)).',
    ],
    officialSolution:
      'Since every spanning tree costs (|V| - 1)·c, a single BFS or DFS builds an MST in Θ(|V| + |E|) time.',
    codeOrFormula: `Every Spanning Tree has |E_T| = |V| - 1 edges.
If w(e) = c for all e ∈ E:
  Total Weight(T) = (|V| - 1) × c  (identical for all spanning trees)
Optimal Algorithm: Run BFS or DFS → Θ(|V| + |E|)`,
  },
  {
    id: 'f-fall2020-q3b-negative-weights-mst',
    examType: 'F',
    examPaper: 'Fall 2020 Final Exam Q3(b)',
    marks: '4 Marks',
    paradigm: 'greedy',
    title: 'Prim & Kruskal with Negative Edge Weights',
    questionPrompt:
      'Do Prim’s and Kruskal’s MST algorithms work with negative edge weights? Justify and contrast with Dijkstra.',
    howToSolveSteps: [
      'Answer: YES — both Prim and Kruskal work with negative edge weights.',
      'Proof: every spanning tree has fixed size |V| - 1. Shifting all edges by +C adds (|V| - 1)·C to every tree equally, preserving minimum order.',
      'Contrast with Dijkstra: Dijkstra FAILS on negative edges because paths have varying edge counts, so a later negative edge can shrink distance to an already-finalized vertex.',
    ],
    officialSolution:
      'YES for Prim & Kruskal (fixed |V| - 1 edges + cut property depends only on relative edge order). NO for Dijkstra (requires w(e) ≥ 0).',
    codeOrFormula: `Uniform Weight Shift Proof:
Let C = |min_{e ∈ E} w(e)| + 1 so w'(e) = w(e) + C > 0 for all e.
For any spanning tree T with |V| - 1 edges:
  w'(T) = ∑_{e ∈ T} (w(e) + C) = w(T) + (|V| - 1)·C
Since (|V| - 1)·C is constant, T minimizes w'(T) ⇔ T minimizes w(T).`,
  },
  {
    id: 'f-fall2020-q5-activity-selection',
    examType: 'F',
    examPaper: 'Fall 2020 Final Exam Q5',
    marks: '5 Marks',
    paradigm: 'greedy',
    title: 'Recursive Greedy Activity-Selection Algorithm',
    questionPrompt:
      'Given n activities sorted by finish time (f₁ ≤ ... ≤ fₙ), state the greedy choice and write Recursive-Activity-Selector(s, f, k, n).',
    howToSolveSteps: [
      'Greedy choice: always select the compatible activity with the earliest finish time f_m (leaves max remaining time).',
      'Parameters: k = index of last picked activity (dummy a₀ has f₀ = 0).',
      'Skip overlaps: advance m ← k + 1 while m ≤ n and s[m] < f[k].',
      'Recurse: if m ≤ n, return {a_m} ∪ Recursive-Activity-Selector(s, f, m, n); else return ∅.',
    ],
    officialSolution:
      'With finish times pre-sorted, one forward scan finds all compatible earliest-finishing activities in Θ(n) total time (Θ(n log n) if unsorted).',
    codeOrFormula: `Algorithm Recursive-Activity-Selector(s, f, k, n)
// Initial call: Recursive-Activity-Selector(s, f, 0, n) with f[0] = 0
m ← k + 1
while m ≤ n and s[m] < f[k] do
    m ← m + 1
if m ≤ n then
    return {a_m} ∪ Recursive-Activity-Selector(s, f, m, n)
else
    return ∅`,
  },
  {
    id: 'f-spring2021-q5a-tree-bipartite-matching',
    examType: 'F',
    examPaper: 'Spring 2021 Final Exam Q5(a)',
    marks: '5 Marks',
    paradigm: 'iterative-improvement',
    title: 'Every Tree is Bipartite + O(|V|) Maximum Matching',
    questionPrompt:
      'Why is every tree bipartite, and how can you find a maximum matching in a tree in O(|V|) time from leaves upward?',
    howToSolveSteps: [
      'Bipartite proof: a graph is bipartite iff it has no odd cycles; trees have NO cycles at all (2-color by even vs. odd depth from root).',
      'Leaf greedy rule: a leaf v has only one edge (v, p), so matching it to parent p is always safe.',
      'Algorithm: run post-order DFS; if child v and parent u are both unmatched, add (u, v) to M.',
      'Complexity: single tree traversal ⇒ Θ(|V|) time.',
    ],
    officialSolution:
      'Trees are 2-colorable by level parity (bipartite), and a bottom-up post-order DFS finds a maximum matching in O(|V|) time.',
    codeOrFormula: `Algorithm TreeMaxMatching(T, u, parent)
// Post-order DFS in O(|V|) time
for each child v of u (v ≠ parent) do
    TreeMaxMatching(T, v, u)
    if v is unmatched and u is unmatched then
        M ← M ∪ {(u, v)}
        mark both u and v as matched`,
  },
  {
    id: 'f-spring2021-q6-stable-marriage-design',
    examType: 'F',
    examPaper: 'Spring 2021 Final Exam Q6(a, b)',
    marks: '6 Marks',
    paradigm: 'iterative-improvement',
    title: 'O(n²) Stability Checker & 2×2 Dual Stable Matching Instance',
    questionPrompt:
      '(a) Design an O(n²) algorithm to test if matching M is stable. (b) Give a 2×2 instance where man-optimal and woman-optimal differ.',
    howToSolveSteps: [
      'Preprocess ranks (O(n²)): build ManRank[m, w] and WomanRank[w, m] for O(1) preference comparison.',
      'Scan all n² pairs: if ManRank[m, w] < ManRank[m, Partner[m]] AND WomanRank[w, m] < WomanRank[w, Partner[w]], return FALSE (blocking pair).',
      'Otherwise return TRUE after scanning all pairs (total time O(n²)).',
      'Part (b) 2×2 example: m₁: (w₁, w₂), m₂: (w₂, w₁); w₁: (m₂, m₁), w₂: (m₁, m₂). Men proposing gives {(m₁, w₁), (m₂, w₂)}; women proposing gives {(m₁, w₂), (m₂, w₁)}.',
    ],
    officialSolution:
      'Inverting preference lists into rank lookup matrices tests every (m, w) pair for blocking in O(1), giving an O(n²) verifier.',
    codeOrFormula: `Algorithm IsStableMatching(M, ManPref, WomanPref, n)
for m ← 1 to n do
    for rank ← 1 to n do ManRank[m, ManPref[m, rank]] ← rank
for w ← 1 to n do
    for rank ← 1 to n do WomanRank[w, WomanPref[w, rank]] ← rank
for m ← 1 to n do
    for w ← 1 to n do
        if w ≠ Partner[m] then
            if ManRank[m, w] < ManRank[m, Partner[m]] and
               WomanRank[w, m] < WomanRank[w, Partner[w]] then
                return FALSE // blocking pair!
return TRUE`,
  },
  {
    id: 'f-winter2023-q4-simplex-standard-form',
    examType: 'F',
    examPaper: 'Winter 2023 Final Exam Q4(a, b)',
    marks: '6 Marks',
    paradigm: 'iterative-improvement',
    title: '5 Steps of Simplex & Standard Form LP Conversion',
    questionPrompt:
      '(a) List the 5 steps of Simplex. (b) Convert to Standard Form: Min -3x₁ + 2x₂ s.t. x₁ - x₂ ≥ 3, 2x₁ + 3x₂ ≤ 5, x₁ ≥ 0, x₂ free.',
    howToSolveSteps: [
      'Simplex 5 steps: (0) Init tableau with slacks; (1) Optimality test (all objective row entries ≥ 0 → stop); (2) Entering var = most negative objective entry; (3) Leaving var = min positive ratio bᵢ / a_{ie} (none > 0 ⇒ unbounded); (4) Pivot to make pivot = 1 and clear column, loop to (1).',
      'Min → Max: replace Min(-3x₁ + 2x₂) with Max Z = 3x₁ - 2x₂.',
      'Free var x₂: substitute x₂ = x₂′ - x₂″ with x₂′, x₂″ ≥ 0.',
      'Equalities: ≥ constraint subtracts surplus s₁ ≥ 0; ≤ constraint adds slack s₂ ≥ 0.',
    ],
    officialSolution:
      'Standard Form requires Maximization, equality constraints with RHS ≥ 0, and all variables ≥ 0 via negation, slacks/surpluses, and x′ − x″ substitution.',
    codeOrFormula: `Converted Standard Form LP (Winter 2023 Final Q4b):
Maximize   Z = 3x₁ - 2x₂' + 2x₂''
subject to:
   x₁ -  x₂' +  x₂'' - s₁      = 3
  2x₁ + 3x₂' - 3x₂''      + s₂ = 5
  x₁, x₂', x₂'', s₁, s₂ ≥ 0`,
  },
  {
    id: 'f-winter2023makeup-q4c-3color-sort',
    examType: 'F',
    examPaper: 'Winter 2023 MakeUp Final Exam Q4(c)',
    marks: '4 Marks',
    paradigm: 'input-enhancement',
    title: 'O(n) Sort for 3 Colors (Red, White, Blue)',
    questionPrompt:
      'Sort array A[0..n-1] containing Red, White, and Blue items into [Red..., White..., Blue...] order in O(n) time.',
    howToSolveSteps: [
      '3-Pointer Partition (O(n) time, O(1) space): track `low = 0` (Red), `mid = 0` (scan), `high = n - 1` (Blue).',
      'If A[mid] == RED: swap(A[low], A[mid]), low++, mid++.',
      'If A[mid] == WHITE: mid++.',
      'If A[mid] == BLUE: swap(A[mid], A[high]), high-- (keep mid unchanged to inspect swapped element).',
      'Alt — Distribution Counting (O(n) time, O(n) space): map Red=0, White=1, Blue=2 and count.',
    ],
    officialSolution:
      'Only 3 distinct keys beats Ω(n log n) comparison sorting via a single-pass O(n) 3-way partition or counting sort.',
    codeOrFormula: `Algorithm ThreeColorSort(A[0..n - 1])
low ← 0;  mid ← 0;  high ← n - 1
while mid ≤ high do
    if A[mid] == RED then
        swap(A[low], A[mid]);  low ← low + 1;  mid ← mid + 1
    else if A[mid] == WHITE then
        mid ← mid + 1
    else // BLUE
        swap(A[mid], A[high]);  high ← high - 1`,
  },
  {
    id: 'f-fall2025-q5-np-completeness-classification',
    examType: 'F',
    examPaper: 'Fall 2025 Final Q5 & Fall 2025 CFE Final Q6',
    marks: '5 Marks',
    paradigm: 'limitations-of-power',
    title: 'P vs. NP vs. NP-Complete + Backtracking vs. Branch-and-Bound',
    questionPrompt:
      '(a) Define P, NP, NP-Complete and classify MST, Dijkstra, 0-1 Knapsack, TSP, Hamiltonian Circuit, Graph Coloring. (b) Compare Backtracking and Branch-and-Bound.',
    howToSolveSteps: [
      'Definitions: P = solved in polynomial time; NP = verified in polynomial time (P ⊆ NP); NP-Complete = in NP and every NP problem reduces to it in poly-time.',
      'Classification: MST, Dijkstra ∈ P (and NP). 0-1 Knapsack, TSP, Hamiltonian Circuit, Graph Coloring ∈ NP-Complete (decision) / NP-Hard (optimization).',
      'Problem type: Backtracking solves decision/constraint problems (n-Queens, Subset-Sum); Branch-and-Bound solves optimization problems (0-1 Knapsack, TSP, Assignment).',
      'Traversal & pruning: Backtracking uses DFS and prunes infeasibility only; Branch-and-Bound uses Best-First search and prunes on feasibility + bound (ub ≤ V_best or lb ≥ C_best).',
    ],
    officialSolution:
      'Poly-time graph algorithms (MST, Shortest Path) sit in P, while TSP, Hamiltonian Circuit, 0-1 Knapsack, and Coloring are NP-Complete / NP-Hard.',
    codeOrFormula: `CPCS-324 Classification Cheat-Sheet:
• Class P (Polynomial):  Sorting, Binary Search, Prim/Kruskal MST,
                         Dijkstra, Floyd, Bipartite Matching
• NP-Complete / NP-Hard: CNF-SAT, 3-SAT, Clique, Vertex Cover, Hamiltonian Circuit,
                         TSP, Subset-Sum, 0-1 Knapsack, Graph Coloring`,
  },
  {
    id: 'f-winter2023makeup-q5-branch-and-bound-knapsack-design',
    examType: 'F',
    examPaper: 'Winter 2023 MakeUp Final Q5(b) & Fall 2025 CFE Final Q5(b)',
    marks: '5 Marks',
    paradigm: 'limitations-of-power',
    title: '0-1 Knapsack Branch-and-Bound: Upper Bound & Pruning Rules',
    questionPrompt:
      'State the preprocessing step, Upper Bound (ub) formula, and two pruning conditions for 0-1 Knapsack Branch-and-Bound.',
    howToSolveSteps: [
      'Preprocess: sort items by decreasing ratio v₁/w₁ ≥ v₂/w₂ ≥ ... ≥ vₙ/wₙ.',
      'Upper bound at level i (weight w, value v): ub = v + (W - w) × (v_{i+1} / w_{i+1}).',
      'Prune node if: (1) w > W (infeasible), OR (2) ub ≤ V_best (cannot beat current best solution).',
    ],
    officialSolution:
      'Sorting by decreasing vᵢ/wᵢ ensures fractional filling of remaining capacity (W - w) with item i + 1 gives a valid upper bound.',
    codeOrFormula: `0-1 Knapsack Branch-and-Bound Rules:
1. Pre-sort items:  v₁/w₁ ≥ v₂/w₂ ≥ ... ≥ vₙ/wₙ
2. Upper Bound at level i:
     ub = v + (W - w) × (v_{i+1} / w_{i+1})
3. Prune Node if:
     (a) w > W        (Infeasible)
     (b) ub ≤ V_best  (Cannot improve best integer value)`,
  },
];

const ALL_DESIGN_QUESTIONS: PastExamDesignQuestion[] = [
  ...EXTRA_DESIGN_QUESTIONS.filter((q) => q.examType === 'A'),
  ...PAST_EXAM_DESIGN_QUESTIONS,
  ...EXTRA_DESIGN_QUESTIONS.filter((q) => q.examType !== 'A'),
];

export const DesignView: React.FC<DesignViewProps> = ({ algorithm }) => {
  // Default to the paradigm category of the currently selected sidebar algorithm,
  // but allow the user to freely switch between the 6 Core Course Paradigms!
  const [selectedParadigm, setSelectedParadigm] = useState<ModuleCategory>(algorithm.category);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [activeSection, setActiveSection] = useState<'blueprint' | 'questions'>('blueprint');
  const [examFilter, setExamFilter] = useState<'all' | 'A' | 'M' | 'F' | 'S' | 'paradigm'>('all');
  const [revealedStepsById, setRevealedStepsById] = useState<Record<string, number>>({});

  useEffect(() => {
    setSelectedParadigm(algorithm.category);
  }, [algorithm.category]);

  const activeData = PARADIGM_MASTER_DATA[selectedParadigm];
  const assignmentDesignCount = ALL_DESIGN_QUESTIONS.filter((q) => q.examType === 'A').length;
  const midtermDesignCount = ALL_DESIGN_QUESTIONS.filter((q) => q.examType === 'M').length;
  const finalDesignCount = ALL_DESIGN_QUESTIONS.filter((q) => q.examType === 'F').length;
  const slideDesignCount = ALL_DESIGN_QUESTIONS.filter((q) => q.examType === 'S').length;
  const filteredExamQuestions = ALL_DESIGN_QUESTIONS.filter((q) => {
    if (examFilter === 'A') return q.examType === 'A';
    if (examFilter === 'M') return q.examType === 'M';
    if (examFilter === 'F') return q.examType === 'F';
    if (examFilter === 'S') return q.examType === 'S';
    if (examFilter === 'paradigm') return q.paradigm === selectedParadigm;
    return true;
  });

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    const key = `${selectedParadigm}-${qIdx}`;
    setSelectedAnswers((prev) => ({
      ...prev,
      [key]: optIdx,
    }));
  };

  const resetWorkshop = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      activeData.workshopQuestions.forEach((_, idx) => {
        delete next[`${selectedParadigm}-${idx}`];
      });
      return next;
    });
  };

  const totalQuestions = activeData.workshopQuestions.length;
  const answeredCount = activeData.workshopQuestions.filter(
    (_, idx) => selectedAnswers[`${selectedParadigm}-${idx}`] !== undefined
  ).length;
  const correctCount = activeData.workshopQuestions.filter(
    (q, idx) => selectedAnswers[`${selectedParadigm}-${idx}`] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Top 6-Paradigm Master Switcher */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-4 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
                Design Mode · 6 Paradigms
              </span>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                M: {midtermDesignCount} Midterm Design Qs
              </span>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                F: {finalDesignCount} Final Design Qs
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-1.5 flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-400" />
              Design Playbook
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Switch cleanly between the 6 Design Blueprints and the Exam &amp; Assignment Questions archive.
            </p>
          </div>
          {/* Clean Focused Section Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-950/90 p-1.5 rounded-xl border border-slate-800 self-start md:self-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveSection('blueprint')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-mono font-bold transition cursor-pointer ${
                activeSection === 'blueprint'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <span>📘 Blueprints (6 Paradigms)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('questions')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-mono font-bold transition cursor-pointer ${
                activeSection === 'questions'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <span>📝 Exam &amp; Assignment Qs ({ALL_DESIGN_QUESTIONS.length})</span>
            </button>
          </div>
        </div>

        {/* 6 Big Paradigm Selector Cards (only in Blueprint view) */}
        {activeSection === 'blueprint' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          <button
            type="button"
            onClick={() => setSelectedParadigm('input-enhancement')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              selectedParadigm === 'input-enhancement'
                ? 'border-indigo-500 bg-indigo-950/40 ring-1 ring-indigo-500/50 shadow-md'
                : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/60'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
                  1. Input Enhancement
                </span>
                <Layers className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-sm font-bold text-white">Preprocessing &amp; Lookup Tables</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Precompute tables (<code className="font-mono">Count</code>, <code className="font-mono">D</code>, <code className="font-mono">t(c)</code>, <code className="font-mono">d₂(k)</code>) to speed up sorting and matching.
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-indigo-300 pt-1 border-t border-slate-800/80">
              <span>Counting Sorts, Horspool, Boyer-Moore</span>
              <ArrowRight className="w-3 h-3 ml-auto" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedParadigm('pre-structuring')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              selectedParadigm === 'pre-structuring'
                ? 'border-emerald-500 bg-emerald-950/40 ring-1 ring-emerald-500/50 shadow-md'
                : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/60'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  2. Pre-Structuring
                </span>
                <Database className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-sm font-bold text-white">Access-Optimized Data Structures</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Hash tables (<code className="font-mono">α = n/m</code>) for <code className="font-mono">O(1)</code>, B-Trees (order <code className="font-mono">m</code>) for <code className="font-mono">O(log n)</code>.
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-300 pt-1 border-t border-slate-800/80">
              <span>Separate Chaining, Linear Probing, B-Trees</span>
              <ArrowRight className="w-3 h-3 ml-auto" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedParadigm('dynamic-programming')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              selectedParadigm === 'dynamic-programming'
                ? 'border-violet-500 bg-violet-950/40 ring-1 ring-violet-500/50 shadow-md'
                : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/60'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 font-bold">
                  3. Dynamic Programming
                </span>
                <GitBranch className="w-4 h-4 text-violet-400" />
              </div>
              <div className="text-sm font-bold text-white">The 4-Step Optimal Framework</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Substructure → Recurrence → Table → Backtrack (<code className="font-mono">POP</code>, <code className="font-mono">PRINT-LCS</code>).
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-violet-300 pt-1 border-t border-slate-800/80">
              <span>ALS, MCM, LCS, Knapsack, OBST, Floyd</span>
              <ArrowRight className="w-3 h-3 ml-auto" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedParadigm('greedy')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              selectedParadigm === 'greedy'
                ? 'border-amber-500 bg-amber-950/40 ring-1 ring-amber-500/50 shadow-md'
                : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/60'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                  4. Greedy Techniques
                </span>
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-sm font-bold text-white">Feasible, Locally Optimal, Irrevocable</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Take the best local choice at every step: cut edge, union-find, relaxation, tree merge.
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-amber-300 pt-1 border-t border-slate-800/80">
              <span>Prim, Kruskal, Dijkstra, Huffman</span>
              <ArrowRight className="w-3 h-3 ml-auto" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedParadigm('iterative-improvement')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              selectedParadigm === 'iterative-improvement'
                ? 'border-cyan-500 bg-cyan-950/40 ring-1 ring-cyan-500/50 shadow-md'
                : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/60'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  5. Iterative Improvement
                </span>
                <RotateCcw className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-sm font-bold text-white">Simplex, Max-Flow, Matching &amp; Marriage</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Start feasible, then improve: pivots, augmenting paths (<code className="font-mono">Max-Flow = Min-Cut</code>), proposals.
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-cyan-300 pt-1 border-t border-slate-800/80">
              <span>Simplex LP, Ford-Fulkerson, Bipartite, Gale-Shapley</span>
              <ArrowRight className="w-3 h-3 ml-auto" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedParadigm('limitations-of-power')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              selectedParadigm === 'limitations-of-power'
                ? 'border-rose-500 bg-rose-950/40 ring-1 ring-rose-500/50 shadow-md'
                : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/60'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-rose-400 font-bold">
                  6. Coping with Limitations
                </span>
                <Cpu className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-sm font-bold text-white">P, NP, Backtracking &amp; Branch-and-Bound</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Classify P vs. NP, then prune state-space trees by feasibility (DFS) or bounds (<code className="font-mono">ub</code> / <code className="font-mono">lb</code>).
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-rose-300 pt-1 border-t border-slate-800/80">
              <span>Subset-Sum, n-Queens, Knapsack B&amp;B, Assignment B&amp;B</span>
              <ArrowRight className="w-3 h-3 ml-auto" />
            </div>
          </button>
        </div>
        )}
      </div>

      {/* Active Paradigm Overview, Blueprint & Workshop (only in Blueprint view) */}
      {activeSection === 'blueprint' && (
      <>
      {/* Active Paradigm Overview & Exam Recognition Rules */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-300 font-semibold">
              {activeData.badge}
            </span>
            <h3 className="text-lg font-bold text-white mt-0.5">{activeData.title}</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{activeData.subtitle}</p>
          </div>
          <div className="rounded-lg bg-slate-950 border border-indigo-500/30 px-3.5 py-2.5 text-xs font-mono text-amber-200 shrink-0 max-w-md">
            <div className="text-[10px] uppercase tracking-wider text-indigo-400 mb-0.5 flex items-center gap-1">
              <Cpu className="w-3 h-3" />
              Trade-Off
            </div>
            {activeData.tradeOffEquation}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 rounded-lg bg-slate-950/70 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Core Idea
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">{activeData.coreIdea}</p>
          </div>

          <div className="lg:col-span-7 rounded-lg bg-slate-950/70 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Spot It on the Exam
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
              {activeData.whenToUseOnExam.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* The 4-Step Paradigm Blueprint Cards */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            {activeData.blueprintTitle}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Use these 4 steps on any {activeData.title.split(':')[0]} design question
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {activeData.steps.map((step) => (
            <div
              key={step.stepNumber}
              className="rounded-xl border border-slate-800 bg-slate-900/75 p-5 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 font-mono font-bold text-sm flex items-center justify-center shrink-0">
                    {step.stepNumber}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{step.title}</h4>
                    <p className="text-xs text-indigo-300 font-medium mt-0.5">{step.subtitle}</p>
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 leading-relaxed pl-1">
                  {step.bullets.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-indigo-400 font-bold mt-0.5">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-slate-800/80">
                <div className="rounded-lg bg-slate-950/90 border border-indigo-500/30 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 mb-1">
                    Formula
                  </div>
                  <pre className="text-xs font-mono text-amber-200 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {step.formulaTemplate}
                  </pre>
                </div>

                <div className="rounded-lg bg-slate-950/90 border border-slate-800 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1">
                    <Code2 className="w-3 h-3" />
                    Pseudocode
                  </div>
                  <pre className="text-xs font-mono text-emerald-200 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {step.pseudocodeTemplate}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Unified Pattern Matrix Across All Algorithms in this Paradigm */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
        <div className="border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Table className="w-4 h-4 text-emerald-400" />
            {activeData.patternMatrixTitle}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            One-glance comparison of every algorithm in this paradigm
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80">
                {activeData.patternMatrixHeaders.map((h, i) => (
                  <th
                    key={i}
                    className="py-2.5 px-3 font-mono font-bold text-indigo-300 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {activeData.patternMatrixRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-800/40">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-2.5 px-3 font-mono leading-relaxed ${
                        cIdx === 0 ? 'font-bold text-white whitespace-nowrap' : 'text-slate-300'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Paradigm Design Workshop */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Design Challenge
              </span>
              <span className="text-xs font-mono text-slate-400">
                Score: {correctCount} / {totalQuestions} ({answeredCount} answered)
              </span>
            </div>
            <h3 className="text-base font-bold text-white mt-1.5">{activeData.workshopTitle}</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {activeData.workshopScenario}
            </p>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={resetWorkshop}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Workshop
            </button>
          )}
        </div>

        <div className="space-y-5">
          {activeData.workshopQuestions.map((q, qIdx) => {
            const selected = selectedAnswers[`${selectedParadigm}-${qIdx}`];
            const isAnswered = selected !== undefined;
            const isCorrect = selected === q.correctIndex;

            return (
              <div
                key={qIdx}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-xs font-bold shrink-0 mt-0.5">
                    Q{qIdx + 1}
                  </span>
                  <p className="text-sm font-semibold text-white leading-snug">{q.prompt}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isThisSelected = selected === optIdx;
                    const isThisCorrectOption = optIdx === q.correctIndex;

                    let btnStyle =
                      'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900';

                    if (isAnswered) {
                      if (isThisCorrectOption) {
                        btnStyle =
                          'border-emerald-500/60 bg-emerald-950/40 text-emerald-200 font-medium';
                      } else if (isThisSelected && !isThisCorrectOption) {
                        btnStyle = 'border-rose-500/60 bg-rose-950/40 text-rose-200';
                      } else {
                        btnStyle = 'border-slate-800/60 bg-slate-900/40 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(qIdx, optIdx)}
                        className={`text-left p-3 rounded-lg border text-xs font-mono transition-all flex items-start justify-between gap-2 cursor-pointer ${btnStyle}`}
                      >
                        <span className="leading-relaxed">{opt}</span>
                        {isAnswered && isThisCorrectOption && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {isAnswered && isThisSelected && !isThisCorrectOption && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`rounded-lg p-3 text-xs border flex items-start gap-2.5 ${
                      isCorrect
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                        : 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold uppercase tracking-wider text-[11px] block mb-0.5">
                        {isCorrect ? 'Correct!' : 'Why:'}
                      </span>
                      <span className="leading-relaxed">{q.explanation}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      </>
      )}

      {/* Official Past Exam Design Questions, Step-by-Step How-To-Solve & Complete Solutions */}
      {activeSection === 'questions' && (
      <div id="design-questions-section" className="rounded-2xl border-2 border-indigo-500/30 bg-slate-900/95 p-5 sm:p-6 space-y-5 shadow-xl scroll-mt-20">
        <div className="space-y-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-indigo-500/20 border border-indigo-500/40 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-indigo-300">
                Design Questions Archive
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F5C542]/15 border border-[#F5C542]/60 px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#F5C542]">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#F5C542] text-[10px] font-black text-slate-950 shadow-[0_0_8px_rgba(245,197,66,0.75)]">
                  A
                </span>
                Assignment ({assignmentDesignCount}) · Lab Quiz Source
              </span>
              <span className="rounded-md bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 font-mono text-xs font-extrabold text-amber-300">
                M: {midtermDesignCount} Midterm
              </span>
              <span className="rounded-md bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 font-mono text-xs font-extrabold text-rose-300">
                F: {finalDesignCount} Final
              </span>
              <span className="rounded-md bg-cyan-500/20 border border-cyan-500/40 px-2.5 py-0.5 font-mono text-xs font-extrabold text-cyan-300">
                S: {slideDesignCount} Slide Exercises
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-2">
              Assignments, Past Exam &amp; Slide Design Questions
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Step-by-step solutions start hidden so you can solve first, then reveal step by step.
            </p>
          </div>

          {/* Filter Buttons — Clearly Grouped by Question Source & Module Scope */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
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
                All ({ALL_DESIGN_QUESTIONS.length})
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
                Assignments ({assignmentDesignCount})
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
                M: Midterm ({midtermDesignCount})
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
                F: Final ({finalDesignCount})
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
                Slide Exercises ({slideDesignCount})
              </button>
            </div>

            <div className="flex items-center gap-2 pl-0 sm:pl-3 sm:border-l border-slate-800">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Scope:
              </span>
              <button
                type="button"
                onClick={() => setExamFilter('paradigm')}
                className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                  examFilter === 'paradigm'
                    ? 'border-emerald-400 bg-emerald-500/30 text-emerald-100 ring-1 ring-emerald-400/50 shadow-sm'
                    : 'border-emerald-500/35 bg-emerald-950/20 text-emerald-300 hover:border-emerald-400/70'
                }`}
              >
                Current Module Only
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {filteredExamQuestions.map((eq, idx) => {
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
                  : 'border-slate-800 bg-slate-950/80 hover:border-slate-700'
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

              {/* Exam Question Prompt */}
              <div className="rounded-lg border border-amber-500/30 bg-amber-950/15 p-3.5">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                  Question
                </div>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium whitespace-pre-line">
                  {eq.questionPrompt}
                </p>
              </div>

              {/* Step-by-Step Reveal Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
                <span className="font-mono text-xs text-slate-300">
                  Solution Progress:{' '}
                  <strong className="text-indigo-300">
                    {revealedCount} / {totalSteps}
                  </strong>{' '}
                  steps revealed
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

              {revealedCount > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-6 rounded-lg border border-slate-800 bg-slate-900/80 p-4 space-y-2.5">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-300">
                    How to Solve
                  </div>
                  <ul className="space-y-2 text-xs text-slate-200 leading-relaxed">
                    {eq.howToSolveSteps.slice(0, revealedCount).map((stepStr, sIdx) => {
                      const colonIdx = stepStr.indexOf(': ');
                      const hasLeadIn = colonIdx > 0 && colonIdx <= 42;
                      return (
                        <li key={sIdx} className="flex items-start gap-2">
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-500/25 border border-indigo-400/50 font-mono text-[10px] font-bold text-indigo-200">
                            {sIdx + 1}
                          </span>
                          <span>
                            {hasLeadIn ? (
                              <>
                                <strong className="text-white font-semibold">{stepStr.slice(0, colonIdx + 1)}</strong>{' '}
                                {stepStr.slice(colonIdx + 2)}
                              </>
                            ) : (
                              stepStr
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  {allRevealed && (
                    <div className="pt-2 border-t border-slate-800 text-xs text-emerald-200 leading-relaxed">
                      <strong className="text-emerald-400 font-mono uppercase mr-1">Key Point:</strong>
                      {eq.officialSolution}
                    </div>
                  )}
                </div>

                {allRevealed ? (
                  <div className="lg:col-span-6 rounded-lg border border-emerald-500/30 bg-slate-950 p-4 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
                        <Code2 className="h-4 w-4" />
                        Solution
                      </div>
                      <pre className="font-mono text-xs text-emerald-200 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                        {eq.codeOrFormula}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="lg:col-span-6 rounded-lg border border-dashed border-slate-800 bg-slate-950/50 p-4 flex items-center justify-center text-center">
                    <span className="font-mono text-xs text-slate-400">
                      Click <strong>Next Step ▶</strong> ({totalSteps - revealedCount} remaining) or{' '}
                      <strong>Show Full Solution</strong> to reveal the complete pseudocode / answer.
                    </span>
                  </div>
                )}
              </div>
              )}
            </div>
            );
          })}
        </div>
      </div>
      )}
    </div>
  );
};
