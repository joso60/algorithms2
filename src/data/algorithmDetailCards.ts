import type { AlgorithmId } from '../types/algorithm';

export interface PiecewiseCase {
  expr: string;
  cond: string;
}

export interface AlgorithmDetailCard {
  formulaLabel: string;
  /** Optional piecewise formula rendered with a large curly brace inside the dashed exam box */
  piecewise?: {
    lhs: string;
    cases: PiecewiseCase[];
  };
  /** Optional standard formula lines rendered inside the dashed exam box */
  formulaLines?: string[];
  /** Concise, memorable core idea ("essence") so the student instantly recalls how to solve it */
  coreIdea: string;
  /** Concrete real-world use case showing why this algorithm matters */
  realWorldExample: string;
}

export const ALGORITHM_DETAIL_CARDS: Record<AlgorithmId, AlgorithmDetailCard> = {
  'comparison-counting-sort': {
    formulaLabel: 'Comparison Counting Rule',
    piecewise: {
      lhs: 'if A[i] < A[j]',
      cases: [
        { expr: 'Count[j] ← Count[j] + 1', cond: 'A[j] is larger' },
        { expr: 'Count[i] ← Count[i] + 1', cond: 'otherwise (A[i] ≥ A[j])' },
      ],
    },
    coreIdea:
      'Compare every pair (i < j) once to count how many elements are smaller than each element, then place A[i] directly at S[Count[i]].',
    realWorldExample:
      'Computing exact student rank positions in a leaderboard where each student’s rank equals the number of scores strictly below theirs.',
  },
  'distribution-counting-sort-v1': {
    formulaLabel: 'CLRS Counting Sort Placement',
    formulaLines: [
      'C[A[j]] ← C[A[j]] + 1              (1. Frequency count)',
      'C[i]    ← C[i] + C[i − 1]          (2. Cumulative prefix sum)',
      'B[C[A[j]]] ← A[j];  C[A[j]]--      (3. Place right-to-left)',
    ],
    coreIdea:
      'Count occurrences of integers in 0..k, take prefix sums to get ending indices, and scan right-to-left to place elements stably in Θ(n + k).',
    realWorldExample:
      'Sorting exam scores (0–100) or pixel brightness values (0–255) in image histograms without doing any element-to-element comparisons.',
  },
  'distribution-counting-sort': {
    formulaLabel: 'Levitin Distribution Counting (l..u)',
    formulaLines: [
      'D[A[i] − l] ← D[A[i] − l] + 1      (1. Frequency in [l..u])',
      'D[j]        ← D[j − 1] + D[j]      (2. Distribution sum)',
      'S[D[j] − 1] ← A[i];  D[j] ← D[j]−1 (3. Right-to-left fill)',
    ],
    coreIdea:
      'Shift keys by lower bound l into D[0..u−l], accumulate frequencies into ending positions, then fill S from right to left (decrementing D before each write).',
    realWorldExample:
      'Sorting fixed-range codes such as ASCII letters (a–z), birth years (1990–2010), or postal zip prefixes in linear time.',
  },
  'brute-force-sm': {
    formulaLabel: 'Brute Force Alignment Check',
    formulaLines: [
      'for i ← 0 to n − m do',
      '    match P[0..m−1] with T[i..i+m−1] left-to-right',
      '    on mismatch → shift P right by +1',
    ],
    coreIdea:
      'Slide pattern P across text T one position at a time, comparing left-to-right with zero preprocessing memory (worst case Θ(nm)).',
    realWorldExample:
      'Quick one-off substring lookup on very short strings (like checking a 3-letter file extension) where building a shift table is unnecessary.',
  },
  horspool: {
    formulaLabel: 'Horspool Shift Table t(c)',
    piecewise: {
      lhs: 't(c) =',
      cases: [
        { expr: 'm − 1 − i', cond: 'if c appears in P[0..m−2] (rightmost index i)' },
        { expr: 'm', cond: 'if c does not occur in P[0..m−2]' },
      ],
    },
    coreIdea:
      'Precompute shifts t(c) ignoring the last pattern character P[m−1], match right-to-left, and on any mismatch shift by t(T[i]) of the rightmost aligned text character.',
    realWorldExample:
      'Fast Ctrl+F text search in code editors, word processors, and log scanners where average performance is sublinear O(n).',
  },
  'boyer-moore': {
    formulaLabel: 'Boyer-Moore Shift Rule',
    piecewise: {
      lhs: 'd =',
      cases: [
        { expr: 'd₁ = max(t₁(c) − k, 1)', cond: 'if k = 0 (first char mismatches)' },
        { expr: 'max(d₁, d₂(k))', cond: 'if k > 0 (k suffix chars matched)' },
      ],
    },
    coreIdea:
      'Combine Bad-Symbol shift d₁ = max(t₁(c) − k, 1) with Good-Suffix shift d₂(k) on right-to-left comparisons, always jumping by the larger safe shift.',
    realWorldExample:
      'High-speed DNA gene pattern matching in bioinformatics and Unix grep searching gigabytes of text files.',
  },
  hashing: {
    formulaLabel: 'Hash & Collision Resolution Rules',
    formulaLines: [
      'h(K) = K mod m                     (Hash address)',
      'Linear Probing:    (h(K) + i) mod m',
      'Quadratic Probing: (h(K) + i²) mod m',
    ],
    coreIdea:
      'Map keys directly into array slots via h(K) = K mod m for O(1) average lookup; resolve collisions either via linked lists (Chaining) or probing open slots.',
    realWorldExample:
      'Compiler symbol tables, database indexes, Python dictionaries / Java HashMaps, and password-lookup caches.',
  },
  'b-trees': {
    formulaLabel: 'B-Tree Order m Structural Bounds',
    formulaLines: [
      'Max children = m        |   Min children (non-root) = ⌈m/2⌉',
      'Max keys     = m − 1    |   Min keys (non-root)     = ⌈m/2⌉ − 1',
      'Overflow (m keys) → split around median key & promote up',
    ],
    coreIdea:
      'Keep every leaf at the same depth with wide multi-key nodes; insert into leaves and split upward whenever a node reaches m keys.',
    realWorldExample:
      'Disk-based database engines (PostgreSQL, MySQL InnoDB) and file systems (NTFS, ext4) that minimize slow disk I/O reads.',
  },
  'assembly-line': {
    formulaLabel: 'Assembly Line DP Recurrence',
    piecewise: {
      lhs: 'f₁[j] =',
      cases: [
        { expr: 'e₁ + a₁,₁', cond: 'if j = 1' },
        { expr: 'min(f₁[j−1] + a₁,ⱼ,  f₂[j−1] + t₂,ⱼ₋₁ + a₁,ⱼ)', cond: 'if j ≥ 2' },
      ],
    },
    coreIdea:
      'At each station j, choose the cheaper way to arrive: stay on the same line or transfer from the other line (paying transfer time t).',
    realWorldExample:
      'Automobile manufacturing lines choosing between parallel robotic assembly tracks when one line hits a bottleneck.',
  },
  'matrix-chain': {
    formulaLabel: 'Matrix Chain Multiplication Recurrence',
    piecewise: {
      lhs: 'm[i, j] =',
      cases: [
        { expr: '0', cond: 'if i = j' },
        { expr: 'min_{i ≤ k < j} { m[i, k] + m[k+1, j] + pᵢ₋₁ · pₖ · pⱼ }', cond: 'if i < j' },
      ],
    },
    coreIdea:
      'Fill table m[i, j] and split table s[i, j] diagonally by chain length l = 2..n to find the parenthesization with fewest scalar multiplications.',
    realWorldExample:
      '3D graphics pipelines and deep-learning compilers optimizing the order of chained matrix multiplications on GPUs.',
  },
  lcs: {
    formulaLabel: 'LCS DP Recurrence',
    piecewise: {
      lhs: 'c[i, j] =',
      cases: [
        { expr: '0', cond: 'if i = 0 or j = 0' },
        { expr: 'c[i−1, j−1] + 1', cond: 'if xᵢ = yⱼ  (↖)' },
        { expr: 'max(c[i−1, j], c[i, j−1])', cond: 'if xᵢ ≠ yⱼ  (↑ or ←)' },
      ],
    },
    coreIdea:
      'Match characters diagonally (+1 with ↖) or take the larger top/left neighbor, then backtrack arrows from c[m, n] to reconstruct the longest common subsequence.',
    realWorldExample:
      'Git diff comparing two versions of source code and bioinformatics tools comparing DNA/protein strands for similarity.',
  },
  'coin-row': {
    formulaLabel: 'Coin-Row DP Recurrence',
    piecewise: {
      lhs: 'F(n) =',
      cases: [
        { expr: '0  (n=0),   c₁  (n=1)', cond: 'base cases' },
        { expr: 'max( cₙ + F(n − 2),  F(n − 1) )', cond: 'if n ≥ 2' },
      ],
    },
    coreIdea:
      'For each coin n, either take it (add cₙ to F(n−2), skipping adjacent coin n−1) or skip it (keep F(n−1)); backtrack to recover chosen coins.',
    realWorldExample:
      'Scheduling non-overlapping high-value ads or selecting non-adjacent cells/houses to maximize total profit without conflict.',
  },
  'change-making': {
    formulaLabel: 'DP Change-Making Recurrence',
    piecewise: {
      lhs: 'F(n) =',
      cases: [
        { expr: '0', cond: 'if n = 0' },
        { expr: 'min_{j : n ≥ dⱼ} { F(n − dⱼ) } + 1', cond: 'if n > 0' },
      ],
    },
    coreIdea:
      'Build F(0..n) bottom-up: for each amount i, try subtracting every coin dⱼ ≤ i, pick the smallest F(i − dⱼ), and add 1 coin.',
    realWorldExample:
      'Vending machines, ATM cash dispensers, and transit ticket kiosks dispensing exact change using the fewest bills or coins.',
  },
  'coin-collecting': {
    formulaLabel: 'Robot Coin-Collecting Recurrence',
    piecewise: {
      lhs: 'F(i, j) =',
      cases: [
        { expr: 'max( F(i−1, j),  F(i, j−1) ) + cᵢⱼ', cond: 'for 1 ≤ i ≤ n, 1 ≤ j ≤ m' },
        { expr: 'F(0, j) = 0,   F(i, 0) = 0', cond: 'border base cases' },
      ],
    },
    coreIdea:
      'Since the robot moves only Right or Down, each cell takes the maximum of Top or Left plus any coin cᵢⱼ in the current cell.',
    realWorldExample:
      'Warehouse delivery robots planning a one-way grid route that maximizes package pickups before reaching the exit.',
  },
  'knapsack-01': {
    formulaLabel: '0/1 Knapsack DP Recurrence',
    piecewise: {
      lhs: 'F[i, j] =',
      cases: [
        { expr: 'F[i − 1, j]', cond: 'if wᵢ > j' },
        { expr: 'max( F[i − 1, j],  vᵢ + F[i − 1, j − wᵢ] )', cond: 'if wᵢ ≤ j' },
      ],
    },
    coreIdea:
      'Fill table F[0..n, 0..W] row-by-row: if item i is too heavy copy from above; otherwise take max of excluding it vs. including vᵢ + F[i−1, j−wᵢ].',
    realWorldExample:
      'Cargo loading on delivery trucks or cloud budget allocation selecting the highest-value projects within a strict weight or cost limit.',
  },
  obst: {
    formulaLabel: 'Optimal BST Recurrence',
    piecewise: {
      lhs: 'C[i, j] =',
      cases: [
        { expr: '0 (j = i−1),   pᵢ (j = i)', cond: 'base cases' },
        { expr: 'min_{i ≤ k ≤ j} { C[i, k−1] + C[k+1, j] } + ∑_{s=i}^{j} pₛ', cond: 'if i < j' },
      ],
    },
    coreIdea:
      'Fill C and Root table R diagonally; record the minimizing root k in R[i, j], then recursively split [1..n] using R to draw the optimal BST.',
    realWorldExample:
      'Static spell-check dictionaries and compiler keyword lookup tables where frequently searched words sit closest to the root.',
  },
  warshall: {
    formulaLabel: 'Warshall Transitive Closure Rule',
    formulaLines: [
      'R^(k)[i, j] = R^(k−1)[i, j]  ∨  ( R^(k−1)[i, k]  ∧  R^(k−1)[k, j] )',
      'Shortcut: Copy all 1s; for each 1 in Col k (row i) & 1 in Row k (col j) → set (i, j) = 1',
    ],
    coreIdea:
      'Build boolean matrices R^(0)..R^(n): at step k, vertex i can reach j if it already could, OR if i reaches k and k reaches j.',
    realWorldExample:
      'Checking package dependency reachability in software build tools or finding all connected accounts in social/telecom networks.',
  },
  floyd: {
    formulaLabel: 'Floyd All-Pairs Shortest Path Rule',
    formulaLines: [
      'D^(k)[i, j] = min( D^(k−1)[i, j],   D^(k−1)[i, k] + D^(k−1)[k, j] )',
      'Start with D^(0) = Weight Matrix W; update via pivot row k & col k for k = 1..n',
    ],
    coreIdea:
      'For each intermediate pivot vertex k = 1..n, keep Row k and Column k fixed and replace D[i, j] whenever routing through k is shorter.',
    realWorldExample:
      'Precomputing all-pairs flight or road distances between every pair of cities in a regional navigation or logistics matrix.',
  },
  'greedy-change-making': {
    formulaLabel: 'Greedy Coin Selection Rule',
    formulaLines: [
      'Sort coins descending: d₁ > d₂ > ... > dₖ',
      'While Change ≠ N: if Change + dᵢ ≤ N → pick dᵢ; else i ← i + 1',
    ],
    coreIdea:
      'Always grab the largest coin denomination that still fits in the remaining amount; fast O(k) but can be suboptimal for non-canonical coin sets.',
    realWorldExample:
      'Cashiers making change with standard currency bills (500, 100, 50, 10, 5, 1 SAR) where greedy always yields the minimum count.',
  },
  'activity-selection': {
    formulaLabel: 'Recursive-Activity-Selector Rule',
    formulaLines: [
      'Sort activities by earliest finish time: f₁ ≤ f₂ ≤ ... ≤ fₙ',
      'm ← i + 1;  while m < j and sₘ < fᵢ do m ← m + 1',
      'if m < j then return {aₘ} ∪ Recursive-Activity-Selector(s, f, m, j)',
    ],
    coreIdea:
      'Always select the next compatible activity (sₘ ≥ fᵢ) that finishes earliest, leaving maximum remaining time for future activities.',
    realWorldExample:
      'Booking the maximum number of non-overlapping meetings or classes in a single university lecture hall.',
  },
  prim: {
    formulaLabel: 'Prim’s MST Greedy Rule',
    formulaLines: [
      'Start with V_T = {v₀}, E_T = ∅',
      'Repeat |V| − 1 times: pick min-weight edge e* = (v*, u*) with v* ∈ V_T, u* ∉ V_T',
      'Update fringe priority keys: if w(u*, z) < key[z] → update z(u*, w)',
    ],
    coreIdea:
      'Grow a single connected tree from start vertex v₀ by always attaching the closest outside vertex u* via its lightest edge to V_T.',
    realWorldExample:
      'Laying fiber-optic cables or electrical lines to connect all university campus buildings with minimum total cable cost.',
  },
  kruskal: {
    formulaLabel: 'Kruskal’s MST Greedy Rule',
    formulaLines: [
      'Sort all edges in non-decreasing weight order: w(e₁) ≤ w(e₂) ≤ ... ≤ w(e_{|E|})',
      'Add next lightest edge e to E_T iff it does NOT form a cycle',
      'Stop as soon as |E_T| = |V| − 1 edges are selected',
    ],
    coreIdea:
      'Sort every edge globally from cheapest to most expensive and greedily add each edge that connects two separate components (no cycle) until |V|−1 edges.',
    realWorldExample:
      'Designing low-cost road, pipeline, or telecom backbones connecting multiple remote towns into one network without redundant loops.',
  },
  dijkstra: {
    formulaLabel: 'Dijkstra Edge Relaxation Rule',
    formulaLines: [
      'Init: d[s] = 0,  d[v] = ∞ for v ≠ s',
      'Pick unvisited u* with minimum d[u*]; relax each neighbor u:',
      'if d[u*] + w(u*, u) < d[u]  then  d[u] ← d[u*] + w(u*, u),  p[u] ← u*',
    ],
    coreIdea:
      'Always finalize the unvisited vertex u* with the smallest cumulative distance from source s, then update (relax) all its outgoing neighbors.',
    realWorldExample:
      'Google Maps / Waze GPS navigation and OSPF internet routers computing the fastest route from your location to every destination.',
  },
  huffman: {
    formulaLabel: 'Huffman Tree Construction Rule',
    formulaLines: [
      '1. Put each symbol as a leaf weighted by its probability/frequency',
      '2. Repeatedly merge the TWO lowest-weight trees into a new parent (sum of weights)',
      '3. Label left branches 0, right branches 1 → prefix-free binary codes',
    ],
    coreIdea:
      'Always combine the two least-frequent nodes first so rare symbols get longer bit codes and frequent symbols sit near the root with short codes.',
    realWorldExample:
      'Lossless file compression in ZIP/GZIP archives, PNG images, and MP3/JPEG entropy encoding.',
  },
  'geometric-lp': {
    formulaLabel: '2D Geometric Linear Programming (4-Step Method)',
    formulaLines: [
      '1. Set each constraint to = ; find intercepts (x = 0 → y,  y = 0 → x) & draw lines',
      '2. Test (0, 0) to shade each half-plane → Overlap = Feasible Region',
      '3. Solve pairwise line intersections to list all Extreme (Corner) Points',
      '4. Evaluate z = c₁x + c₂y at every corner → Best corner = Optimal (or Unbounded / Infeasible)',
    ],
    coreIdea:
      'By the Fundamental Theorem of LP, if a nonempty bounded feasible polygon exists, the maximum or minimum of z MUST occur at one of its corner (extreme) points.',
    realWorldExample:
      'Deciding how many units of 2 products to manufacture to maximize profit given limited machine hours and raw materials.',
  },
  simplex: {
    formulaLabel: 'Simplex Pivot & Ratio Rules',
    formulaLines: [
      'Entering Col j*: Most negative entry in bottom Objective Row (stop if all ≥ 0)',
      'Departing Row i*: Smallest positive ratio θᵢ = RHSᵢ / a_{i, j*}  (only a_{i, j*} > 0)',
      'Pivot: NewPivotRow = Row / p;   NewRow = OldRow − (col_entry × NewPivotRow)',
    ],
    coreIdea:
      'Convert LP to Standard Form (max, =, bᵢ ≥ 0, vars ≥ 0) and pivot between adjacent extreme points until the objective row has no negatives.',
    realWorldExample:
      'Factory production planning, airline crew scheduling, and investment portfolio optimization maximizing profit under resource limits.',
  },
  'max-flow': {
    formulaLabel: 'Informal Augmenting-Path Max-Flow Rule',
    formulaLines: [
      'Start with 0/cap on all edges',
      'Repeat: pick ANY s → t path with positive residual capacity (forward cap−flow > 0 or backward flow > 0)',
      'Push bottleneck Δ = min residual along path; stop when no s → t path remains',
    ],
    coreIdea:
      'Repeatedly push as much flow Δ (the tightest bottleneck) as possible along any available path from Source s to Sink t until no path remains.',
    realWorldExample:
      'Maximizing internet data bandwidth through network routers, oil throughput in pipelines, or traffic flow through highway networks.',
  },
  'bipartite-matching': {
    formulaLabel: 'Informal Augmenting-Path Matching Rule',
    formulaLines: [
      'Start with initial matching M (or M = ∅)',
      'Find an alternating path P between a free vertex in V₁ and a free vertex in V₂',
      'Flip edges along P (M ← M ⊕ P) to increase |M| by +1; stop when no path exists',
    ],
    coreIdea:
      'Start from any valid pairing M and keep finding alternating paths (unmatched–matched–unmatched) between two free vertices, flipping them to gain +1 pair.',
    realWorldExample:
      'Assigning teaching assistants to lab sections, matching job applicants to open roles, or pairing Uber drivers with riders.',
  },
  'stable-marriage': {
    formulaLabel: 'Gale-Shapley Proposal Rule',
    formulaLines: [
      'While a free man m exists:',
      '    m proposes to his highest-ranked untried woman w',
      '    w accepts if free OR if w prefers m over her current partner (old partner becomes free)',
    ],
    coreIdea:
      'Free men propose down their preference lists; each woman trades up whenever a better proposal arrives, guaranteeing a stable matching in ≤ n² steps.',
    realWorldExample:
      'The National Resident Matching Program (NRMP) matching medical school graduates to hospitals and assigning students to university dorms.',
  },
  backtracking: {
    formulaLabel: 'Subset-Sum Pruning Conditions (DFS)',
    piecewise: {
      lhs: 'Prune Node (×) if:',
      cases: [
        { expr: 's′ + sᵢ₊₁ > d', cond: 'even smallest remaining item overflows d' },
        { expr: 's′ + ∑_{j=i+1}^{n} sⱼ < d', cond: 'even taking ALL remaining items < d' },
      ],
    },
    coreIdea:
      'Explore the state-space tree Depth-First (DFS); immediately cut (×) any dead-end or non-promising branch and backtrack to try the next choice.',
    realWorldExample:
      'Sudoku and crossword puzzle solvers, automated exam timetabling with room conflicts, and circuit-board routing.',
  },
  'branch-and-bound': {
    formulaLabel: 'Branch & Bound Pruning Formulas (Best-First)',
    formulaLines: [
      '0-1 Knapsack (Max, sorted by vᵢ/wᵢ):   ub = v + (W − w) · (vᵢ₊₁ / wᵢ₊₁)',
      'Assignment (Min):   lb = (assigned cost) + ∑ (min available cost in unassigned rows)',
      'Always expand Best Live Node (largest ub / smallest lb); prune inferior bounds',
    ],
    coreIdea:
      'Compute a numeric upper/lower bound at every node, always expand the single best live node (Best-First), and prune any branch that cannot beat the best solution.',
    realWorldExample:
      'Delivery route optimization (UPS/FedEx logistics), factory job-to-machine assignment, and integer programming solvers.',
  },
  'p-np-complete': {
    formulaLabel: 'Complexity Classes & Reductions',
    formulaLines: [
      'P  ⊆  NP   |   NP-Complete = { X ∈ NP : ∀ Y ∈ NP,  Y ≤_p X }',
      '2-SAT ∈ P: clause (a ∨ b) → directed edges ¬a → b and ¬b → a (unsat iff x ~> ¬x ~> x)',
      '3-SAT ≤_p CLIQUE: k clauses → link compatible literals across different clauses → find k-clique',
    ],
    coreIdea:
      'P = fast to solve (polynomial); NP = fast to verify; NP-Complete = hardest problems in NP proven via polynomial-time reductions (like 3-SAT ≤_p CLIQUE).',
    realWorldExample:
      'Modern cryptography (relying on hard problems that are easy to verify) and recognizing when an engineering problem needs heuristics instead of exact search.',
  },
};
