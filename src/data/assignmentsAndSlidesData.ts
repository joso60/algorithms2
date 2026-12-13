import type { ModuleCategory } from '../types/algorithm';

export interface ArchiveDesignQuestion {
  id: string;
  examType: 'M' | 'F' | 'A' | 'S';
  assignmentNumber?: 1 | 2 | 3;
  slideExerciseLabel?: string;
  examPaper: string;
  marks: string;
  paradigm: ModuleCategory;
  title: string;
  questionPrompt: string;
  howToSolveSteps: string[];
  officialSolution: string;
  codeOrFormula: string;
}

export interface ArchiveComplexityQuestion {
  id: string;
  examType: 'M' | 'F' | 'A' | 'S';
  assignmentNumber?: 1 | 2 | 3;
  slideExerciseLabel?: string;
  examPaper: string;
  marks: string;
  title: string;
  questionPrompt: string;
  codeOrFormulaBlock: string;
  howToSolveSteps: string[];
  finalAnswer: string;
}

export const EXTRA_DESIGN_QUESTIONS: ArchiveDesignQuestion[] = [
  {
    id: 'a1-q4-range-sum-prefix',
    examType: 'A',
    assignmentNumber: 1,
    examPaper: 'Assignment 1 — Question 4 (Lab Quiz Source)',
    marks: 'Assignment 1',
    paradigm: 'input-enhancement',
    title: 'O(1) Range Sum Queries via Prefix-Sum Input Enhancement',
    questionPrompt:
      'Design an efficient algorithm using input enhancement to answer multiple range sum queries on a static array A of n integers. Each query is of the form:\nSum(l, r) = sum_{k=l}^{r} A[k], for 0 <= l <= r < n\n\na. Design the preprocessing step and describe the auxiliary data structure used.\nb. Write the algorithm to answer each query in O(1) time.\nc. Analyze the time and space complexity of both preprocessing and query answering.\nd. Suppose A = [7, 6, 10, 8, 15, 20, 5, 30, 25, 40]. Using your auxiliary array, compute: (1) Sum(0, 4) and (2) Sum(3, 8).',
    howToSolveSteps: [
      'Preprocessing Structure: Allocate a 1D prefix-sum array P[0..n - 1] storing running totals P[i] = A[0] + A[1] + ... + A[i].',
      'O(1) Query Rule: Any subarray sum from l to r equals P[r] if l = 0, or P[r] - P[l - 1] if l > 0 (subtracting elements before l).',
      'Complexity Analysis: Preprocessing takes Theta(n) time and Theta(n) extra space for P[0..n - 1]; each Sum(l, r) query runs in O(1) time.',
      'Numerical Verification on A = [7, 6, 10, 8, 15, 20, 5, 30, 25, 40]: P = [7, 13, 23, 31, 46, 66, 71, 101, 126, 166].',
      'Query Answers: (1) Sum(0, 4) = P[4] = 46  |  (2) Sum(3, 8) = P[8] - P[2] = 126 - 23 = 103.',
    ],
    officialSolution:
      'Build prefix-sum table P[0..n-1] in Theta(n) time and Theta(n) space, then answer every range sum Sum(l, r) in O(1) time as P[r] - P[l-1] (or P[r] when l = 0). Sum(0, 4) = 46 and Sum(3, 8) = 103.',
    codeOrFormula: `ALGORITHM PreprocessPrefixSums(A[0..n - 1])
    P[0] <- A[0]
    for i <- 1 to n - 1 do
        P[i] <- P[i - 1] + A[i]
    return P

ALGORITHM QuerySum(P[0..n - 1], l, r)
    if l = 0 then return P[r]
    else return P[r] - P[l - 1]

Trace on A = [7, 6, 10, 8, 15, 20, 5, 30, 25, 40]:
  P = [7, 13, 23, 31, 46, 66, 71, 101, 126, 166]
  Sum(0, 4) = P[4] = 46
  Sum(3, 8) = P[8] - P[2] = 126 - 23 = 103`,
  },
  {
    id: 'a2-q3-dp-non-adjacent',
    examType: 'A',
    assignmentNumber: 2,
    examPaper: 'Assignment 2 — Question 3 (Lab Quiz Source)',
    marks: 'Assignment 2',
    paradigm: 'dynamic-programming',
    title: 'DP Algorithm for Maximum Sum of Non-Adjacent Elements',
    questionPrompt:
      'Question 3:\nSuppose you are given an array A[1..n] of n positive integers. You want to find a subsequence of A such that:\n1. No two chosen elements are adjacent in A.\n2. The sum of the chosen elements is maximized.\nExample: If A = [3, 2, 7, 10], the optimal subsequence is [3, 10] with a maximum sum of 13.\na) Define the subproblems.\nb) Write the recurrence relation.\nc) Explain the base cases.\nd) Write the pseudocode for a bottom-up dynamic programming algorithm.\ne) Analyze the time and space complexity of your algorithm.\nf) Test your algorithm on A = [3, 2, 7, 10, 12, 1] and find the maximum sum.',
    howToSolveSteps: [
      'a) Subproblems: Let F[i] be the maximum sum of a non-adjacent subsequence from prefix A[1..i] (0 <= i <= n).',
      'b) Recurrence Relation: Either exclude A[i] (keeping F[i - 1]) or include A[i] (adding A[i] + F[i - 2]): F[i] = max(F[i - 1], A[i] + F[i - 2]) for i >= 2.',
      'c) Base Cases: F[0] = 0 (empty prefix gives sum 0) and F[1] = A[1] (single positive integer is always picked).',
      'e) Complexity: Single bottom-up pass 2..n gives Theta(n) time and Theta(n) space for array F[0..n] (reducible to O(1) space).',
      'f) Verification on A = [3, 2, 7, 10, 12, 1]: F[0]=0, F[1]=3, F[2]=max(3, 2+0)=3, F[3]=max(3, 7+3)=10, F[4]=max(10, 10+3)=13, F[5]=max(13, 12+10)=22, F[6]=max(22, 1+13)=22. Optimal subset {3, 7, 12} -> sum = 22.',
    ],
    officialSolution:
      'This generalizes Coin-Row DP: F[0]=0, F[1]=A[1], F[i]=max(F[i-1], A[i]+F[i-2]). For A = [3, 2, 7, 10, 12, 1], F[6] = 22 (chosen elements 3, 7, 12).',
    codeOrFormula: `ALGORITHM MaxNonAdjacentSum(A[1..n])
    if n = 0 then return 0
    F[0] <- 0
    F[1] <- A[1]
    for i <- 2 to n do
        F[i] <- max(F[i - 1], A[i] + F[i - 2])
    return F[n]

Dry Run on A = [3, 2, 7, 10, 12, 1]:
  F[0] = 0, F[1] = 3, F[2] = 3, F[3] = 10,
  F[4] = 13, F[5] = 22, F[6] = 22 -> Max Sum = 22`,
  },
  {
    id: 'a3-q2-iterative-improvement',
    examType: 'A',
    assignmentNumber: 3,
    examPaper: 'Assignment 3 — Question 2 (Lab Quiz Source)',
    marks: 'Assignment 3',
    paradigm: 'iterative-improvement',
    title: 'Characteristics of Iterative Improvement: Simplex vs. Max Bipartite Matching',
    questionPrompt:
      'Characteristics of Iterative Improvement Algorithms\nCompare the Simplex Method and the Maximum Bipartite Matching Algorithm by explaining how each demonstrates the main characteristics of Iterative Improvement techniques. Specifically address:\na. How a feasible initial solution is chosen.\nb. What defines a neighborhood / local change.\nc. How improvement is measured.\nd. When the algorithm terminates.\ne. Why iterative improvement is guaranteed to reach the global optimum in these problems.',
    howToSolveSteps: [
      'a) Initial Feasible Solution: Simplex starts at an initial Basic Feasible Solution (an extreme point, typically the origin when all b_i >= 0 in <= constraints). Max Bipartite Matching starts with an empty matching M = {} (or any valid 1-to-1 matching).',
      'b) Neighborhood / Local Change: Simplex pivots from one basic feasible vertex to an adjacent extreme point along an edge of the feasible polytope. Max Bipartite Matching flips matched/unmatched edges along an augmenting path P (symmetric difference M (+) P).',
      'c) Improvement Measure: Simplex strictly increases the linear objective value z by choosing an entering variable with negative objective-row coefficient. Max Bipartite Matching increases matching cardinality |M| by exactly +1 per augmentation.',
      'd) Termination Criterion: Simplex stops when all objective-row coefficients are >= 0 (no improving edge). Bipartite Matching stops when no augmenting path exists between free vertices of V1 and V2.',
      'e) Global Optimality Guarantee: Simplex optimizes a linear objective over a convex feasible region (no non-global local optima exist). By Berge Theorem, a matching M is globally maximum iff no M-augmenting path exists.',
    ],
    officialSolution:
      'Simplex moves between adjacent extreme points of a convex polytope maximizing a linear objective; Max Bipartite Matching augments along alternating paths increasing |M| by 1 until Berge Theorem guarantees global optimality.',
    codeOrFormula: `Comparison Summary:
1. Initial State:  Simplex -> Basic Feasible Point  | Matching -> Valid matching M (e.g. {})
2. Local Move:     Simplex -> Pivot along edge      | Matching -> Flip augmenting path M (+) P
3. Improvement:    Simplex -> Objective z increases | Matching -> Cardinality |M| -> |M| + 1
4. Stopping:       Simplex -> Obj row all >= 0      | Matching -> No augmenting path left
5. Global Proof:   Simplex -> Convex polytope LP    | Matching -> Berge Theorem`,
  },
  {
    id: 'a3-q3-bipartite-modeling',
    examType: 'A',
    assignmentNumber: 3,
    examPaper: 'Assignment 3 — Question 3 (Lab Quiz Source)',
    marks: 'Assignment 3',
    paradigm: 'iterative-improvement',
    title: 'Bipartite Graph Modeling & TA-to-Lab Maximum Matching (|M| = 4)',
    questionPrompt:
      'Maximum Matching in Bipartite Graphs\nA university department needs to assign 5 teaching assistants (TA1..TA5) to 4 lab sessions (L1..L4), based on the following qualifications:\n- TA1 can teach L1, L2\n- TA2 can teach L1, L3\n- TA3 can teach L2, L4\n- TA4 can teach L3\n- TA5 can teach L3, L4\n\n1. Model this problem as a bipartite graph.\n2. Using augmenting paths, find the maximum matching (assigning each lab to a unique TA).\n3. Is this matching complete (assigning all labs)? If yes, present the final assignment.',
    howToSolveSteps: [
      '1. Bipartite Graph Model G = (V1, V2, E): Let V1 = {TA1, TA2, TA3, TA4, TA5} and V2 = {L1, L2, L3, L4}. Add an undirected edge (TAi, Lj) whenever TAi is qualified to teach lab Lj (9 edges total).',
      '2. Augmenting Paths (Informal Method): Start with M = {}.',
      '   - Path 1: TA1 -> L1  ==>  M = {(TA1, L1)} (|M|=1).',
      '   - Path 2: TA2 -> L1 -> TA1 -> L2  ==>  M = {(TA2, L1), (TA1, L2)} (|M|=2).',
      '   - Path 3: TA3 -> L4  ==>  M = {(TA2, L1), (TA1, L2), (TA3, L4)} (|M|=3).',
      '   - Path 4: TA4 -> L3  ==>  M = {(TA2, L1), (TA1, L2), (TA4, L3), (TA3, L4)} (|M|=4).',
      '3. Complete Lab Assignment? YES — all 4 labs {L1, L2, L3, L4} are assigned to distinct qualified TAs (TA5 remains unassigned since 5 > 4). (Note: Multiple valid matchings of size 4 exist.)',
    ],
    officialSolution:
      'Maximum matching size |M| = 4 assigns all 4 labs: L1->TA2, L2->TA1, L3->TA4, L4->TA3 (or equivalent size-4 matching).',
    codeOrFormula: `Partitions & Edges:
  V1 = {TA1, TA2, TA3, TA4, TA5},  V2 = {L1, L2, L3, L4}
  E  = {(TA1,L1), (TA1,L2), (TA2,L1), (TA2,L3),
        (TA3,L2), (TA3,L4), (TA4,L3), (TA5,L3), (TA5,L4)}
Final Complete Lab Assignment (|M| = 4):
  TA1 -> L2,  TA2 -> L1,  TA3 -> L4,  TA4 -> L3  (TA5 spare)`,
  },
  {
    id: 'f-winter2023makeup-q4ab-geometric-lp',
    examType: 'F',
    examPaper: 'Winter 2023 MakeUp Final Exam Q4(a, b)',
    marks: '10 Marks',
    paradigm: 'iterative-improvement',
    title: 'Solving 2D Linear Programming Problems Geometrically',
    questionPrompt:
      'Solve the following linear programming problems geometrically:\n(a) [5 pts] Maximize 3x + y subject to -x + y <= 1, 2x + y <= 4, x >= 0, y >= 0.\n(b) [5 pts] Maximize x + 2y subject to 4x >= y, y <= 3 + x, x >= 0, y >= 0.',
    howToSolveSteps: [
      'Part (a) Feasible Region: Plot boundary lines -x + y = 1 and 2x + y = 4 in the first quadrant x >= 0, y >= 0.',
      'Part (a) Extreme Points: Intersection (-x + y = 1, 2x + y = 4) gives 3x = 3 -> x = 1, y = 2. All corners are (0,0), (2,0), (1,2), (0,1).',
      'Part (a) Evaluate 3x + y: (0,0)->0, (0,1)->1, (1,2)->5, (2,0)->6. Maximum is 6 at (2, 0).',
      'Part (b) Feasible Region: Inequalities y <= 4x and y <= x + 3 with x, y >= 0 form an UNBOUNDED region extending indefinitely along the x-axis (e.g., points (n, 0) are feasible for all n >= 0).',
      'Part (b) Objective Growth: Along (n, 0), z = x + 2y = n -> +infinity as n -> infinity, so the problem is UNBOUNDED (no finite optimal solution).',
    ],
    officialSolution:
      '(a) Optimal solution is x = 2, y = 0 with maximum value 6.  (b) Unbounded feasible region with no finite optimal solution.',
    codeOrFormula: `(a) Extreme Point Table for z = 3x + y:
    (0, 0) -> 0
    (0, 1) -> 1
    (1, 2) -> 5
    (2, 0) -> 6  <-- OPTIMAL (x = 2, y = 0)

(b) Sequence (n, 0) satisfies 4n >= 0 and 0 <= 3 + n for all n >= 0:
    z = n + 2(0) = n -> +infinity  ==>  UNBOUNDED`,
  },
  {
    id: 's-lec03-s30-bf-all',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 03 (Slide 30)',
    examPaper: 'Slide Exercise: Lecture 03 (Slide 30)',
    marks: 'Slide Exercise',
    paradigm: 'input-enhancement',
    title: 'Modify BruteForceStringMatch to Find All Occurrences',
    questionPrompt:
      'Lecture 03 Slide 30 Exercise: Modify BruteForceStringMatch(T[0..n-1], P[0..m-1]) so that it finds ALL occurrences of pattern P in text T instead of returning only the first occurrence.',
    howToSolveSteps: [
      'Instead of returning index i as soon as j = m inside the outer loop, append i to a list of matches (or print i).',
      'Continue running the outer for-loop `i <- 0 to n - m` until every valid starting position is checked.',
      'Return the collection of all matching start indices after the loop terminates.',
    ],
    officialSolution:
      'Replace `return i` on match with appending `i` to a result list `matches` and returning `matches` at the end of the `i = 0..n-m` loop.',
    codeOrFormula: `ALGORITHM BruteForceAllOccurrences(T[0..n - 1], P[0..m - 1])
    matches <- empty list
    for i <- 0 to n - m do
        j <- 0
        while j < m and P[j] = T[i + j] do
            j <- j + 1
        if j = m then
            append i to matches
    return matches`,
  },
  {
    id: 's-lec06-s52-lazy-deletion',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 06 (Slides 52–55)',
    examPaper: 'Slide Exercise: Lecture 06 (Slides 52–55)',
    marks: 'Slide Exercise',
    paradigm: 'pre-structuring',
    title: 'Closed Hashing Deletion Problem & Lazy Deletion Tombstones',
    questionPrompt:
      'Lecture 06 Slides 52–55 Exercise: Why can deletion NOT simply empty a cell in Open Addressing (Closed Hashing), and how does Lazy Deletion resolve this during Search and Insertion?',
    howToSolveSteps: [
      'Problem with Empty: Clearing a deleted cell breaks probe sequences of later keys that collided at that slot, causing Search to stop early and falsely report "not found".',
      'Tombstone Marker: Replace the deleted key with a special third state "Deleted" (distinct from Empty and Occupied).',
      'Search Rule: Treat "Deleted" locations as OCCUPIED (keep probing past them until the key or an Empty cell is found).',
      'Insert Rule: Treat "Deleted" locations as EMPTY (new keys can immediately reuse the deleted slot).',
    ],
    officialSolution:
      'Lazy deletion marks deleted cells with a "Deleted" tombstone treated as Occupied during Search and as Empty during Insertion.',
    codeOrFormula: `Three Cell States in Open Addressing:
  1. Empty    -> Stops Search  | Available for Insert
  2. Occupied -> Keep probing if K != key | Unavailable for Insert
  3. Deleted  -> Keep probing during Search | Available for Insert`,
  },
  {
    id: 's-lec12-s112-construct-knapsack',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 12 (Slide 112)',
    examPaper: 'Slide Exercise: Lecture 12 (Slide 112)',
    marks: 'Slide Exercise',
    paradigm: 'dynamic-programming',
    title: 'Reconstructing Selected Knapsack Items via keep[i, K]',
    questionPrompt:
      'Lecture 12 Slide 112 Exercise: Given the auxiliary keep[1..n, 0..W] decision table built alongside F[0..n, 0..W], trace ConstructKnapsack(keep, w, W) to output the chosen items.',
    howToSolveSteps: [
      'Initialize remaining capacity K <- W.',
      'Loop i from n down to 1: check keep[i, K].',
      'If keep[i, K] = 1, item i was selected: output item i and update K <- K - w_i; otherwise skip item i.',
    ],
    officialSolution:
      'Scan backward i = n downto 1 from K = W, outputting i and subtracting w_i whenever keep[i, K] = 1.',
    codeOrFormula: `ALGORITHM ConstructKnapsack(keep, w, W)
    K <- W
    for i <- n down to 1 do
        if keep[i, K] = 1 then
            output i
            K <- K - w[i]`,
  },
  {
    id: 's-lec19-s56-geometric-lp',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 19 (Slides 56–57, 71–72)',
    examPaper: 'Slide Exercise: Lecture 19 (Slides 56–57, 71–72)',
    marks: 'Slide Exercise',
    paradigm: 'iterative-improvement',
    title: 'Geometric LP: Bounded Optimal, Infeasible & Unbounded Outcomes',
    questionPrompt:
      'Lecture 19 Slides 56–57 & 71–72 Exercise: What are the three possible outcomes of a Linear Programming problem, and does an unbounded feasible region always imply no optimal solution?',
    howToSolveSteps: [
      'Three Possible LP Outcomes: (1) Finite Optimal Solution (unique vertex or multiple points along an optimal edge), (2) Infeasible (empty feasible region), (3) Unbounded objective.',
      'Key Distinction: An unbounded feasible region has no finite optimum for maximization iff the objective increases arbitrarily along an unbounded direction; minimization can still have a bounded optimum.',
    ],
    officialSolution:
      'Every LP is Optimal (unique/multiple), Infeasible (empty region), or Unbounded (objective can improve without limit).',
    codeOrFormula: `Fundamental Theorem of Linear Programming:
  - Non-empty bounded feasible region -> Always has an optimal extreme point.
  - Unbounded region -> Unbounded optimum iff level lines can shift infinitely in improving direction.
  - Contradictory constraints -> Infeasible (no solution).`,
  },
];

export const EXTRA_ANALYZE_QUESTIONS: ArchiveComplexityQuestion[] = [
  {
    id: 'a1-q2-sort-analysis',
    examType: 'A',
    assignmentNumber: 1,
    examPaper: 'Assignment 1 — Question 2 (Lab Quiz Source)',
    marks: 'Assignment 1',
    title: 'Assignment 1 · Q2: Complexity Analysis of Algorithm SortAnalysis(A[0..n-1])',
    questionPrompt:
      'Given the following algorithm:\n\nAnalyze the time complexity of SortAnalysis by clearly answering:\na. What is the input size parameter?\nb. What is the basic operation of the algorithm?\nc. Does the number of basic operations depend only on n, or also on the input values? Show both best-case and worst-case inputs.\nd. Compute the exact total number of basic operations using summations in both best and worst cases.\ne. Determine the asymptotic time complexity (Big-O, Omega, Theta) for both best and worst cases.',
    codeOrFormulaBlock: `Algorithm SortAnalysis(A[0..n - 1])
    for i <- 1 to n - 1 do
        key <- A[i]
        j <- i - 1
        while j >= 0 and A[j] > key do
            A[j + 1] <- A[j]
            j <- j - 1
        A[j + 1] <- key`,
    howToSolveSteps: [
      'a. Input Size Parameter: n (number of elements in array A[0..n - 1]).',
      'b. Basic Operation: Key comparison `A[j] > key` inside the while loop condition.',
      'c. Input Dependence: YES, it depends on both n and element ordering! Best case = already sorted ascending (A[j] > key fails immediately on first check). Worst case = sorted strictly descending (every j down to 0 shifts).',
      'd. Best-Case Summation: Inner check executes 1 time per outer i: C_best(n) = sum_{i=1}^{n-1} 1 = (n - 1) - 1 + 1 = n - 1.',
      'd. Worst-Case Summation: Inner loop runs i times for each i = 1..n - 1: C_worst(n) = sum_{i=1}^{n-1} i = 1 + 2 + ... + (n - 1) = n(n - 1)/2.',
      'e. Asymptotic Classes: Best case: O(n), Omega(n), Theta(n). Worst case: O(n^2), Omega(n^2), Theta(n^2).',
    ],
    finalAnswer: 'Best Case: C_best(n) = n - 1 ∈ Θ(n)  |  Worst Case: C_worst(n) = n(n - 1)/2 ∈ Θ(n²)',
  },
  {
    id: 'a2-q2-min-triangulation',
    examType: 'A',
    assignmentNumber: 2,
    examPaper: 'Assignment 2 — Question 2 (Lab Quiz Source)',
    marks: 'Assignment 2',
    title: 'Assignment 2 · Q2: Triple-Loop Summation for minTriangulationCost(int n)',
    questionPrompt:
      'Question 2: Compute the time complexity of the following Java method. First convert each loop into a summation, then solve the summations step by step until you get a closed-form formula in terms of n.',
    codeOrFormulaBlock: `public static int minTriangulationCost(int n) {
    int[][] dp = new int[n][n];
    for (int length = 3; length <= n; length++) {
        for (int i = 0; i <= n - length; i++) {
            int j = i + length - 1;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i + 1; k < j; k++) {
                int cost = dp[i][k] + dp[k][j] + i * k * j;
                if (cost < dp[i][j]) {
                    dp[i][j] = cost;
                }
            }
        }
    }
    return dp[0][n - 1];
}`,
    howToSolveSteps: [
      'Step 1 (Basic Op & Bounds): Innermost loop runs `k = i + 1` to `j - 1` where `j = i + length - 1`, so `j - 1 = i + length - 2`.',
      'Step 2 (Set Up Triple Summation): T(n) = sum_{L=3}^{n} sum_{i=0}^{n-L} sum_{k=i+1}^{i+L-2} 1 (using L = length).',
      'Step 3 (Solve Innermost k-loop): sum_{k=i+1}^{i+L-2} 1 = (i + L - 2) - (i + 1) + 1 = L - 2.',
      'Step 4 (Solve Middle i-loop): sum_{i=0}^{n-L} (L - 2) = (L - 2) * [(n - L) - 0 + 1] = (L - 2)(n - L + 1).',
      'Step 5 (Substitute t = L - 2, so L = t + 2, t goes 1 to n - 2): T(n) = sum_{t=1}^{n-2} t(n - 1 - t) = (n - 1) sum_{t=1}^{n-2} t - sum_{t=1}^{n-2} t^2.',
      'Step 6 (Closed Form): = (n - 1)*(n - 2)(n - 1)/2 - (n - 2)(n - 1)(2n - 3)/6 = n(n - 1)(n - 2)/6 = (n^3 - 3n^2 + 2n) / 6 ∈ Θ(n³).',
    ],
    finalAnswer: 'T(n) = n(n - 1)(n - 2) / 6 ∈ Θ(n³)',
  },
  {
    id: 'a3-q4-p-np-npc',
    examType: 'A',
    assignmentNumber: 3,
    examPaper: 'Assignment 3 — Question 4 (Lab Quiz Source)',
    marks: 'Assignment 3',
    title: 'Assignment 3 · Q4: Complexity Classes P, NP, NP-Complete (Hamiltonian Cycle & 3-SAT)',
    questionPrompt:
      'P, NP, and NP-Complete Problems\na. Define the classes P, NP, and NP-Complete in simple, intuitive terms.\nb. Give two examples of problems in P and two examples of problems in NP (or NP-Complete).\nc. Consider the Hamiltonian Cycle problem:\n   - Explain why it belongs to NP.\n   - Why is it considered NP-Complete rather than known to be in P?\nd. Consider the 3-SAT problem:\n   - Briefly explain what 3-SAT is.\n   - Why is 3-SAT important in proving other problems are NP-Complete?',
    codeOrFormulaBlock: `Class Hierarchy & Reductions:
  P  ⊆  NP      and      NP-Complete  ⊆  NP
  3-SAT (NP-Complete)  <=_p  Hamiltonian Cycle / Clique / Subset-Sum
  If ANY NP-Complete problem has an O(n^k) algorithm  ==>  P = NP`,
    howToSolveSteps: [
      'a. Definitions: Class P = decision problems solvable in polynomial time by a deterministic algorithm. Class NP = decision problems whose proposed solution ("yes" certificate) can be VERIFIED in polynomial time. Class NP-Complete = problems in NP to which every problem in NP reduces in polynomial time (the hardest problems in NP).',
      'b. Examples: In P -> Sorting, Shortest Path (Dijkstra), MST (Prim/Kruskal), Binary Search. In NP-Complete -> Traveling Salesperson Decision (TSP), 0/1 Knapsack Decision, Hamiltonian Cycle, SAT/3-SAT.',
      'c. Hamiltonian Cycle in NP & NPC: In NP because given a candidate vertex cycle [v1, v2, ..., vn, v1], we can verify in O(n) / O(n^2) polynomial time that every vertex appears once and all consecutive edges exist. It is NP-Complete because 3-SAT reduces to it in polynomial time, and no polynomial-time solver has ever been discovered (finding one would mean P = NP).',
      'd. 3-SAT & Reductions: 3-SAT checks whether a Boolean formula in Conjunctive Normal Form (CNF) with at most 3 literals per clause has a TRUE truth assignment. By Cook-Levin Theorem, SAT/3-SAT was proved NP-Complete first, serving as the standard starting point for proving new problems NP-Complete via polynomial-time reductions (3-SAT <=_p X).',
    ],
    finalAnswer: 'P = fast to solve; NP = fast to verify; NPC = hardest in NP (3-SAT reduces to Hamiltonian Cycle & other NPC problems).',
  },
  {
    id: 'a3-q5c-greedy-vs-dp',
    examType: 'A',
    assignmentNumber: 3,
    examPaper: 'Assignment 3 — Question 5(c) (Lab Quiz Source)',
    marks: 'Assignment 3',
    title: 'Assignment 3 · Q5(c): Greedy vs. DP Change-Making Comparison & Counterexample',
    questionPrompt:
      'c. Comparison and Analysis:\n1. Compare the results obtained from both approaches (for n = 18, D = {1, 3, 4, 7}).\n2. Explain whether the greedy algorithm always produces the optimal solution for this denomination set. Provide an example amount where greedy fails or prove that it always succeeds.',
    codeOrFormulaBlock: `For n = 18, D = {1, 3, 4, 7}:
  Greedy Picks:   7 + 7 + 4 = 18  (3 coins)
  DP Optimum:     F(18) = 3       (3 coins, e.g. 7 + 7 + 4)

Counterexample for D = {1, 3, 4, 7} at n = 6:
  Greedy at n = 6: Picks 4 (< 7), remaining 2 -> 4 + 1 + 1 = 3 coins
  DP Optimum at 6: Picks 3 + 3 = 2 coins!`,
    howToSolveSteps: [
      '1. Comparison for n = 18: Both Greedy ({7, 7, 4} = 3 coins) and Dynamic Programming (F[18] = 3 coins) yield the same optimal count of 3 coins for n = 18 (using Theta(n * m) = 18 * 4 steps in DP vs O(k) greedy picks).',
      '2. Does Greedy ALWAYS succeed for D = {1, 3, 4, 7}? NO!',
      '3. Counterexample (n = 6): For target n = 6, coin 7 > 6 is skipped, so Greedy selects 4 first (leaving 6 - 4 = 2 = 1 + 1) -> {4, 1, 1} = 3 coins. Dynamic Programming finds {3, 3} = 2 coins, proving Greedy is NOT guaranteed optimal for D = {1, 3, 4, 7}.',
    ],
    finalAnswer: 'Both give 3 coins for n = 18, but Greedy FAILS on D = {1, 3, 4, 7} at n = 6 (Greedy: 4+1+1 = 3 coins vs DP Optimal: 3+3 = 2 coins).',
  },
  {
    id: 'f-winter2023-q5c-obst-summation',
    examType: 'F',
    examPaper: 'Winter 2023 Final Exam Q5(c)',
    marks: '15 Marks',
    title: 'Exact Triple-Summation Analysis of Algorithm OptimalBST(P[1..n])',
    questionPrompt:
      'Find the complexity / efficiency of the following algorithm OptimalBST(P[1..n]): (15 pts)',
    codeOrFormulaBlock: `ALGORITHM OptimalBST(P[1..n])
    for i <- 1 to n do
        C[i, i - 1] <- 0;  C[i, i] <- P[i];  R[i, i] <- i
    C[n + 1, n] <- 0
    for d <- 1 to n - 1 do
        for i <- 1 to n - d do
            j <- i + d
            minval <- infinity
            for k <- i to j do
                if C[i, k - 1] + C[k + 1, j] < minval
                    minval <- C[i, k - 1] + C[k + 1, j];  kmin <- k
            R[i, j] <- kmin
            sum <- P[i]; for s <- i + 1 to j do sum <- sum + P[s]
            C[i, j] <- minval + sum
    return C[1, n], R`,
    howToSolveSteps: [
      'Basic Operation & Loops: Inner k-loop goes from k = i to j = i + d (nested inside d = 1..n - 1 and i = 1..n - d).',
      'Triple Summation: C(n) = sum_{d=1}^{n-1} sum_{i=1}^{n-d} sum_{k=i}^{i+d} 1.',
      'Inner k-loop: sum_{k=i}^{i+d} 1 = (i + d) - i + 1 = d + 1.',
      'Middle i-loop: sum_{i=1}^{n-d} (d + 1) = (d + 1)(n - d) = dn + n - d^2 - d.',
      'Outer d-loop: = n * n(n-1)/2 + n(n-1) - (n-1)n(2n-1)/6 - (n-1)n/2 = (1/2 - 2/6)n^3 + O(n^2) = n^3 / 6 + O(n^2) ∈ Θ(n³).',
    ],
    finalAnswer: 'C(n) ≈ n³ / 6 ∈ Θ(n³)',
  },
  {
    id: 'f-fall2025-q1bc-input-enhancement',
    examType: 'F',
    examPaper: 'Fall 2025 Final Exam Q1B(c)',
    marks: '2 Marks',
    title: 'Why Input Enhancement Improves String Matching Efficiency vs. Brute Force',
    questionPrompt:
      '(c) Briefly analyze why input enhancement improves efficiency compared to the brute-force approach.',
    codeOrFormulaBlock: `Brute Force:     No preprocessing (O(1) space)  |  Shifts by 1 every mismatch -> O(nm)
Horspool / BM:   Preprocesses pattern P into table t1(c) (and d2(k)) -> Variable jumps up to m -> Avg Θ(n)`,
    howToSolveSteps: [
      'Brute Force Comparison: Shifts the pattern by only 1 position upon any mismatch, leading to Θ(nm) worst-case comparisons and repeated re-checking.',
      'Input Enhancement Mechanism: Preprocesses the pattern P into a bad-symbol shift table t1(c) (and good-suffix table d2(k) in Boyer-Moore), enabling multi-character jumps of up to m positions at once.',
      'Result: Even though worst-case single-pattern shifts can still behave O(nm) for Horspool, typical natural-language / large-alphabet searches skip most characters cleanly in sublinear / Θ(n) time.',
    ],
    finalAnswer: 'Precomputing shift tables lets the matcher jump multiple characters per mismatch instead of shifting by 1 every time.',
  },
  {
    id: 'f-fall2025-q5-np-completeness',
    examType: 'F',
    examPaper: 'Fall 2025 Final Exam Q5',
    marks: '10 Marks',
    title: 'Problem Classification: Tractability, P, NP, and NP-Complete',
    questionPrompt:
      'Modern algorithm design faces fundamental limitations of computational power, which lead to the classification of problems into different complexity classes. Explain the concept of problem classification based on time complexity and decidability, and use it to describe the complexity classes P, NP, and NP-Complete. (10 pts)',
    codeOrFormulaBlock: `Key Concepts:
  - Tractable:   Solvable in polynomial time O(n^k)
  - Intractable: Requires super-polynomial / exponential time (e.g. O(2^n))
  - P:           Decision problems deterministically solvable in polynomial time
  - NP:          Decision problems verifiable in polynomial time (Nondeterministic Polynomial)
  - NP-Complete: In NP AND every problem in NP polynomially reduces to it`,
    howToSolveSteps: [
      'Limitation of Power: Problems solvable in polynomial time are Tractable; those requiring exponential time are Intractable (and undecidable problems have no halting algorithm at all).',
      'Class P: Decision problems solvable by a deterministic algorithm in polynomial time (e.g., sorting, shortest paths, MST).',
      'Class NP: Decision problems whose candidate "yes" certificate can be verified in polynomial time (e.g., TSP decision, Knapsack decision, SAT). Since every fast solver also verifies fast, P ⊆ NP.',
      'NP-Complete: The hardest problems in NP — a problem X is NP-Complete if X ∈ NP and every Y ∈ NP reduces to X in polynomial time (Y <=_p X). Solving ANY NP-Complete problem in polynomial time proves P = NP.',
    ],
    finalAnswer: 'P ⊆ NP and NP-Complete ⊆ NP; finding a polynomial-time solver for any NP-Complete problem would prove P = NP.',
  },
  {
    id: 'f-fall2025-cfe-q6-comparisons',
    examType: 'F',
    examPaper: 'Fall 2025 CFE Final Exam Q6',
    marks: '2 Marks',
    title: 'Algorithm Comparisons & P / NP / NP-Complete Classification Matching',
    questionPrompt:
      'Q. No. 6 - Algorithms Limitations / Comparisons: Match each statement with the correct option (Boyer-Moore, NP class, Slower, P class, Horspool, Faster, NP-Complete, None):\n1. Brute Force algorithm is ____ than Boyer-Moore algorithm.\n2. ____ is useful for large alphabets due to its efficiency.\n3. ____ is a class of decision problems that can be solved in polynomial time by (deterministic) algorithms.\n4. ____ is more preferable due to its simplicity compared to ____.\n5. ____ is the hardest class in NP.\n6. ____ is a class of decision problems that can be solved by nondeterministic polynomial algorithms.\n7. Some researchers believe that ____ is an improper (subseteq) subset of ____.\n8. A sorting algorithm is an example of ____ as it can be solved in polynomial time by (deterministic) algorithms.',
    codeOrFormulaBlock: `Options Bank:
  a. Boyer-Moore   b. NP class   c. Slower   d. P class
  e. Horspool      f. Faster     g. NP-Complete   h. None`,
    howToSolveSteps: [
      '1 -> c (Slower): Brute Force performs far more character comparisons than Boyer-Moore.',
      '2 -> a (Boyer-Moore): Boyer-Moore achieves maximum shift efficiency on large alphabets.',
      '3 -> d (P class): P consists of decision problems deterministically solvable in polynomial time.',
      '4 -> e (Horspool), a (Boyer-Moore): Horspool uses only 1 shift table and is simpler to implement than Boyer-Moore.',
      '5 -> g (NP-Complete): NP-Complete problems are the hardest problems inside NP.',
      '6 -> b (NP class): NP = Nondeterministic Polynomial-time solvable decision problems.',
      '7 -> d (P class), b (NP class): Widely conjectured P != NP, yet by definition P is an improper subset (P ⊆ NP) if P = NP.',
      '8 -> d (P class): Polynomial-time algorithms like sorting belong to P.',
    ],
    finalAnswer: '1: c (Slower) | 2: a (Boyer-Moore) | 3: d (P class) | 4: e (Horspool) vs a (Boyer-Moore) | 5: g (NP-Complete) | 6: b (NP class) | 7: d, b (P ⊆ NP) | 8: d (P class)',
  },
  {
    id: 's-lec01-summations-review',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 01 (Slides 64–68)',
    examPaper: 'Slide Exercise: Lecture 01 (Slides 64–68)',
    marks: 'Slide Exercise',
    title: 'Fundamental Summation Identities for Loop Analysis',
    questionPrompt:
      'Lecture 01 Slides 64–68 Exercise: Evaluate the exact closed-form expressions for:\n(1) sum_{i=l}^{u} 1\n(2) sum_{i=1}^{n} i\n(3) sum_{i=1}^{n} i^2\n(4) sum_{i=0}^{k} r^i (r != 1)',
    codeOrFormulaBlock: `Standard Bounds & Series Laws (Lecture 01):
  1) Count Rule:      sum_{i=l}^{u} 1 = u - l + 1
  2) Linear Series:   sum_{i=1}^{n} i = n(n + 1)/2 ∈ Θ(n²)
  3) Square Series:   sum_{i=1}^{n} i² = n(n + 1)(2n + 1)/6 ∈ Θ(n³)
  4) Geometric Sum:   sum_{i=0}^{k} r^i = (r^{k+1} - 1) / (r - 1)`,
    howToSolveSteps: [
      '(1) Count of integer terms from lower limit l to upper limit u inclusive is u - l + 1.',
      '(2) Arithmetic progression 1 + 2 + ... + n sums to n(n + 1) / 2 ∈ Θ(n²).',
      '(3) Sum of squares 1² + 2² + ... + n² sums to n(n + 1)(2n + 1) / 6 ∈ Θ(n³).',
      '(4) Geometric progression sums to (r^{k+1} - 1) / (r - 1); for r = 2 this equals 2^{k+1} - 1 ∈ Θ(2^k).',
    ],
    finalAnswer: '(1) u - l + 1  |  (2) n(n+1)/2  |  (3) n(n+1)(2n+1)/6  |  (4) (r^{k+1}-1)/(r-1)',
  },
  {
    id: 's-lec06-s14-direct-access',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 06 (Slide 14)',
    examPaper: 'Slide Exercise: Lecture 06 (Slide 14)',
    marks: 'Slide Exercise',
    title: 'Drawback of Direct-Access Tables for Dictionaries',
    questionPrompt:
      'Lecture 06 Slide 14 Exercise: If a Direct-Access Table supports Search, Insert, and Delete in O(1) worst-case time, why do we need Hash Tables instead?',
    codeOrFormulaBlock: `Direct-Access Table size = |U| (size of entire universe of possible keys)
Hash Table size         = m ≈ Θ(n) (proportional to actual stored keys n)`,
    howToSolveSteps: [
      'A Direct-Access Table allocates one slot for every possible key in the universe U.',
      'When U is huge (e.g., 64-bit IDs or all strings) while actual stored keys n is small (n << |U|), Direct-Access wastes prohibitive memory or becomes impossible to allocate.',
      'A Hash Table compresses U into m ≈ n slots via hash function h(K) while preserving O(1) expected lookup time.',
    ],
    finalAnswer: 'Direct-Access Tables waste massive space whenever |U| >> n (sparse keys from a huge key universe).',
  },
  {
    id: 's-lec24-s35-stable-marriage',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 24 (Slide 35)',
    examPaper: 'Slide Exercise: Lecture 24 (Slide 35)',
    marks: 'Slide Exercise',
    title: 'Stable Marriage Properties: Uniqueness, Optimality & Gender Bias',
    questionPrompt:
      'Lecture 24 Slide 35 Exercise: Are stable matchings unique? Which side receives its optimal stable partners in Gale-Shapley, and can gender bias be eliminated?',
    codeOrFormulaBlock: `Gale-Shapley (Men-Proposing):
  - Terminates in <= n^2 proposals with NO blocking pairs.
  - Always produces the UNIQUE Man-Optimal (Woman-Pessimal) stable matching.`,
    howToSolveSteps: [
      'Uniqueness: NO — multiple distinct stable matchings can exist for the same preference lists.',
      'Optimality: Regardless of proposal order among free men, Gale-Shapley always finds the unique Man-Optimal stable matching (each man gets his best possible stable partner; each woman gets her worst possible stable partner).',
      'Gender Bias: Swapping roles to Woman-Proposing yields the Woman-Optimal matching; intrinsic gender bias toward proposers cannot be removed in general.',
    ],
    finalAnswer: 'Not unique; Man-proposing Gale-Shapley is uniquely Man-Optimal (and Woman-Pessimal), so proposer bias remains.',
  },
  {
    id: 's-lec26-p-np-npc-review',
    examType: 'S',
    slideExerciseLabel: 'Slide Exercise: Lecture 26 (Complexity Review)',
    examPaper: 'Slide Exercise: Lecture 26 (Complexity Review)',
    marks: 'Slide Exercise',
    title: 'How Backtracking & Branch-and-Bound Cope with NP-Hard Problems',
    questionPrompt:
      'Lecture 26 Exercise: Why do NP-Complete optimization problems require techniques like Backtracking and Branch-and-Bound, and how do they differ?',
    codeOrFormulaBlock: `Backtracking:     DFS state-space traversal | Prunes infeasible nodes   | Constraint / decision tasks
Branch & Bound:   Best-First traversal      | Prunes using bounds ub/lb | Optimization tasks`,
    howToSolveSteps: [
      'No polynomial-time exact algorithm is known for NP-Complete problems, so exact solvers search exponential state spaces.',
      'Backtracking uses DFS and prunes non-promising branches violating feasibility constraints (e.g. Subset-Sum, N-Queens, Hamiltonian Circuit).',
      'Branch-and-Bound applies to optimization problems using numerical upper/lower bounds (ub / lb) and Best-First Search (e.g. 0-1 Knapsack B&B, Assignment B&B).',
    ],
    finalAnswer: 'Both prune exponential search trees: Backtracking checks feasibility via DFS; Branch-and-Bound uses numeric bounds + Best-First Search for optimization.',
  },
];
