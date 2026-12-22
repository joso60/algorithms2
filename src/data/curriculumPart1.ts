import type { AlgorithmMeta } from '../types/algorithm';

export const ALGORITHMS_PART1: AlgorithmMeta[] = [
  // ==========================================================================
  // 1. COMPARISON COUNTING SORT
  // ==========================================================================
  {
    id: 'comparison-counting-sort',
    title: 'Comparison Counting Sort',
    shortTitle: 'Comparison Counting Sort',
    lectureFile: '02-CPCS 324 - CountingSort.pptx',
    category: 'input-enhancement',
    categoryLabel: 'Module 1: Input Enhancement',
    indexingRule: '0-based indexing: A[0..n-1], Count[0..n-1], S[0..n-1]',
    summary:
      'Applies Input Enhancement (Preprocessing) by counting the total number of elements strictly smaller than each element A[i], storing counts in Count[0..n-1], and placing A[i] directly at S[Count[i]].',
    pseudocodeTitle: 'Algorithm: ComparisonCountingSort(A[0..n-1])',
    pseudocodeLines: [
      '// Sorts an array by comparison counting',
      'for i ← 0 to n - 1 do',
      '    Count[i] ← 0',
      'for i ← 0 to n - 2 do',
      '    for j ← i + 1 to n - 1 do',
      '        if A[i] < A[j] then Count[j] ← Count[j] + 1',
      '        else Count[i] ← Count[i] + 1',
      'for i ← 0 to n - 1 do',
      '    S[Count[i]] ← A[i]',
      'return S',
    ],
    examples: [
      {
        id: 'ccs-slide-1',
        name: 'Slide 17 Example (62, 31, 84, 96, 19, 47)',
        badge: 'Slide Example',
        description: 'Exact 6-element trace from Lecture 02 Slide 17.',
        inputSummary: 'A = [62, 31, 84, 96, 19, 47]',
        customInputDefaults: { array: '62, 31, 84, 96, 19, 47' },
      },
      {
        id: 'ccs-slide-2',
        name: 'Slide Exercise: Lecture 02 (Slide 18) — (15, 75, 45, 25, 5, 55)',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 02 (Slide 18)',
        description: 'Student exercise from Lecture 02 Slide 18.',
        inputSummary: 'A = [15, 75, 45, 25, 5, 55]',
        customInputDefaults: { array: '15, 75, 45, 25, 5, 55' },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 02 (Slide 18)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 02, Slide 18',
          marks: 'Slide Exercise',
          questionText: 'Apply Comparison Counting Sort to sort the array A = [15, 75, 45, 25, 5, 55]. Show the Count array after each comparison pass and the final sorted array S.',
        },
      },
      {
        id: 'ccs-edge',
        name: 'Reverse Sorted Edge Case (90, 70, 50, 30, 10)',
        badge: 'Edge Case',
        description: 'Worst-order arrangement where every pair triggers the else branch.',
        inputSummary: 'A = [90, 70, 50, 30, 10]',
        customInputDefaults: { array: '90, 70, 50, 30, 10' },
      },
      {
        id: 'ccs-exam-2020',
        name: 'Fall 2020 MidTerm Q3 (45, 13, 29, 55, 10, 32)',
        badge: 'Past Exam',
        description:
          'Official 4-point exam problem from Fall 2020 Midterm Q3! Sorts the 6-element array [45, 13, 29, 55, 10, 32] using comparison counts.',
        inputSummary: 'A = [45, 13, 29, 55, 10, 32]',
        customInputDefaults: { array: '45, 13, 29, 55, 10, 32' },
        examSimulation: {
          examTitle: 'Fall 2020 MidTerm Exam — Question 3',
          marks: '4 Marks',
          questionText:
            'Apply the Comparison Counting Sort algorithm to sort the following array of 6 integers: A = [45, 13, 29, 55, 10, 32]. Show the Count[0..5] array after each pass of the outer loop i = 0..4 and the final sorted array S[0..5].',
          subQuestions: [
            '(a) Initialize Count[0..5] = [0, 0, 0, 0, 0, 0] and trace each outer loop pass i = 0, 1, 2, 3, 4.',
            '(b) Show the final Count[0..5] = [4, 1, 2, 5, 0, 3] and place each element at S[Count[i]] = [10, 13, 29, 32, 45, 55].',
          ],
        },
      },
    ],
    customFields: [
      {
        key: 'array',
        label: 'Input Array A[0..n-1] (comma-separated)',
        placeholder: '62, 31, 84, 96, 19, 47',
        helpText: 'Enter distinct numbers or strings to sort via Comparison Counting.',
      },
    ],
    designParadigmName: 'Input Enhancement (Preprocessing)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'Identify What to Preprocess from the Input',
        subtitle: 'Space-for-Time Trade-Off Strategy',
        content: [
          'Instead of repeatedly swapping elements in-place (like Bubble or Insertion sort), we allocate an auxiliary table Count[0..n-1] initialized to 0.',
          'For each element A[i], if we know exactly how many elements in the array are smaller than A[i] (say k elements), then A[i] must belong at 0-based index k in the sorted output array S[0..n-1].',
        ],
        formulaBox: 'Final Index of A[i] in S = Count[i] = |{ A[j] : A[j] < A[i] }|',
      },
      {
        stepNumber: 2,
        title: 'Avoid Duplicate Pair Comparisons',
        subtitle: 'Triangle Loop Structure (i from 0 to n-2, j from i+1 to n-1)',
        content: [
          'A naive approach would compare every element with every other element (n(n-1) comparisons).',
          'By running i from 0 to n-2 and j from i+1 to n-1, we compare each pair (A[i], A[j]) only ONCE and increment the count of whichever element is larger.',
        ],
        codeSnippet:
          'if A[i] < A[j]\n    Count[j] ← Count[j] + 1\nelse\n    Count[i] ← Count[i] + 1',
      },
      {
        stepNumber: 3,
        title: 'Direct Placement in Minimum Data Movements',
        subtitle: 'Single Pass Output Construction',
        content: [
          'After the nested loop completes, each Count[i] holds the exact final index for A[i].',
          'We copy S[Count[i]] ← A[i] in a single O(n) pass with zero swaps—minimizing data movement.',
          'Limitation (Slide 22): Not appropriate when keys have multiple duplicate occurrences unless modified (which leads to Distribution Counting Sort).',
        ],
      },
    ],
    designChallenge: {
      scenarioTitle: 'Exam Design Question: Ranking Exam Scores Without Swapping Heavy Records',
      problemStatement:
        'Suppose you have n = 500 large student records in memory where swapping records is very expensive, and all scores are distinct. How does Comparison Counting Sort minimize record movements?',
      questions: [
        {
          prompt: 'If element A[i] has 10 elements strictly smaller than it, at which 1-based position (and 0-based index) will it be placed?',
          options: [
            '11th position (0-based index S[10])',
            '10th position (0-based index S[9])',
            '9th position (0-based index S[8])',
          ],
          correctIndex: 0,
          explanation:
            'As stated in Lecture 02 Slide 14: "for count 10, the element will be placed at 11th position" (which corresponds to 0-based index S[10]).',
        },
        {
          prompt: 'Why does the inner loop start at j = i + 1 instead of j = 0?',
          options: [
            'To compare each pair (A[i], A[j]) exactly once and update the larger element’s counter',
            'Because elements before i are already sorted in place',
            'To reduce space complexity from O(n) to O(1)',
          ],
          correctIndex: 0,
          explanation:
            'Starting at j = i + 1 ensures every pair of indices (i, j) with i < j is compared once, halving comparisons to n(n-1)/2.',
        },
      ],
    },
    analysis: {
      bestTime: 'Θ(n²)',
      avgTime: 'Θ(n²)',
      worstTime: 'Θ(n²)',
      extraSpace: 'Θ(n) [Count[0..n-1] + S[0..n-1]]',
      tradeOffSummary:
        'Uses 2n extra memory cells (Count + S) to eliminate swaps and place every element directly into its final sorted slot in a single assignment.',
      basicOperation: 'Key comparison (A[i] < A[j]) inside the nested loops',
      inputSizeParam: 'n (number of elements in array A)',
      summationSteps: [
        {
          label: '1. Convert nested loops into summations',
          math: 'C(n) = ∑_{i=0}^{n-2} ∑_{j=i+1}^{n-1} 1',
          note: 'Outer loop i runs from 0 to n-2; inner loop j runs from i+1 to n-1.',
        },
        {
          label: '2. Evaluate inner summation (upper - lower + 1)',
          math: '= ∑_{i=0}^{n-2} [ (n - 1) - (i + 1) + 1 ] = ∑_{i=0}^{n-2} (n - 1 - i)',
          note: 'Apply standard rule ∑_{j=a}^{b} 1 = b - a + 1.',
        },
        {
          label: '3. Expand arithmetic series from n-1 down to 1',
          math: '= (n - 1) + (n - 2) + ... + 2 + 1 = [n(n - 1)] / 2',
          note: 'Sum of first (n - 1) integers.',
        },
        {
          label: '4. Asymptotic Complexity Class',
          math: '= ½ n² - ½ n ∈ Θ(n²)',
          note: 'Quadratic time in all cases (Best, Average, Worst).',
        },
      ],
      examNote:
        'Lecture 02 Slide 19-20 also shows total operations including initialization and copy loops: T(n) = n + n(n-1)/2 + n = (n² + 3n)/2 ∈ Θ(n²).',
    },
  },

  // ==========================================================================
  // 2A. DISTRIBUTION COUNTING SORT — VERSION 1 (CLRS / Slides 23–26 & Winter 2023 Q1)
  // ==========================================================================
  {
    id: 'distribution-counting-sort-v1',
    title: 'Distribution Counting Sort — Version 1 (CLRS)',
    shortTitle: 'Distribution Counting (Ver. 1)',
    lectureFile: '02-CPCS 324 - CountingSort.pptx (Slides 23–26) & Winter 2023 Q1',
    category: 'input-enhancement',
    categoryLabel: 'Module 1: Input Enhancement',
    indexingRule: '1-based A[1..n] & B[1..n], 0-based C[0..k] (from 0 to max key k)',
    summary:
      '1st Variant of Distribution Counting Sort (CLRS textbook p. 195, Slides 23–26). Uses 1-based arrays A[1..n] and B[1..n] with a 0-based counter array C[0..k] indexed from 0 up to max key k, placing elements directly at B[C[A[j]]] without subtracting 1.',
    pseudocodeTitle: 'Algorithm: Counting-Sort-V1(A[1..n], B[1..n], k)',
    pseudocodeLines: [
      '// 1st Variant (CLRS p. 195 — Lecture 02 Slide 24)',
      'let C[0..k] be a new array',
      'for i ← 0 to k do',
      '    C[i] ← 0',
      'for j ← 1 to A.length do',
      '    C[A[j]] ← C[A[j]] + 1',
      '// C[i] now contains the number of elements equal to i.',
      'for i ← 1 to k do',
      '    C[i] ← C[i] + C[i - 1]',
      '// C[i] now contains the number of elements less than or equal to i.',
      'for j ← A.length downto 1 do',
      '    B[C[A[j]]] ← A[j]',
      '    C[A[j]] ← C[A[j]] - 1',
    ],
    examples: [
      {
        id: 'dcs-v1-slide-25',
        name: 'Slide 25 CLRS Textbook Example (2, 5, 3, 0, 2, 3, 0, 3)',
        badge: 'Slide Example',
        description:
          'Exact 8-element walkthrough from Lecture 02 Slide 25 with A[1..8], C[0..5], and B[1..8].',
        inputSummary: 'A[1..8] = [2, 5, 3, 0, 2, 3, 0, 3], k = 5',
        customInputDefaults: { array: '2, 5, 3, 0, 2, 3, 0, 3' },
      },
      {
        id: 'dcs-v1-sparse',
        name: 'Sparse Range Comparison (8, 2, 8, 4, 2, 5) — Shows C[0..8] vs Version 2',
        badge: 'Edge Case',
        description:
          'Shows how Version 1 allocates C[0..8] starting from 0 (including unused keys 0, 1, 3, 6, 7), whereas Version 2 only allocates D[0..u-l]!',
        inputSummary: 'A[1..6] = [8, 2, 8, 4, 2, 5], k = 8',
        customInputDefaults: { array: '8, 2, 8, 4, 2, 5' },
      },
      {
        id: 'dcs-v1-exam-2023',
        name: 'Winter 2023 MidTerm Q1, This Term MidTerm Q1 & Slide 26 (7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5)',
        badge: 'Past Exam',
        slideExerciseLabel: 'Slide Exercise: Lecture 02 (Slide 26)',
        description:
          'Exact 10-point tracing question from Winter 2023 Midterm Q1 & Lecture 02 Slide 26 using A[1..15], C[0..9], and B[1..15]!',
        inputSummary: 'A[1..15] = [7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5], k = 9',
        customInputDefaults: { array: '7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5' },
        examSimulation: {
          examTitle: 'Winter 2023 MidTerm Exam — Question 1 (Also Lecture 02, Slide 26 Exercise)',
          slideExerciseSource: 'Lecture 02, Slide 26',
          marks: '10 Marks',
          questionText:
            'Apply Distribution Counting Sort (Version 1 / CLRS) to sort the 15-element array A[1..15] = [7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5] where k = 9.',
          subQuestions: [
            '(a) Compute the frequency array C[0..9] after scanning A[1..15].',
            '(b) Compute the cumulative distribution array C[0..9] where C[i] = C[i] + C[i-1].',
            '(c) Trace the right-to-left placement loop (j = 15 downto 1) into B[1..15].',
          ],
        },
      },
    ],
    customFields: [
      {
        key: 'array',
        label: 'Input Array A[1..n] (non-negative integers 0..k)',
        placeholder: '2, 5, 3, 0, 2, 3, 0, 3',
        helpText: 'Enter comma-separated non-negative integers (0..25). Version 1 allocates C[0..k] where k = max(A).',
      },
    ],
    designParadigmName: 'Input Enhancement (1st Variant: 1-Based A/B with C[0..k] Cumulative Array)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'How Version 1 (CLRS) Differs from Version 2 (Levitin)',
        subtitle: 'Lecture 02 Slides 23–26 vs. Slides 27–33',
        content: [
          '1. Indexing of Input/Output: Version 1 uses 1-based arrays A[1..n] and B[1..n], so the placement statement is simply B[C[A[j]]] ← A[j] (without subtracting 1). Version 2 uses 0-based A[0..n-1] and S[0..n-1], requiring S[D[j] - 1] ← A[i].',
          '2. Indexing of Counter Array: Version 1 allocates C[0..k] starting at 0 up to the maximum value k (even if the minimum element is > 0). Version 2 shifts keys by the minimum value l (j = A[i] - l) so D[0..u-l] only allocates size (u - l + 1).',
        ],
        formulaBox: 'Version 1: B[C[A[j]]] ← A[j]  (1-based B, C[0..k])   |   Version 2: S[D[A[i]-l] - 1] ← A[i]  (0-based S, D[0..u-l])',
      },
      {
        stepNumber: 2,
        title: 'Cumulative Counts & Right-to-Left Stability',
        subtitle: 'Lecture 02 Slide 24–25',
        content: [
          'After the second loop, C[i] holds the frequency of key i.',
          'After the third loop (`C[i] = C[i] + C[i-1]`), C[i] holds the total number of elements ≤ i, which equals the exact 1-based index in B[1..n] where the last occurrence of key i belongs.',
          'Looping j from A.length downto 1 places duplicate keys from right to left and decrements C[A[j]], guaranteeing a stable sort.',
        ],
      },
    ],
    designChallenge: {
      scenarioTitle: 'Exam Check: Version 1 (C[0..k], B[1..n]) vs. Version 2 (D[0..u-l], S[0..n-1])',
      problemStatement:
        'Suppose the input array is A = [13, 11, 12, 13, 12, 12] where min l = 11 and max u = k = 13.',
      questions: [
        {
          prompt: 'How many cells are allocated in the auxiliary count array in Version 1 (C[0..k]) vs. Version 2 (D[0..u-l])?',
          options: [
            'Version 1 allocates 14 cells (C[0..13]), whereas Version 2 allocates only 3 cells (D[0..2] for 11, 12, 13)',
            'Both allocate 3 cells',
            'Version 1 allocates 3 cells and Version 2 allocates 14 cells',
          ],
          correctIndex: 0,
          explanation:
            'Version 1 always indexes C from 0 to k = 13 (14 cells, leaving C[0..10] unused), whereas Version 2 shifts by l = 11 (`j = A[i] - l`) to use only u - l + 1 = 3 cells!',
        },
      ],
    },
    analysis: {
      bestTime: 'Θ(n + k)',
      avgTime: 'Θ(n + k)',
      worstTime: 'Θ(n + k)',
      extraSpace: 'Θ(n + k) [Array B[1..n] + Counter C[0..k]]',
      tradeOffSummary:
        'Uses auxiliary space C[0..k] and B[1..n] to sort n integers in [0..k] in linear Θ(n + k) time without any element-to-element comparisons.',
      basicOperation: 'Array indexing and increment/decrement across the 4 non-nested loops',
      inputSizeParam: 'n (length of array A), k (maximum key value in A)',
      summationSteps: [
        {
          label: '1. Sum the four sequential for-loops (Slide 24)',
          math: 'T(n, k) = ∑_{i=0}^{k} 1 + ∑_{j=1}^{n} 1 + ∑_{i=1}^{k} 1 + ∑_{j=1}^{n} 1',
          note: 'Init loop (k+1) + Frequency loop (n) + Cumulative loop (k) + Placement loop (n).',
        },
        {
          label: '2. Evaluate total operations',
          math: '= (k + 1) + n + k + n = 2n + 2k + 1 ∈ Θ(n + k)',
          note: 'When k = O(n), running time is linear Θ(n).',
        },
      ],
    },
  },

  // ==========================================================================
  // 2B. DISTRIBUTION COUNTING SORT — VERSION 2 (Levitin / Slides 27–33 & Fall 2025 Q1)
  // ==========================================================================
  {
    id: 'distribution-counting-sort',
    title: 'Distribution Counting Sort — Version 2 (Levitin)',
    shortTitle: 'Distribution Counting (Ver. 2)',
    lectureFile: '02-CPCS 324 - CountingSort.pptx (Slides 27–33) & Fall 2025 MidTerm Q1',
    category: 'input-enhancement',
    categoryLabel: 'Module 1: Input Enhancement',
    indexingRule: '0-based: A[0..n-1], D[0..u-l], S[0..n-1] (Right-to-Left placement)',
    summary:
      '2nd Variant of Distribution Counting Sort (Levitin textbook, Slides 27–33). Sorts elements from a bounded range [l..u] in linear Θ(n) time using 0-based arrays A[0..n-1], S[0..n-1], and range-shifted D[0..u-l], placing elements at S[D[j] - 1].',
    pseudocodeTitle: 'Algorithm: DistributionCountingSort(A[0..n-1], l, u)',
    pseudocodeLines: [
      '// Sorts array of integers/chars from limited range [l..u]',
      'for j ← 0 to u - l do D[j] ← 0        // Initialize frequencies',
      'for i ← 0 to n - 1 do',
      '    D[A[i] - l] ← D[A[i] - l] + 1     // Compute frequencies',
      'for j ← 1 to u - l do',
      '    D[j] ← D[j - 1] + D[j]            // Reuse for distribution',
      'for i ← n - 1 downto 0 do',
      '    j ← A[i] - l',
      '    S[D[j] - 1] ← A[i]',
      '    D[j] ← D[j] - 1',
      'return S',
    ],
    examples: [
      {
        id: 'dcs-slide-31',
        name: 'Slide 31 Example (13, 11, 12, 13, 12, 12)',
        badge: 'Slide Example',
        description: 'Exact numerical example from Lecture 02 Slide 31 (l=11, u=13).',
        inputSummary: 'A = [13, 11, 12, 13, 12, 12]',
        customInputDefaults: { array: '13, 11, 12, 13, 12, 12' },
      },
      {
        id: 'dcs-exam-cfe2025',
        name: 'Fall 2025 CFE Final Exam Q1(a) (15, 12, 15, 11, 12, 11)',
        badge: 'Past Exam',
        description:
          'Official Final Exam problem from Fall 2025 CFE Final Exam Q1(a)! Sorts A = [15, 12, 15, 11, 12, 11] with range [l=11..u=15] (includes unused keys 13 & 14 with frequency 0).',
        inputSummary: 'A = [15, 12, 15, 11, 12, 11] (Range l = 11 .. u = 15)',
        customInputDefaults: { array: '15, 12, 15, 11, 12, 11' },
        examSimulation: {
          examTitle: 'Fall 2025 CFE Final Exam — Question 1(a)',
          marks: '6 Marks',
          questionText:
            'Apply the Distribution Counting Sort algorithm to sort the array A = [15, 12, 15, 11, 12, 11]. Show the Key Values (11 to 15), Frequencies, initial Distribution Values D[0..4], and the step-by-step placement into S[0..5] from i = 5 down to 0.',
          subQuestions: [
            '(a) Identify the range l = 11, u = 15 (keys 11, 12, 13, 14, 15) and compute Frequencies = [2, 2, 0, 0, 2].',
            '(b) Compute cumulative Distribution Values D[0..4] = [2, 4, 4, 4, 6].',
            '(c) Trace i = 5 downto 0 placing A[i] at S[D[j] - 1] and decrementing D[j] to get S = [11, 11, 12, 12, 15, 15].',
          ],
        },
      },
      {
        id: 'dcs-exam-2025',
        name: 'Spring 2021 Q1 & Fall 2025 Q1 MidTerm (b, c, d, c, b, a, a, b)',
        badge: 'Past Exam',
        description: 'Exact question from both Spring 2021 Midterm Q1 and Fall 2025 Midterm Q1!',
        inputSummary: 'A = [b, c, d, c, b, a, a, b] (Range a..d)',
        customInputDefaults: { array: 'b, c, d, c, b, a, a, b' },
        examSimulation: {
          examTitle: 'Spring 2021 MidTerm Q1 & Fall 2025 MidTerm Q1',
          marks: '10 Marks',
          questionText:
            'Sort the elements b, c, d, c, b, a, a, b using distribution counting sort algorithm. Also show the frequency and distribution arrays as well as the sorted array after each iteration.',
          subQuestions: [
            '(a) Compute frequencies for {a, b, c, d}: [2, 3, 2, 1] and cumulative distribution D = [2, 5, 7, 8].',
            '(b) Trace each iteration i = 7 downto 0 showing the updated D array and S[0..7] placement.',
          ],
        },
      },
      {
        id: 'dcs-exam-2020-formb',
        name: 'Fall 2020 MidTerm Q3 Form B (12, 13, 14, 13, 12, 11, 11, 12)',
        badge: 'Past Exam',
        description:
          'Exact 4-point tracing question from Fall 2020 Midterm Exam Q3 Form B (l = 11, u = 14)!',
        inputSummary: 'A = [12, 13, 14, 13, 12, 11, 11, 12]',
        customInputDefaults: { array: '12, 13, 14, 13, 12, 11, 11, 12' },
        examSimulation: {
          examTitle: 'Fall 2020 MidTerm Exam (Form B) — Question 3',
          marks: '4 Marks',
          questionText:
            'Trace Distribution Counting Sort on the integer array A = [12, 13, 14, 13, 12, 11, 11, 12] with range l = 11 to u = 14.',
          subQuestions: [
            '(a) Compute frequencies for keys 11, 12, 13, 14 → [2, 3, 2, 1] and cumulative D = [2, 5, 7, 8].',
            '(b) Fill the step-by-step placement table for i = 7 downto 0.',
          ],
        },
      },
      {
        id: 'dcs-slide-32',
        name: 'Winter 2023 MidTerm Q1 & Slide 32 (7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5)',
        badge: 'Past Exam',
        slideExerciseLabel: 'Slide Exercise: Lecture 02 (Slide 32)',
        description: 'Exact 10-point tracing question from Winter 2023 Midterm Exam Q1 (and Lecture 02 Slide 32).',
        inputSummary: 'A = [7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5]',
        customInputDefaults: { array: '7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5' },
        examSimulation: {
          examTitle: 'Winter 2023 MidTerm Exam — Question 1 (Levitin Version & Slide 32 Exercise)',
          slideExerciseSource: 'Lecture 02, Slide 32',
          marks: '10 Marks',
          questionText:
            'Sort the 15-element array A = [7, 3, 6, 7, 7, 3, 2, 5, 1, 5, 9, 3, 1, 4, 5] (range l = 1 to u = 9) using Distribution Counting Sort.',
          subQuestions: [
            '(a) Compute frequencies and cumulative distribution D[0..8] for keys 1..9.',
            '(b) Trace the right-to-left placement into S[0..14].',
          ],
        },
      },
    ],
    customFields: [
      {
        key: 'array',
        label: 'Input Array A[0..n-1] (characters or integers in a bounded range)',
        placeholder: 'b, c, d, c, b, a, a, b',
        helpText: 'Enter comma-separated letters (e.g. b, c, d, a) or integers (e.g. 13, 11, 12, 13, 12, 12).',
      },
    ],
    designParadigmName: 'Input Enhancement (Frequency & Cumulative Distribution Tables)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'Step 1: Count Key Frequencies',
        subtitle: 'Map Domain [l..u] to 0-Based Bucket Index j = A[i] - l',
        content: [
          'When keys belong to a known small range [l..u] with duplicates, we count how many times each value occurs.',
          'Store frequencies in D[0..u-l] where index j = A[i] - l.',
        ],
        formulaBox: 'Frequency[j] = number of occurrences of (l + j) in A[0..n-1]',
      },
      {
        stepNumber: 2,
        title: 'Step 2: Compute Cumulative Distribution D[j]',
        subtitle: 'Find the Last 1-Based Position for Each Distinct Key',
        content: [
          'By computing prefix sums D[j] = D[j-1] + D[j], each entry D[j] tells us how many elements are ≤ (l + j).',
          'Therefore, D[j] - 1 is the exact 0-based index of the LAST slot in S[0..n-1] where key (l + j) should be placed!',
        ],
        formulaBox: 'D[j] = D[j - 1] + Frequency[j]  for j = 1 .. (u - l)',
      },
      {
        stepNumber: 3,
        title: 'Step 3: Right-to-Left Scan & Decrement',
        subtitle: 'Preserving Stability for Records with Duplicate Keys',
        content: [
          'Process input array A from right to left (i = n-1 down to 0).',
          'For each A[i], compute bucket j = A[i] - l, place A[i] into S[D[j] - 1], and decrement D[j] ← D[j] - 1 so the next duplicate of the same key goes one slot to the left.',
        ],
      },
    ],
    designChallenge: {
      scenarioTitle: 'Fall 2025 MidTerm Q1 Design Check: Distribution Array Mechanics',
      problemStatement:
        'Given A = [b, c, d, c, b, a, a, b] with frequencies a:2, b:3, c:2, d:1 and initial Distribution array D = [2, 5, 7, 8]:',
      questions: [
        {
          prompt: 'In the first iteration of the placement loop (i = 7, A[7] = b), where is b placed and what becomes of D?',
          options: [
            'Placed at S[5 - 1] = S[4], and D becomes [2, 4, 7, 8]',
            'Placed at S[5] = S[5], and D becomes [2, 4, 7, 8]',
            'Placed at S[2 - 1] = S[1], and D becomes [1, 5, 7, 8]',
          ],
          correctIndex: 0,
          explanation:
            'Key b corresponds to j = 1 where D[1] = 5. We place b at S[D[1] - 1] = S[4] and decrement D[1] from 5 to 4.',
        },
        {
          prompt: 'Why is the final placement loop executed from i = n - 1 downto 0 (right-to-left)?',
          options: [
            'Because D[j] points to the LAST position for key j and decrements leftward, making the sort stable',
            'Because arrays in pseudocode cannot be read left-to-right',
            'To reduce time complexity from O(n²) to O(n log n)',
          ],
          correctIndex: 0,
          explanation:
            'Since D[j] starts at the rightmost index of bucket j and decrements, scanning A from right-to-left places the rightmost occurrence of a duplicate key into the rightmost slot of its bucket—preserving relative order (stability).',
        },
      ],
    },
    analysis: {
      bestTime: 'Θ(n + (u - l)) = Θ(n)',
      avgTime: 'Θ(n + (u - l)) = Θ(n)',
      worstTime: 'Θ(n + (u - l)) = Θ(n)',
      extraSpace: 'Θ(n + (u - l)) [D[0..u-l] + S[0..n-1]]',
      tradeOffSummary:
        'Beats the Ω(n log n) comparison-sort lower bound by trading O(n + u - l) extra space for direct index calculation without key-to-key comparisons!',
      basicOperation: 'Array indexing & increment/decrement inside the four sequential for-loops',
      inputSizeParam: 'n (number of elements), u - l + 1 (range of key values)',
      summationSteps: [
        {
          label: '1. Sum the four sequential (non-nested) for-loops',
          math: 'T(n) = ∑_{j=0}^{u-l} 1 + ∑_{i=0}^{n-1} 1 + ∑_{j=1}^{u-l} 1 + ∑_{i=0}^{n-1} 1',
          note: 'Loop 1 (init D), Loop 2 (frequencies), Loop 3 (distribution), Loop 4 (placement).',
        },
        {
          label: '2. Evaluate each summation',
          math: '= (u - l + 1) + n + (u - l) + n = 2n + 2(u - l) + 1',
          note: 'Each loop runs a linear number of times.',
        },
        {
          label: '3. Assuming range (u - l) is bounded / constant relative to n',
          math: 'T(n) ∈ Θ(n)',
          note: 'Linear running time—faster than QuickSort/MergeSort when range [l..u] is small!',
        },
      ],
    },
  },

  // ==========================================================================
  // 3. BRUTE FORCE STRING MATCHING
  // ==========================================================================
  {
    id: 'brute-force-sm',
    title: 'Brute Force String Matching',
    shortTitle: 'Brute Force String Match',
    lectureFile: '03-CPCS 324 - SM-BruteForce.pptx',
    category: 'input-enhancement',
    categoryLabel: 'Module 1: Input Enhancement',
    indexingRule: '0-based: T[0..n-1], P[0..m-1], last alignment i = n - m',
    syllabusInfo: {
      status: 'excluded',
      badgeLabel: 'EXCLUDED FROM FINAL',
      excludedSlides: 'Entire Lecture 03 (Brute Force String Matching — excluded from Final Exam)',
      requiredScope: 'Not included in the Final Exam',
      reason: 'Excluded from the Final Exam per Instructor announcement.',
      affectedExams: [
        'Fall 2025 CFE Final Exam Q6 (Matching term: Brute Force String Matching — EXCLUDED from Final)',
      ],
    },
    summary:
      'Baseline string matching algorithm (zero preprocessing space). Aligns P[0..m-1] with T[0..n-1], compares left-to-right, and shifts by exactly 1 position on any mismatch.',
    pseudocodeTitle: 'Algorithm: BruteForceStringMatch(T[0..n-1], P[0..m-1])',
    pseudocodeLines: [
      '// Searches for pattern P in text T (left-to-right comparison)',
      'for i ← 0 to n - m do',
      '    j ← 0',
      '    while j < m and P[j] = T[i + j] do',
      '        j ← j + 1',
      '    if j = m then return i',
      'return -1',
    ],
    examples: [
      {
        id: 'bf-slide-7',
        name: 'Slide 7 Binary String ("10010101101001100101111010", "001011")',
        badge: 'Slide Example',
        description: 'Binary pattern example from Lecture 03 Slide 7 (shows repeated partial matches).',
        inputSummary: 'T = "10010101101001100101111010", P = "001011"',
        customInputDefaults: { text: '10010101101001100101111010', pattern: '001011' },
      },
      {
        id: 'bf-slide-14',
        name: 'Slide 14 Example ("NOBODY_NOTICED_HIM", Pattern "NOT")',
        badge: 'Slide Example',
        description: 'Exact trace from Lecture 03 Slides 14–28.',
        inputSummary: 'T = "NOBODY_NOTICED_HIM", P = "NOT"',
        customInputDefaults: { text: 'NOBODY_NOTICED_HIM', pattern: 'NOT' },
      },
      {
        id: 'bf-slide-ex-36-binary',
        name: 'Slide Exercise: Lecture 03 (Slide 36) — Binary Pattern "10010"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 03 (Slide 36)',
        description: 'Student exercise from Lecture 03 Slide 36: Trace Brute-Force String Matching on binary T and P.',
        inputSummary: 'T = "01011001100101011001", P = "10010"',
        customInputDefaults: { text: '01011001100101011001', pattern: '10010' },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 03 (Slide 36)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 03, Slide 36',
          marks: 'Slide Exercise',
          questionText: 'Apply the Brute-Force String Matching algorithm to find pattern P = "10010" in text T = "01011001100101011001". Count total character comparisons and state the index of the first match.',
        },
      },
      {
        id: 'bf-slide-ex-36-happy',
        name: 'Slide Exercise: Lecture 03 (Slide 36) — Pattern "HAPPY"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 03 (Slide 36)',
        description: 'Student exercise from Lecture 03 Slide 36: Trace Brute-Force String Matching for P = "HAPPY".',
        inputSummary: 'T = "HAPPY_HAPPIEST_HAPPY", P = "HAPPY"',
        customInputDefaults: { text: 'HAPPY_HAPPIEST_HAPPY', pattern: 'HAPPY' },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 03 (Slide 36)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 03, Slide 36',
          marks: 'Slide Exercise',
          questionText: 'Apply the Brute-Force String Matching algorithm to find pattern P = "HAPPY" in text T = "HAPPY_HAPPIEST_HAPPY".',
        },
      },
      {
        id: 'bf-worst',
        name: 'Worst-Case Θ(nm) Input ("AAAAAAAAAAAAB", "AAAB")',
        badge: 'Edge Case',
        description: 'Forces all m comparisons on every single alignment i = 0..n-m.',
        inputSummary: 'T = "AAAAAAAAAAAAB", P = "AAAB"',
        customInputDefaults: { text: 'AAAAAAAAAAAAB', pattern: 'AAAB' },
      },
    ],
    customFields: [
      {
        key: 'text',
        label: 'Text T[0..n-1]',
        placeholder: 'NOBODY_NOTICED_HIM',
        helpText: 'Enter text string T of length n.',
      },
      {
        key: 'pattern',
        label: 'Pattern P[0..m-1]',
        placeholder: 'NOT',
        helpText: 'Enter pattern P of length m (m ≤ n).',
      },
    ],
    designParadigmName: 'Brute Force Baseline (Why We Need Input Enhancement)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'Alignment & Boundary Analysis',
        subtitle: 'Why Outer Loop Stops at i = n - m',
        content: [
          'Text T is indexed 0 to n-1 and Pattern P is indexed 0 to m-1.',
          'The last valid starting index in T where a pattern of length m can still fit is n - m (Lecture 03 Slide 11: if n = 8 and m = 3, last position is 8 - 3 = 5).',
        ],
        formulaBox: 'Valid alignment range: 0 ≤ i ≤ n - m (Total n - m + 1 alignments)',
      },
      {
        stepNumber: 2,
        title: 'Left-to-Right Character Comparison',
        subtitle: 'Shifting by 1 on Mismatch',
        content: [
          'At alignment i, inner index j scans from 0 to m-1 comparing P[j] with T[i + j].',
          'If a mismatch occurs, Brute Force discards all knowledge of characters already inspected and shifts P by only 1 position (i ← i + 1).',
          'This motivates Horspool and Boyer-Moore: by preprocessing P into a Shift Table and comparing right-to-left, we can jump up to m positions at once!',
        ],
      },
    ],
    designChallenge: {
      scenarioTitle: 'Lecture 03 Slide 30 Exercise: Finding ALL Occurrences of Pattern P',
      problemStatement:
        'Standard BruteForceStringMatch stops and returns i as soon as the first match (j = m) is found. How should you modify it to find ALL indices of multiple occurrences of P in T?',
      questions: [
        {
          prompt: 'What change inside the outer loop allows finding all occurrences of P in T?',
          options: [
            'Instead of "if j = m return i", append i to a result list and let the outer loop continue up to n - m',
            'Change outer loop bound from n - m to n - 1',
            'Start inner loop at j = 1 instead of j = 0',
          ],
          correctIndex: 0,
          explanation:
            'Recording index i (or printing i) when j = m instead of returning early allows the outer loop to test all remaining alignments up to n - m.',
        },
      ],
    },
    analysis: {
      bestTime: 'Ω(m) [First alignment matches immediately]',
      avgTime: 'Θ(n) [On random natural-language text]',
      worstTime: 'Θ(nm) [m(n - m + 1) character comparisons]',
      extraSpace: 'Θ(1) [Zero auxiliary tables]',
      tradeOffSummary:
        'Uses O(1) extra space, but suffers up to m(n - m + 1) ∈ Θ(nm) comparisons in the worst case because it shifts by only 1.',
      basicOperation: 'Character comparison (P[j] = T[i + j])',
      inputSizeParam: 'n (length of text T), m (length of pattern P)',
      summationSteps: [
        {
          label: '1. Formulate worst-case nested summation',
          math: 'C_{worst}(n, m) = ∑_{i=0}^{n-m} ∑_{j=0}^{m-1} 1',
          note: 'Outer loop runs from 0 to n - m; inner while loop runs m times (0 to m - 1) in worst case.',
        },
        {
          label: '2. Solve inner summation',
          math: '= ∑_{i=0}^{n-m} [ (m - 1) - 0 + 1 ] = ∑_{i=0}^{n-m} m',
          note: 'Each alignment performs m comparisons.',
        },
        {
          label: '3. Solve outer summation',
          math: '= m · [ (n - m) - 0 + 1 ] = m(n - m + 1) ∈ Θ(nm)',
          note: 'Matches exact formula on Lecture 03 Slide 33.',
        },
      ],
    },
    slideTextExercises: [
      {
        id: 'bf-slide-30-all-occurrences',
        sourceLabel: 'Slide Exercise: Lecture 03 (Slide 30)',
        question:
          'Exercise: How can the BruteForceStringMatch algorithm be modified to find ALL occurrences of pattern P in text T instead of stopping at the first match?',
        codeBlock:
          'ALGORITHM BruteForceStringMatchAll(T[0..n-1], P[0..m-1])\n' +
          '    for i ← 0 to n - m do\n' +
          '        j ← 0\n' +
          '        while j < m and P[j] = T[i + j] do\n' +
          '            j ← j + 1\n' +
          '        if j = m then\n' +
          '            record/print i   // instead of returning i immediately',
        answerSteps: [
          '1. Initialize a result list L (or print i inside the loop) instead of returning i upon the first match.',
          '2. When j = m, record starting index i in L and let the outer loop continue incrementing i up to n - m.',
          '3. After the outer loop finishes, return L (or return -1 / empty list if L is empty).',
        ],
        finalAnswer: 'Replace `return i` inside `if j = m` with recording `i` and continuing `i ← i + 1` until `n - m` (worst-case still Θ(nm)).',
      },
    ],
  },

  // ==========================================================================
  // 4. HORSPOOL'S ALGORITHM
  // ==========================================================================
  {
    id: 'horspool',
    title: 'Horspool’s String Matching Algorithm',
    shortTitle: 'Horspool’s Algorithm',
    lectureFile: '04-CPCS 324 - SM-Horspool.pptx & Fall 2020/2025 MidTerm Q2',
    category: 'input-enhancement',
    categoryLabel: 'Module 1: Input Enhancement',
    indexingRule: '0-based: P[0..m-1], T[0..n-1], i starts at m-1, shift uses T[i]',
    summary:
      'Simplifies Boyer-Moore using a single preprocessed Shift Table t(c). Compares pattern right-to-left; on any mismatch, shifts by t(T[i]) where T[i] is the text character aligned with the LAST character of the pattern.',
    pseudocodeTitle: 'Algorithm: HorspoolMatching(P[0..m-1], T[0..n-1])',
    pseudocodeLines: [
      'ShiftTable(P[0..m-1])              // Generate Table[c] of shifts',
      'i ← m - 1                          // Position of pattern’s right end',
      'while i ≤ n - 1 do',
      '    k ← 0                          // Number of matched characters',
      '    while k ≤ m - 1 and P[m - 1 - k] = T[i - k] do',
      '        k ← k + 1',
      '    if k = m then',
      '        return i - m + 1           // Match found at index i - m + 1',
      '    else',
      '        i ← i + Table[T[i]]        // Shift by char aligned with P[m-1]',
      'return -1',
    ],
    secondaryPseudocodeTitle: 'Algorithm: ShiftTable(P[0..m-1])',
    secondaryPseudocodeLines: [
      'for i ← 0 to size - 1 do Table[i] ← m',
      'for j ← 0 to m - 2 do Table[P[j]] ← m - 1 - j',
      'return Table',
    ],
    examples: [
      {
        id: 'hp-slide-barber',
        name: 'Slide 43 Example ("BARBER" in "JIM_SAW_ME_IN_A_BARBERSHOP")',
        badge: 'Slide Example',
        description: 'Classic textbook & Lecture 04 Slides 23–63 trace.',
        inputSummary: 'P = "BARBER", T = "JIM_SAW_ME_IN_A_BARBERSHOP"',
        customInputDefaults: {
          text: 'JIM_SAW_ME_IN_A_BARBERSHOP',
          pattern: 'BARBER',
        },
      },
      {
        id: 'hp-slide-ex-66-binary',
        name: 'Slide Exercise: Lecture 04 (Slide 66) — Binary "00001"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 04 (Slide 66)',
        description: 'Student exercise from Lecture 04 Slide 66: Build ShiftTable and apply Horspool on binary string T = "000010001010001".',
        inputSummary: 'P = "00001", T = "000010001010001"',
        customInputDefaults: {
          text: '000010001010001',
          pattern: '00001',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 04 (Slide 66)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 04, Slide 66',
          marks: 'Slide Exercise',
          questionText: 'Apply Horspool\'s algorithm to search for pattern P = "00001" in text T = "000010001010001". Build the ShiftTable t(c) and count total character comparisons.',
        },
      },
      {
        id: 'hp-slide-ex-66-happy',
        name: 'Slide Exercise: Lecture 04 (Slide 66) — Pattern "HAPPY"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 04 (Slide 66)',
        description: 'Student exercise from Lecture 04 Slide 66: Build ShiftTable for "HAPPY" (t(H)=4, t(A)=3, t(P)=1, t(Y)=5, Others=5) and search.',
        inputSummary: 'P = "HAPPY", T = "HAPPY_HAPPIEST_HAPPY"',
        customInputDefaults: {
          text: 'HAPPY_HAPPIEST_HAPPY',
          pattern: 'HAPPY',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 04 (Slide 66)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 04, Slide 66',
          marks: 'Slide Exercise',
          questionText: 'Apply Horspool\'s algorithm to construct the shift table for P = "HAPPY" and search in T = "HAPPY_HAPPIEST_HAPPY".',
        },
      },
      {
        id: 'hp-slide-ex-67-bananas',
        name: 'Slide Exercise: Lecture 04 (Slide 67) — "BANANA" in "BANANAS_IN_BAHAMAS"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 04 (Slide 67)',
        description: 'Student exercise from Lecture 04 Slide 67: Search for "BANANA" in "BANANAS_IN_BAHAMAS".',
        inputSummary: 'P = "BANANA", T = "BANANAS_IN_BAHAMAS"',
        customInputDefaults: {
          text: 'BANANAS_IN_BAHAMAS',
          pattern: 'BANANA',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 04 (Slide 67)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 04, Slide 67',
          marks: 'Slide Exercise',
          questionText: 'Apply Horspool\'s algorithm to search for P = "BANANA" in T = "BANANAS_IN_BAHAMAS". Show the ShiftTable and all alignments.',
        },
      },
      {
        id: 'hp-exam-fall2025-final',
        name: 'Fall 2025 Final Exam Q1(b) ("BAOBAB" in "BARD_LOVED_BAOBAB_BANANAS")',
        badge: 'Past Exam',
        description:
          'Official Final Exam problem from Fall 2025 Final Exam Q1(b) (and Slide 67)! Construct the shift table for P = "BAOBAB" and trace Horspool’s algorithm step by step.',
        inputSummary: 'P = "BAOBAB", T = "BARD_LOVED_BAOBAB_BANANAS"',
        customInputDefaults: {
          text: 'BARD_LOVED_BAOBAB_BANANAS',
          pattern: 'BAOBAB',
        },
        examSimulation: {
          examTitle: 'Fall 2025 Final Exam — Question 1(b)',
          marks: '6 Marks',
          questionText:
            "Given:\nPattern: BAOBAB\nText: BARD LOVED BAOBAB BANANAS\n(a) Construct the shift table for the pattern using Horspool's algorithm. (2 pts)\n(b) Demonstrate step-by-step how Horspool's algorithm searches for the pattern in the given text, clearly showing shift decisions. (6 pts)\n(c) Briefly analyze why input enhancement improves efficiency compared to the brute-force string matching algorithm. (1 pt)",
        },
      },
      {
        id: 'hp-exam-winter2023-makeup',
        name: 'Winter 2023 MakeUp Final Q1 ("TCCTATTCTT" in DNA Strand)',
        badge: 'Past Exam',
        description:
          'Official 10-point Final Exam problem from Winter 2023 Make-Up Final Exam Q1! Search for P = "TCCTATTCTT" (m = 10) in T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT".',
        inputSummary: 'P = "TCCTATTCTT", T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT"',
        customInputDefaults: {
          text: 'TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT',
          pattern: 'TCCTATTCTT',
        },
        examSimulation: {
          examTitle: 'Winter 2023 Make-Up Final Exam — Question 1(a)',
          marks: '10 Marks',
          questionText:
            'Consider the DNA text string T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT" and pattern P = "TCCTATTCTT" over alphabet Σ = {A, C, G, T}. Construct the Horspool shift table and trace all alignments until P is found.',
        },
      },
      {
        id: 'hp-exam-gcagag',
        name: 'Fall 2020 & Fall 2025 MidTerm Q2 ("GCAGAG" in DNA Text)',
        badge: 'Past Exam',
        description: 'Exact 15-point exam question from both Fall 2020 Q2 and Fall 2025 Q2!',
        inputSummary: 'P = "GCAGAG", T = "GCATCGTAGAGAGTATACGCAGAG"',
        customInputDefaults: {
          text: 'GCATCGTAGAGAGTATACGCAGAG',
          pattern: 'GCAGAG',
        },
        examSimulation: {
          examTitle: 'Fall 2020 MidTerm Q2 & Fall 2025 MidTerm Q2',
          marks: '15 Pts',
          questionText:
            'Question No. 02 (String Matching – 15 Pts): Using Horspool algorithm, construct shift table for the pattern G C A G A G and then search this pattern in the text\n\nG C A T C G T A G A G A G T A T A C G C A G A G\n\nNote: At every step, clearly show the shift, you apply, calculated from shift table.',
        },
      },
      {
        id: 'hp-exam-summer2018',
        name: 'Summer 2018 Final Q1 ("GBAGAGAG" in DNA Text)',
        badge: 'Past Exam',
        description:
          'Official 5-point exam problem from Summer 2018 Final Exam Q1! Shift table t(A)=1, t(G)=2, t(B)=6, other=8 with unmatched search.',
        inputSummary: 'P = "GBAGAGAG", T = "GCATCGCAGAGAGTATACAGTACG"',
        customInputDefaults: {
          text: 'GCATCGCAGAGAGTATACAGTACG',
          pattern: 'GBAGAGAG',
        },
        examSimulation: {
          examTitle: 'Summer 2018 Final Exam — Question 1',
          marks: '5 Marks',
          questionText:
            'Construct the Horspool shift table for pattern P = "GBAGAGAG" (m = 8) and trace its search in text T = "GCATCGCAGAGAGTATACAGTACG".',
          subQuestions: [
            '(a) Compute t(A) = 1, t(G) = 2, t(B) = 6, t(Other) = 8.',
            '(b) Trace all alignments and determine whether P occurs in T.',
          ],
        },
      },
    ],
    customFields: [
      {
        key: 'text',
        label: 'Text T[0..n-1]',
        placeholder: 'GCATCGTAGAGAGTATACGCAGAG',
        helpText: 'Enter text string T.',
      },
      {
        key: 'pattern',
        label: 'Pattern P[0..m-1]',
        placeholder: 'GCAGAG',
        helpText: 'Enter pattern string P to construct t(c) and trace.',
      },
    ],
    designParadigmName: 'Input Enhancement (Horspool Shift Table Preprocessing)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'The 4 Shift Scenarios (Why We Exclude P[m-1])',
        subtitle: 'Lecture 04 Slides 10–21',
        content: [
          'Let c = T[i] be the text character currently aligned with the LAST character of the pattern P[m-1].',
          'Case I: c does not appear in P at all → shift by full length m.',
          'Case II: c appears in the first m-1 characters P[0..m-2] (and not at P[m-1]) → align rightmost occurrence of c in P[0..m-2] with T[i].',
          'Case III: c is P[m-1] and does NOT appear in P[0..m-2] → shift by full length m.',
          'Case IV: c is P[m-1] AND also appears in P[0..m-2] → align rightmost occurrence in P[0..m-2] with T[i].',
        ],
        formulaBox:
          't(c) = m if c is not among first m - 1 characters of P; else m - 1 - j (where j is rightmost index of c in P[0..m-2])',
      },
      {
        stepNumber: 2,
        title: 'Crucial Exam Rule: Always Look Up T[i]!',
        subtitle: 'Avoiding the #1 Student Exam Mistake',
        content: [
          'Even if k > 0 characters matched from right-to-left before a mismatch at T[i - k], Horspool’s algorithm ALWAYS looks up Table[T[i]]—the character aligned with the LAST character of the pattern, NOT the mismatched character T[i - k]!',
        ],
        codeSnippet: 'for j ← 0 to m - 2 do\n    Table[P[j]] ← m - 1 - j',
      },
    ],
    designChallenge: {
      scenarioTitle: 'Fall 2025 MidTerm Q2 Check: Shift Table for P = "GCAGAG"',
      problemStatement:
        'Construct the Horspool shift table t(c) for pattern P = "GCAGAG" (length m = 6, indices 0..5). Remember the loop runs for j = 0 to m - 2 (indices 0..4: G, C, A, G, A).',
      questions: [
        {
          prompt: 'What are the exact shift values t(A), t(C), t(G), and t(Other) for P = "GCAGAG"?',
          options: [
            't(A) = 1, t(C) = 4, t(G) = 2, t(Other) = 6',
            't(A) = 1, t(C) = 4, t(G) = 0, t(Other) = 6',
            't(A) = 3, t(C) = 4, t(G) = 5, t(Other) = 6',
          ],
          correctIndex: 0,
          explanation:
            'In P[0..4] = "GCAGA": rightmost A is at j=4 (6-1-4 = 1); rightmost C is at j=1 (6-1-1 = 4); rightmost G in P[0..4] is at j=3 (6-1-3 = 2, ignoring P[5]). All other chars get m = 6.',
        },
      ],
    },
    analysis: {
      bestTime: 'Ω(n / m) [Shifts by m on every first comparison]',
      avgTime: 'Θ(n) [Sublinear on random text]',
      worstTime: 'Θ(nm) [m(n - m + 1) when shifting by 1 repeatedly]',
      extraSpace: 'Θ(|Σ|) [Shift table of alphabet size]',
      tradeOffSummary:
        'Stores a single Shift Table of size |Σ| (alphabet size) to achieve Θ(n) average time and Ω(n/m) best case, vastly outperforming Brute Force in practice.',
      basicOperation: 'Character comparison (P[m - 1 - k] = T[i - k])',
      inputSizeParam: 'n (text length), m (pattern length)',
      summationSteps: [
        {
          label: '1. Preprocessing Shift Table loop',
          math: 'T_{pre}(m) = ∑_{i=0}^{|Σ|-1} 1 + ∑_{j=0}^{m-2} 1 = |Σ| + (m - 1) ∈ Θ(m + |Σ|)',
          note: 'Initializes alphabet table and scans first m - 1 pattern characters.',
        },
        {
          label: '2. Worst-case search loop summation (Lecture 04 Slide 64)',
          math: 'C_{worst}(n, m) = ∑_{i=m-1}^{n-1} ∑_{k=0}^{m-1} 1 = ∑_{i=m-1}^{n-1} m',
          note: 'Outer while runs from i = m-1 to n-1; inner while runs k = 0 to m-1 (m times).',
        },
        {
          label: '3. Solve outer summation',
          math: '= m · [ (n - 1) - (m - 1) + 1 ] = m(n - m + 1) ∈ Θ(nm)',
          note: 'Matches exact algebraic derivation on Lecture 04 Slide 64.',
        },
      ],
    },
  },

  // ==========================================================================
  // 5. BOYER-MOORE ALGORITHM
  // ==========================================================================
  {
    id: 'boyer-moore',
    title: 'Boyer-Moore String Matching Algorithm',
    shortTitle: 'Boyer-Moore Algorithm',
    lectureFile: '05-CPCS 324 - SM-BoyerMoore.pptx & Fall 2025 MidTerm Q3',
    category: 'input-enhancement',
    categoryLabel: 'Module 1: Input Enhancement',
    indexingRule: '0-based: P[0..m-1], k = 1..m-1 matched suffix, d = max(d₁, d₂)',
    summary:
      'Uses TWO preprocessed tables: Bad-Symbol Shift Table t₁(c) and Good-Suffix Shift Table d₂(k). When k > 0 characters match from right-to-left, shifts by d = max(d₁, d₂) where d₁ = max(t₁(c) - k, 1).',
    pseudocodeTitle: 'Algorithm: BoyerMooreMatching(P[0..m-1], T[0..n-1])',
    pseudocodeLines: [
      'Construct Bad-Symbol Table t₁(c) and Good-Suffix Table d₂(k)',
      'i ← m - 1',
      'while i ≤ n - 1 do',
      '    k ← 0',
      '    while k ≤ m - 1 and P[m - 1 - k] = T[i - k] do',
      '        k ← k + 1',
      '    if k = m then return i - m + 1',
      '    c ← T[i - k]                   // MISMATCHED character in Text',
      '    d₁ ← max(t₁(c) - k, 1)         // Bad-symbol shift',
      '    if k = 0 then d ← d₁',
      '    else d ← max(d₁, d₂(k))        // Combine with Good-suffix shift',
      '    i ← i + d',
      'return -1',
    ],
    examples: [
      {
        id: 'bm-slide-abcbab',
        name: 'Slide 36 Good-Suffix Example (Pattern "ABCBAB")',
        badge: 'Slide Example',
        description: 'Good-suffix table construction example from Lecture 05 Slide 36.',
        inputSummary: 'P = "ABCBAB", T = "CBABCBABCBAB"',
        customInputDefaults: {
          text: 'CBABCBABCBAB',
          pattern: 'ABCBAB',
        },
      },
      {
        id: 'bm-slide-ex-65-binary',
        name: 'Slide Exercise: Lecture 05 (Slide 65) — Binary "10010"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 05 (Slide 65)',
        description: 'Student exercise from Lecture 05 Slide 65: Build t1(c) and d2(k) tables and run Boyer-Moore for binary P = "10010".',
        inputSummary: 'T = "01011001100101011001", P = "10010"',
        customInputDefaults: {
          text: '01011001100101011001',
          pattern: '10010',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 05 (Slide 65)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 05, Slide 65',
          marks: 'Slide Exercise',
          questionText: 'Apply Boyer-Moore algorithm to search for P = "10010" in T = "01011001100101011001". Show both the Bad-Symbol table t1(c) and Good-Suffix table d2(k), then trace.',
        },
      },
      {
        id: 'bm-slide-ex-65-happy',
        name: 'Slide Exercise: Lecture 05 (Slide 65) — Pattern "HAPPY"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 05 (Slide 65)',
        description: 'Student exercise from Lecture 05 Slide 65: Apply Boyer-Moore for P = "HAPPY".',
        inputSummary: 'T = "HAPPY_HAPPIEST_HAPPY", P = "HAPPY"',
        customInputDefaults: {
          text: 'HAPPY_HAPPIEST_HAPPY',
          pattern: 'HAPPY',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 05 (Slide 65)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 05, Slide 65',
          marks: 'Slide Exercise',
          questionText: 'Apply Boyer-Moore algorithm to construct Bad-Symbol & Good-Suffix tables for P = "HAPPY" and trace in T = "HAPPY_HAPPIEST_HAPPY".',
        },
      },
      {
        id: 'bm-slide-ex-65-bananas1',
        name: 'Slide Exercise: Lecture 05 (Slide 65) — "BANANA" in "BANANAS_IN_BAHAMAS"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 05 (Slide 65)',
        description: 'Student exercise from Lecture 05 Slide 65: Trace Boyer-Moore for P = "BANANA" in "BANANAS_IN_BAHAMAS".',
        inputSummary: 'T = "BANANAS_IN_BAHAMAS", P = "BANANA"',
        customInputDefaults: {
          text: 'BANANAS_IN_BAHAMAS',
          pattern: 'BANANA',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 05 (Slide 65)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 05, Slide 65',
          marks: 'Slide Exercise',
          questionText: 'Apply Boyer-Moore algorithm to search for P = "BANANA" in T = "BANANAS_IN_BAHAMAS". Show t1(c), d2(k), and each shift step.',
        },
      },
      {
        id: 'bm-slide-ex-66-bananas2',
        name: 'Slide Exercise: Lecture 05 (Slide 66) — "AT_THAT" in "WHICH_FINALLY_HALTS.__AT_THAT_POINT"',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 05 (Slide 66)',
        description: 'Student exercise from Lecture 05 Slide 66 (Boyer-Moore textbook/slide practice).',
        inputSummary: 'T = "WHICH_FINALLY_HALTS.__AT_THAT_POINT", P = "AT_THAT"',
        customInputDefaults: {
          text: 'WHICH_FINALLY_HALTS.__AT_THAT_POINT',
          pattern: 'AT_THAT',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 05 (Slide 66)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 05, Slide 66',
          marks: 'Slide Exercise',
          questionText: 'Apply Boyer-Moore algorithm to search for P = "AT_THAT" in T = "WHICH_FINALLY_HALTS.__AT_THAT_POINT".',
        },
      },
      {
        id: 'bm-exam-thisterm-mid-q2',
        name: 'This Term MidTerm Exam Q2 (Binary: P = "01010", T = "01011000100110110101010100")',
        badge: 'Past Exam',
        description:
          'Exact 15-mark Binary Boyer-Moore question from this semester’s Midterm Exam Q2.',
        inputSummary: 'P = "01010", T = "01011000100110110101010100"',
        customInputDefaults: {
          text: '01011000100110110101010100',
          pattern: '01010',
        },
        examSimulation: {
          examTitle: 'This Term MidTerm Exam — Question 2 (String Matching)',
          examType: 'Midterm',
          marks: '15 Marks',
          questionText:
            'Using Boyer-Moore algorithm, construct bad-symbol table for Pattern: 01010 and then search this pattern in text: 01011000100110110101010100.\nNote: At every step, clearly show the shift you apply, calculated from bad-symbol table (to be filled by you) and/or good-suffix table.',
        },
      },
      {
        id: 'bm-exam-fall2025-final',
        name: 'Fall 2025 Final Exam Q1(a) & Slide 42 ("BAOBAB" in "BESS_KNEW_ABOUT_BAOBABS")',
        badge: 'Past Exam',
        description:
          'Official Final Exam problem from Fall 2025 Final Exam Q1(a) (and Lecture 05 Slides 42–62)! Construct both Bad-Symbol table t₁(c) and Good-Suffix table d₂(k) for "BAOBAB" and trace d = max(d₁, d₂).',
        inputSummary: 'P = "BAOBAB", T = "BESS_KNEW_ABOUT_BAOBABS"',
        customInputDefaults: {
          text: 'BESS_KNEW_ABOUT_BAOBABS',
          pattern: 'BAOBAB',
        },
        examSimulation: {
          examTitle: 'Fall 2025 Final Exam — Question 1(a)',
          marks: '6 Marks',
          questionText:
            'For the pattern P = "BAOBAB" and text T = "BESS_KNEW_ABOUT_BAOBABS", construct the Bad-Symbol Shift Table t₁(c) and the Good-Suffix Shift Table d₂(k) for k = 1..5, then trace Boyer-Moore string matching.',
          subQuestions: [
            '(a) Bad-symbol table t₁(c) for "BAOBAB": t₁(A) = 1, t₁(B) = 2, t₁(O) = 3, t₁(Other) = 6.',
            '(b) Good-suffix table d₂(k) for "BAOBAB": k=1 ("B") → d₂=2; k=2 ("AB") → d₂=5; k=3 ("BAB") → d₂=5; k=4 ("OBAB") → d₂=5; k=5 ("AOBAB") → d₂=5.',
            '(c) Trace alignments using d = d₁ (when k=0) and d = max(d₁, d₂(k)) (when k > 0).',
          ],
        },
      },
      {
        id: 'bm-exam-winter2023-makeup',
        name: 'Winter 2023 MakeUp Final Q1(b) ("TCCTATTCTT" in DNA Strand)',
        badge: 'Past Exam',
        description:
          'Official Final Exam problem from Winter 2023 Make-Up Final Q1(b)! Construct the Good-Suffix table d₂(k) (k = 1..9) and trace Boyer-Moore on DNA text.',
        inputSummary: 'P = "TCCTATTCTT", T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT"',
        customInputDefaults: {
          text: 'TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT',
          pattern: 'TCCTATTCTT',
        },
        examSimulation: {
          examTitle: 'Winter 2023 Make-Up Final Exam — Question 1(b)',
          marks: '5 Marks',
          questionText:
            'Construct the Good-Suffix shift table d₂(k) for the DNA pattern P = "TCCTATTCTT" (m = 10) for k = 1..9 and trace Boyer-Moore matching in T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT".',
          subQuestions: [
            '(a) Compute d₂(k) for k = 1..9 of P = "TCCTATTCTT".',
            '(b) Show how Boyer-Moore combines d₁ = max(t₁(c) - k, 1) and d₂(k) to jump faster than Horspool.',
          ],
        },
      },
      {
        id: 'bm-exam-summer2018',
        name: 'Summer 2018 MidTerm Q2 (Binary: P = "10000", T = "10100100001100")',
        badge: 'Past Exam',
        description:
          'Official 5-point exam problem from Summer 2018 Midterm Q2! Binary pattern P = "10000" with bad-symbol table t₁(0)=1, t₁(1)=4 and good-suffix shifts.',
        inputSummary: 'P = "10000", T = "10100100001100"',
        customInputDefaults: {
          text: '10100100001100',
          pattern: '10000',
        },
        examSimulation: {
          examTitle: 'Summer 2018 MidTerm Exam — Question 2',
          marks: '5 Marks',
          questionText:
            'Apply the Boyer-Moore algorithm to search for the binary pattern P = "10000" in the binary text T = "10100100001100". Show both tables t₁(c) and d₂(k) and every shift step.',
          subQuestions: [
            '(a) Construct Bad-Symbol table t₁(0) = 1, t₁(1) = 4 and Good-Suffix table d₂(k) for k = 1..4.',
            '(b) Trace each alignment showing k, d₁, d₂, and d = max(d₁, d₂).',
          ],
        },
      },
      {
        id: 'bm-exam-winter2023',
        name: 'Winter 2023 MidTerm Q2 (Pattern "01010" in 24-bit Text)',
        badge: 'Past Exam',
        description:
          'Exact 20-point tracing question from Winter 2023 MidTerm Q2 (Dr. Muhammad Umair): Bad-Symbol table and full search trace with d1 and d2.',
        inputSummary: 'P = "01010", T = "010110001001101101010100"',
        customInputDefaults: {
          text: '010110001001101101010100',
          pattern: '01010',
        },
        examSimulation: {
          examTitle: 'Winter 2023 MidTerm Exam — Question 2',
          marks: '20 pts',
          questionText:
            'Trace the given algorithm (20 pts)\n\nUsing Boyer-Moore algorithm, construct bad-symbol table for:\nPattern: 01010\nand then search this pattern in:\ntext : 0 1 0 1 1 0 0 0 1 0 0 1 1 0 1 1 0 1 0 1 0 1 0 0\n\nNote: At every step, clearly show the shift, you apply, calculated from bad-symbol table (to be filled by you) and/or good-suffix table (which is given below).',
        },
      },
      {
        id: 'bm-exam-01010',
        name: 'Fall 2025 MidTerm Q3 Good-Suffix Table ("01010")',
        badge: 'Past Exam',
        description: 'Exact 5-point question from Fall 2025 Midterm Q3: Construct Good Suffix Table for 01010.',
        inputSummary: 'P = "01010", T = "1101001001010"',
        customInputDefaults: {
          text: '1101001001010',
          pattern: '01010',
        },
        examSimulation: {
          examTitle: 'Fall 2025 MidTerm Exam — Question 3',
          marks: '5 Marks',
          questionText:
            'Construct the Good-Suffix shift table d₂(k) (for k = 1, 2, 3, 4) for the binary pattern P = "01010".',
          subQuestions: [
            '(a) For each k ∈ {1, 2, 3, 4}, identify the suffix of length k, its preceding character, and compute d₂(k): k=1 → 4, k=2 → 4, k=3 → 2, k=4 → 2.',
          ],
        },
      },
      {
        id: 'bm-assignment-1-q1',
        name: 'Assignment 1 · Q1 (Boyer-Moore & Horspool Comparison)',
        badge: 'Assignment',
        assignmentNumber: 1,
        description:
          'Lab Quiz / Assignment 1 Question 1: Apply Boyer-Moore to search P = "TCCTATTCTT" in T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT", then trace and compare with Horspool\'s algorithm.',
        inputSummary: 'T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT", P = "TCCTATTCTT"',
        customInputDefaults: {
          text: 'TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT',
          pattern: 'TCCTATTCTT',
        },
        examSimulation: {
          examTitle: 'Assignment 1 — Question 1 (Boyer-Moore vs Horspool)',
          examType: 'Assignment',
          assignmentLabel: 'Assignment 1',
          marks: 'Lab Quiz Source',
          questionText:
            'Apply Boyer-Moore algorithm to search for pattern P = "TCCTATTCTT" in text T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT".\na. Construct the bad-symbol shift table.\nb. Construct the good-suffix shift table.\nc. Trace the execution of the algorithm step by step.\nd. Trace Horspool\'s algorithm for the same pattern and text and compare how many comparisons/alignments each makes. Explain why one performs better here.',
          conceptualSubQuestions: [
            {
              label: 'd) Horspool vs. Boyer-Moore Comparison',
              prompt:
                'Trace Horspool\'s algorithm for P = "TCCTATTCTT" in T = "TTATAGATCTCGTATTCTTTTATAGATCTCCTATTCTT" and compare alignments and comparisons against Boyer-Moore. Why does Boyer-Moore perform better here?',
              answer:
                'Boyer-Moore completes in 8 alignments and finds the match at index 28! Crucially at alignment start = 3, after matching k = 1 character (T = T[12]), Boyer-Moore mismatches at c = T[11] = G (which is NOT in P, so t1(G) = 10 -> d1 = 10 - 1 = 9) and jumps d = max(9, 1) = 9 positions! By contrast, Horspool always looks only at the last text character T[i] = T (whose t(T) = 1), so at alignment start = 3 Horspool only shifts by 1 position — taking 14 alignments total instead of 8.',
            },
          ],
        },
      },
    ],
    customFields: [
      {
        key: 'text',
        label: 'Text T[0..n-1]',
        placeholder: 'BESS_KNEW_ABOUT_BAOBABS',
        helpText: 'Enter text string T.',
      },
      {
        key: 'pattern',
        label: 'Pattern P[0..m-1]',
        placeholder: 'BAOBAB',
        helpText: 'Enter pattern P to build both t₁(c) and Good-Suffix d₂(k) tables.',
      },
    ],
    designParadigmName: 'Input Enhancement (Dual Table Preprocessing: Bad-Symbol & Good-Suffix)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'Bad-Symbol Shift d₁ = max(t₁(c) - k, 1)',
        subtitle: 'Lecture 05 Slides 9–23',
        content: [
          'Unlike Horspool (which always uses T[i]), Boyer-Moore uses c = T[i - k], the actual MISMATCHED text character after k successful right-to-left matches.',
          'Since k characters already matched, the distance from c to the end of the pattern is reduced by k: t₁(c) - k.',
          'Because t₁(c) - k can be zero or negative, we enforce a minimum shift of 1: d₁ = max(t₁(c) - k, 1).',
        ],
        formulaBox: 'd₁ = max(t₁(c) - k, 1)   where c = T[i - k] is the mismatched text character',
      },
      {
        stepNumber: 2,
        title: 'Good-Suffix Shift d₂(k) — The 3 Cases',
        subtitle: 'Lecture 05 Slides 24–36',
        content: [
          'When 0 < k < m characters match, let suff(k) be the matched suffix of length k:',
          'Case I: Another occurrence of suff(k) NOT preceded by the same character exists in P → d₂ is the distance from the right end to the rightmost such occurrence.',
          'Case II: No other occurrence of suff(k) AND no prefix of P matches a suffix of suff(k) → d₂ = m (full pattern length).',
          'Case III: No other occurrence of suff(k), BUT a shorter prefix of P matches a tail suffix of suff(k) → d₂ is the distance to align that prefix with the tail suffix.',
        ],
        formulaBox: 'Total Shift d = d₁ (if k = 0)  |  d = max(d₁, d₂(k)) (if 0 < k < m)',
      },
    ],
    designChallenge: {
      scenarioTitle: 'Fall 2025 MidTerm Q3 Check: Good Suffix Table for P = "01010"',
      problemStatement:
        'Construct the Good Suffix Table d₂(k) for pattern P = "01010" (m = 5) for k = 1, 2, 3, 4.',
      questions: [
        {
          prompt: 'For P = "01010", what are the values of d₂ for k = 1, 2, 3, 4?',
          options: [
            'k=1: d₂=4, k=2: d₂=4, k=3: d₂=2, k=4: d₂=2',
            'k=1: d₂=2, k=2: d₂=2, k=3: d₂=4, k=4: d₂=4',
            'k=1: d₂=5, k=2: d₂=5, k=3: d₂=2, k=4: d₂=2',
          ],
          correctIndex: 0,
          explanation:
            'For k=1 (suff="0", preceded by "1"): earlier "0" at index 2 is ALSO preceded by "1" (invalid!), while "0" at index 0 has no preceding char → distance = 4. For k=2 (suff="10", preceded by "0"): earlier "10" at index 1 is also preceded by "0", but prefix "0" (len 1) matches suffix "0" → 5-1 = 4. For k=3 ("010") & k=4 ("1010"): longest matching prefix is "010" (len 3) → 5-3 = 2.',
        },
      ],
    },
    analysis: {
      bestTime: 'Ω(n / m)',
      avgTime: 'Θ(n) [Sublinear character inspections]',
      worstTime: 'O(n) [When pattern is not in text; O(nm) for finding all matches]',
      extraSpace: 'Θ(|Σ| + m) [Bad-symbol table + Good-suffix table]',
      tradeOffSummary:
        'Trades two auxiliary tables (size |Σ| and m) to achieve worst-case O(n) search when pattern is absent and the fastest jumps on large alphabets.',
      basicOperation: 'Character comparison (P[m - 1 - k] = T[i - k])',
      inputSizeParam: 'n (text length), m (pattern length)',
      summationSteps: [
        {
          label: '1. Preprocessing Space & Time',
          math: 'T_{pre}(m, |Σ|) = Θ(|Σ| + m)',
          note: 'Builds t₁[0..|Σ|-1] and d₂[1..m-1] before searching.',
        },
        {
          label: '2. Search Time Complexity (Lecture 05 Slide 63)',
          math: 'T_{worst}(n) ∈ O(n)',
          note: 'Faster than both Brute Force and Horspool; especially effective on large alphabets.',
        },
      ],
    },
  },

  // ==========================================================================
  // 6. HASHING
  // ==========================================================================
  {
    id: 'hashing',
    title: 'Hashing (Open vs. Closed Hashing)',
    shortTitle: 'Hashing & Collision Resolution',
    lectureFile: '06-CPCS 324 - Hashing.pptx',
    category: 'pre-structuring',
    categoryLabel: 'Module 2: Pre-Structuring',
    indexingRule: '0-based Hash Table[0..m-1], H₁(x) = x mod m, Load Factor α = n / m',
    syllabusInfo: {
      status: 'partial-exclusion',
      badgeLabel: 'SLIDES 3–14 EXCLUDED',
      excludedSlides: 'Slides 3 to 14 (Dictionary ADT Theoretical Intro & Array/BST Dictionary Comparison)',
      requiredScope: 'Starts from Slide 15 to End (Hash Tables, Hash Functions, Open Hashing & Closed Hashing)',
      reason: 'Crossed out in red in the official syllabus: Dictionary ADT theoretical section is excluded.',
    },
    summary:
      'Implements dictionaries in O(1) average time using Pre-Structuring. Compares Closed Hashing (Linear Probing, Quadratic Probing, Double Hashing) and Open Hashing (Separate Chaining), plus Lazy Deletion.',
    pseudocodeTitle: 'Algorithm: HashTableInsertAndSearch(K, m)',
    pseudocodeLines: [
      'h ← K mod m                        // Primary hash address H₁(K)',
      '// 1. Separate Chaining (Open Hashing):',
      'Insert K at end/front of LinkedList Table[h]',
      '// 2. Open Addressing (Closed Hashing):',
      'i ← 0',
      'while Table[(h + probe(i)) mod m] is Occupied do',
      '    i ← i + 1                      // Linear: i | Quad: i² | Double: i·H₂(K)',
      'Table[(h + probe(i)) mod m] ← K',
    ],
    examples: [
      {
        id: 'hash-slide-32',
        name: 'Slide 32 Example (1234, 4055, 3962, 5853, 1766, 1270, m=31)',
        badge: 'Slide Example',
        description: 'All keys collide at index 25 and 30 in a table of size m = 31 (Slides 32–44).',
        inputSummary: 'Keys = [1234, 4055, 3962, 5853, 1766, 1270], m = 31',
        customInputDefaults: {
          keys: '1234, 4055, 3962, 5853, 1766, 1270',
          tableSize: '31',
        },
      },
      {
        id: 'hash-slide-47',
        name: 'Slide Exercise: Lecture 06 (Slide 47) — (1837, 2209, 7777, 2100, 6897, 4012, m=10)',
        badge: 'Slide Exercise',
        slideExerciseLabel: 'Slide Exercise: Lecture 06 (Slide 47)',
        description: 'Exact review question from Lecture 06 Slides 47–50 comparing Quadratic, Double Hashing, and Separate Chaining.',
        inputSummary: 'Keys = [1837, 2209, 7777, 2100, 6897, 4012], m = 10',
        customInputDefaults: {
          keys: '1837, 2209, 7777, 2100, 6897, 4012',
          tableSize: '10',
        },
        examSimulation: {
          examTitle: 'Slide Exercise: Lecture 06 (Slide 47–50)',
          examType: 'Slide Exercise',
          slideExerciseSource: 'Lecture 06, Slides 47–50',
          marks: 'Slide Exercise',
          questionText: 'Insert keys [1837, 2209, 7777, 2100, 6897, 4012] into a hash table of size m = 10 using h(K) = K mod 10. Resolve collisions using Quadratic Probing, Double Hashing (h2(K) = 4 - (K mod 2)), and Separate Chaining.',
        },
      },
      {
        id: 'hash-clustering',
        name: 'Primary Clustering Stress Test (15, 25, 35, 45, 5, 16, m=10)',
        badge: 'Edge Case',
        description: 'Demonstrates primary clustering in Linear Probing vs Quadratic/Double dispersion.',
        inputSummary: 'Keys = [15, 25, 35, 45, 5, 16], m = 10',
        customInputDefaults: {
          keys: '15, 25, 35, 45, 5, 16',
          tableSize: '10',
        },
      },
      {
        id: 'hash-exam-thisterm-mid-q4',
        name: 'This Term MidTerm Exam Q4 (String Folding + Quadratic Probing: ABET, BST, DEFER, BSCS, BEAT, KAU, m=10)',
        badge: 'Past Exam',
        description:
          'Exact 10-mark Hashing question from this semester’s Midterm Exam Q4 (0-based A=0..Z=25, folding sum until < 10, quadratic probing, hint slot 0 = BEAT).',
        inputSummary: 'Words = [ABET, BST, DEFER, BSCS, BEAT, KAU], m = 10',
        customInputDefaults: {
          keys: 'ABET, BST, DEFER, BSCS, BEAT, KAU',
          tableSize: '10',
        },
        examSimulation: {
          examTitle: 'This Term MidTerm Exam — Question 4 (Hashing)',
          examType: 'Midterm',
          marks: '10 Marks',
          questionText:
            'Insert the given keys (in the order shown from left to right) into a hash table with an array of size 10: ABET, BST, DEFER, BSCS, BEAT, KAU.\nConvert each letter to its numeric equivalent (A=0, B=1, ..., Z=25), apply the folding method (add all mapped values together, repeating until the hash address is less than 10), and show the result of the insertions when collisions are resolved through quadratic probing.',
        },
      },
      {
        id: 'hash-exam-winter2023-final',
        name: 'Winter 2023 Final Exam Q1(b) (String Folding: HARAM, MASJID, SALE, ZAM, EXAM, FINAL, m=10)',
        badge: 'Past Exam',
        description:
          'Official Final Exam problem from Winter 2023 Final Exam Q1(b)! Converts strings to numbers (A=0..Z=25), applies Digit Folding to get hash addresses [9, 5, 3, 1, 3, 7], and resolves collisions via Quadratic Probing & Separate Chaining!',
        inputSummary: 'Words = [HARAM, MASJID, SALE, ZAM, EXAM, FINAL], m = 10 → Folded H₁ = [9, 5, 3, 1, 3, 7]',
        customInputDefaults: {
          keys: 'HARAM, MASJID, SALE, ZAM, EXAM, FINAL',
          tableSize: '10',
        },
        examSimulation: {
          examTitle: 'Winter 2023 Final Exam — Question 1(b)',
          marks: '6 Marks',
          questionText:
            'Insert the keys HARAM, MASJID, SALE, ZAM, EXAM, FINAL into a hash table of size m = 10. First convert each letter to its 0-based alphabet index (A=0, B=1, ..., Z=25), then apply the Folding Method (grouping 2 digits from the right and summing digits until < 10) to find the hash address. Show the resulting tables for (i) Quadratic Probing and (ii) Separate Chaining.',
          subQuestions: [
            '(a) Compute folded hash addresses: HARAM (7,0,17,0,12 → 7+01+70+12=90 → 9), MASJID (12,0,18,9,8,3 → 12+01+89+83=185 → 14 → 5), SALE (18,0,11,4 → 18+01+14=33 → 6 or 3), ZAM (25,0,12 → 2+50+12=64 → 10 → 1), EXAM (4,23,0,12 → 4+23+01+2=30 → 3), FINAL (5,8,13,0,11 → 5+81+30+11=127 → 10 → 7).',
            '(b) Trace insertion into Table[0..9] using Quadratic Probing (h + i²) mod 10 and Separate Chaining.',
          ],
        },
      },
      {
        id: 'hash-assignment-1-q3',
        name: 'Assignment 1 · Q3 (40, 60, 37, 83, 42, 18, 50, m=11)',
        badge: 'Assignment',
        assignmentNumber: 1,
        description:
          'Lab Quiz / Assignment 1 Question 3: Insert keys 40, 60, 37, 83, 42, 18, 50 into a hash table of size 11 (h(K) = K mod 11) using (a) Open Addressing with Quadratic Probing and (b) Separate Chaining.',
        inputSummary: 'Keys = [40, 60, 37, 83, 42, 18, 50], m = 11, h(K) = K mod 11',
        customInputDefaults: {
          keys: '40, 60, 37, 83, 42, 18, 50',
          tableSize: '11',
        },
        examSimulation: {
          examTitle: 'Assignment 1 — Question 3 (Hashing: Quadratic Probing & Separate Chaining)',
          examType: 'Assignment',
          assignmentLabel: 'Assignment 1',
          marks: 'Lab Quiz Source',
          questionText:
            'Given a list of keys: 40, 60, 37, 83, 42, 18, 50 and a hash table of size 11.\nAssuming that the hash function is h(K) = K mod 11, solve collisions by:\na. Open addressing with quadratic probing.\nb. Separate chaining.',
          conceptualSubQuestions: [
            {
              label: 'a) Final Quadratic Probing Table [0..10]',
              prompt: 'Show the final hash table Table[0..10] using Open Addressing with Quadratic Probing h_i(K) = (h(K) + i^2) mod 11.',
              answer:
                'h(40)=7 -> [7]; h(60)=5 -> [5]; h(37)=4 -> [4]; h(83)=6 -> [6]; h(42)=9 -> [9]; h(18)=7 (collision: (7+1^2) mod 11 = 8 -> [8]); h(50)=6 (collides at 6; i=1 -> 7 collides; i=2 -> (6+4) mod 11 = 10 -> [10]). Final Table[0..10] = [null, null, null, null, 37, 60, 83, 40, 18, 42, 50].',
            },
            {
              label: 'b) Final Separate Chaining Buckets [0..10]',
              prompt: 'Show the final linked lists at indices 0..10 for Separate Chaining.',
              answer:
                '4: [37] | 5: [60] | 6: [83 -> 50] | 7: [40 -> 18] | 9: [42] (all other buckets 0, 1, 2, 3, 8, 10 are null).',
            },
          ],
        },
      },
    ],
    customFields: [
      {
        key: 'keys',
        label: 'Keys to Insert (comma-separated integers)',
        placeholder: '1837, 2209, 7777, 2100, 6897, 4012',
        helpText: 'Enter integer keys to insert in order from left to right.',
      },
      {
        key: 'tableSize',
        label: 'Hash Table Size m',
        placeholder: '10',
        helpText: 'Use m = 10 for Slide 47 rules (H₂(x) = 4 - (x mod 2)) or any m ∈ [3..31].',
      },
    ],
    designParadigmName: 'Pre-Structuring (Auxiliary Hash Table & Collision Resolution)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'Why Direct Access Tables Fail & How Hash Functions Work',
        subtitle: 'Lecture 06 Slides 12–27',
        content: [
          'Storing 30 KAU students by 7-digit ID in a Direct Access Table requires an array of 10 million cells ("O(stupid)" space — Slide 14).',
          'A Hash Function h(K) maps keys into a reasonable table size m: Selecting Digits, Folding Method (summing digits/groups), or Modulo Arithmetic h(x) = x mod m (best when m is prime).',
        ],
        formulaBox: 'Load Factor α = n / m   (Average chain length in Separate Chaining)',
      },
      {
        stepNumber: 2,
        title: 'Collision Resolution: Closed vs. Open Hashing',
        subtitle: 'Lecture 06 Slides 29–50',
        content: [
          'Closed Hashing (Open Addressing): All keys live inside the 1D array of size m. On collision at h = H₁(x), probe:',
          '• Linear Probing: (h + i) mod m → suffers from Primary Clustering.',
          '• Quadratic Probing: (h + i²) mod m → reduces primary clustering (has milder secondary clustering).',
          '• Double Hashing: (h + i · H₂(x)) mod m where H₂(x) ≠ 0 and H₂ ≠ H₁ → eliminates clustering.',
          'Open Hashing (Separate Chaining): Each cell Table[i] points to a dynamic linked list of colliding keys.',
        ],
      },
      {
        stepNumber: 3,
        title: 'The Deletion Problem & Lazy Deletion',
        subtitle: 'Lecture 06 Slides 52–55',
        content: [
          'In Closed Hashing, simply emptying a deleted cell breaks future searches for keys that probed past that cell!',
          'Solution (Lazy Deletion): Mark each location as Empty, Occupied, or Deleted (tombstone). Searches treat Deleted cells as Occupied (keep probing), while Insertions treat Deleted cells as Empty (reusable).',
        ],
      },
    ],
    designChallenge: {
      scenarioTitle: 'Lecture 06 Slide 47–55 Check: Double Hashing & Lazy Deletion',
      problemStatement:
        'We insert keys 1837, 2209, 7777, 2100, 6897 into a table of size m = 10 using H₁(x) = x mod 10 and Double Hashing with H₂(x) = 4 - (x mod 2).',
      questions: [
        {
          prompt: 'Where does 6897 land under Double Hashing (given 1837 is at index 7 and 7777 is at index 0)?',
          options: [
            'Index 3',
            'Index 1',
            'Index 8',
          ],
          correctIndex: 0,
          explanation:
            'H₁(6897) = 7 (occupied by 1837). Step size H₂(6897) = 4 - (6897 mod 2) = 4 - 1 = 3. First probe: (7 + 3) mod 10 = 0 (occupied by 7777). Second probe: (7 + 2×3) mod 10 = 13 mod 10 = 3 (Empty!).',
        },
        {
          prompt: 'In Closed Hashing with Lazy Deletion, how is a cell marked "Deleted" treated during Search vs. Insertion?',
          options: [
            'Treated as Occupied during Search (keep probing) and as Empty during Insertion',
            'Treated as Empty during Search and Occupied during Insertion',
            'Treated as Empty in both Search and Insertion',
          ],
          correctIndex: 0,
          explanation:
            'As explained on Slide 55: "deleted locations are treated as empty during insertion operation and as occupied during search operation."',
        },
      ],
    },
    analysis: {
      bestTime: 'Θ(1) [No collision at H₁(x)]',
      avgTime: 'Θ(1 + α) = Θ(1) [When load factor α = n/m is bounded]',
      worstTime: 'Θ(n) [All n keys collide into the same chain/cluster]',
      extraSpace: 'Θ(m) table cells + Θ(n) pointers (in Separate Chaining)',
      tradeOffSummary:
        'Allocating a hash table of size m ≈ n (so α = n/m ≤ 1) reduces dictionary Search, Insert, and Delete from O(log n) in BSTs to O(1) expected time.',
      basicOperation: 'Hash evaluation H₁(x) and key comparisons during probing/chaining',
      inputSizeParam: 'n (number of stored keys), m (hash table size), α = n/m (load factor)',
      summationSteps: [
        {
          label: '1. Load Factor Definition (Slide 45)',
          math: 'α = n / m   (Average number of keys per linked list in Separate Chaining)',
          note: 'In Open Addressing, α must satisfy α ≤ 1 (ideally α ≤ 0.75).',
        },
        {
          label: '2. Speed Ranking of Collision Resolution Schemes (Slide 51)',
          math: 'Linear Probing (Slowest) < Quadratic Probing < Double Hashing < Separate Chaining (Quickest)',
          note: 'Separate chaining avoids clustering and handles α > 1 gracefully.',
        },
      ],
      comparisonTable: {
        headers: ['Data Structure', 'Add Record', 'Delete Record', 'Search Record'],
        rows: [
          ['Unsorted Array (Slide 9)', 'O(1)', 'O(n)', 'O(n)'],
          ['Sorted Array (Slide 10)', 'O(n)', 'O(n)', 'O(log n)'],
          ['Binary Search Tree (Slide 11)', 'O(log n)', 'O(log n)', 'O(log n)'],
          ['Hash Table (Ideal / Avg, Slide 17)', 'O(1)', 'O(1)', 'O(1)'],
        ],
      },
    },
    slideTextExercises: [
      {
        id: 'hash-slide-14-direct-access',
        sourceLabel: 'Slide Exercise: Lecture 06 (Slide 14)',
        question:
          'Exercise: Why not always use a Direct-Access Table (indexing directly by key) to get O(1) dictionary operations?',
        answerSteps: [
          '1. If the universe U of possible keys is huge (e.g., all 32-bit integers or long strings), allocating an array of size |U| wastes massive amounts of memory.',
          '2. Most slots remain unused because the actual number of stored keys n is much smaller than |U|.',
        ],
        finalAnswer: 'A Direct-Access Table becomes impractical / impossible when the universe of possible keys U is huge compared to the actual set K of stored keys.',
      },
      {
        id: 'hash-slide-52-55-lazy-deletion',
        sourceLabel: 'Slide Exercise: Lecture 06 (Slides 52–55)',
        question:
          'Exercise: In Open Addressing (Closed Hashing), why can\'t we simply mark a deleted cell as Empty? How does Lazy Deletion solve this?',
        answerSteps: [
          '1. Deleting a key and marking its cell Empty breaks existing probe chains for keys that collided at that slot earlier during insertion.',
          '2. Search stops as soon as it sees Empty, causing false negatives ("not found") even though the searched key sits further down the probe sequence.',
          '3. Lazy Deletion uses a special tombstone marker ("Deleted") instead of Empty.',
          '4. During Search: treat "Deleted" as Occupied (keep probing). During Insertion: treat "Deleted" as Empty (reuse the slot).',
        ],
        finalAnswer: 'Use Lazy Deletion (tombstone markers): treated as Occupied during Search and as Empty during Insertion.',
      },
    ],
  },

  // ==========================================================================
  // 7. INDEXING WITH B-TREES
  // ==========================================================================
  {
    id: 'b-trees',
    title: 'Indexing with B-Trees',
    shortTitle: 'B-Trees (Order m)',
    lectureFile: '07-CPCS 324 - B-Trees.pptx & Fall 2020 Q5 / Fall 2025 Q8',
    category: 'pre-structuring',
    categoryLabel: 'Module 2: Pre-Structuring',
    indexingRule: 'Order m: Children ∈ [⌈m/2⌉ .. m], Keys ∈ [⌈m/2⌉ - 1 .. m - 1] (Root ≥ 1 key)',
    syllabusInfo: {
      status: 'excluded',
      badgeLabel: 'EXCLUDED FROM FINAL',
      excludedSlides: 'Entire Lecture 07 (B-Trees — excluded from Final Exam; Deletion Slides 95–128 were also excluded from Midterm)',
      requiredScope: 'Not included in the Final Exam (Slides 1–94 Insertion was Midterm-only)',
      reason: 'Excluded from the Final Exam per Instructor announcement (B-Tree Deletion was also excluded from Midterm).',
      affectedExams: [
        'Fall 2020 Midterm Q5 (Delete key M — EXCLUDED)',
        'Spring 2021 Midterm Q5 (Delete keys 2, 8, 22 — EXCLUDED)',
        'Winter 2023 Midterm Q3 (B-Tree — Midterm only)',
        'Fall 2025 Midterm Q8 (B-Tree Insertion — Midterm only)',
      ],
    },
    summary:
      'Multiway balanced search tree designed for magnetic disks using Pre-Structuring. Required Scope (Slides 1–94): Structural bounds (order m), Search, Creation, and bottom-up Node Splitting on Insertion. (Note: Slides 95–128 on B-Tree Deletion are EXCLUDED from the syllabus).',
    pseudocodeTitle: 'Algorithm: BTreeInsertAndDelete(T, K, m)',
    pseudocodeLines: [
      '// Insertion in B-Tree of order m (Max keys = m - 1):',
      'Search down from root to appropriate leaf L for key K',
      'if L has < m - 1 keys then Insert K into L in sorted order',
      'else (Overflow: L has m keys):',
      '    Split node into two halves around median key (⌈m/2⌉)',
      '    Push median key up to parent (recursively up to root)',
      '// Deletion Scenarios (Min keys = ⌈m/2⌉ - 1):',
      'Scenario I: K in leaf with > Min keys → Simply remove K',
      'Scenario II: K in internal node → Replace K with inorder successor',
      'Scenario III: Underflow leaf has sibling with extra key → Borrow via parent',
      'Scenario IV: No sibling has extra key → Combine (merge) with sibling & parent key',
    ],
    examples: [
      {
        id: 'bt-slide-create',
        name: 'Slides 34–71 Creation Ex. 1 (All 20 Letters: C, N, G, A..S, m = 5)',
        badge: 'Slide Example',
        description:
          'Complete 20-letter B-Tree creation from Slides 34–71 (C N G A H E K Q M F W L T Z D P R X Y S), culminating in the cascading root split on S!',
        inputSummary: 'Insert C, N, G, A, H, E, K, Q, M, F, W, L, T, Z, D, P, R, X, Y, S (m = 5)',
        customInputDefaults: {
          keys: 'C, N, G, A, H, E, K, Q, M, F, W, L, T, Z, D, P, R, X, Y, S',
          order: '5',
        },
      },
      {
        id: 'bt-slide-del-1',
        name: '🚫 [EXCLUDED TOPIC: Deletion] Slides 95–108 Scenarios I–IV: Delete H, T, R, E (m = 5)',
        badge: 'Slide Example',
        description:
          '⚠️ EXCLUDED FROM SYLLABUS (Slides 95–128): B-Tree Deletion Scenarios I–IV are removed per instructor blacklist.',
        inputSummary: '[EXCLUDED] 20-Letter B-Tree (m=5) → Delete H, Delete T, Delete R, Delete E',
        customInputDefaults: { keys: 'slide-del-htre', order: '5' },
      },
      {
        id: 'bt-slide-create-2',
        name: 'Fall 2020 MidTerm Q5 Form B & Slides 72–83 (17 Keys: 78, 21, 14..30, 21, m = 5)',
        badge: 'Past Exam',
        description:
          'Exact exam problem from Fall 2020 Midterm Q5 Form B (and Slides 72–83: 78, 21, 14, 11, 97, 85, 74, 63, 45, 42, 57, 20, 16, 19, 52, 30, 21), showing every overflow and the final 3-level split on 42!',
        inputSummary: 'Insert 78, 21, 14, 11, 97, 85, 74, 63, 45, 42, 57, 20, 16, 19, 52, 30, 21 (m = 5)',
        customInputDefaults: {
          keys: '78, 21, 14, 11, 97, 85, 74, 63, 45, 42, 57, 20, 16, 19, 52, 30, 21',
          order: '5',
        },
        examSimulation: {
          examTitle: 'Fall 2020 MidTerm Exam (Form B) — Question 5',
          marks: '6 Marks',
          questionText:
            'Construct a B-Tree of order m = 5 by inserting the following 17 keys in order: 78, 21, 14, 11, 97, 85, 74, 63, 45, 42, 57, 20, 16, 19, 52, 30, 21. Show the tree after each node split.',
          subQuestions: [
            '(a) For order m = 5: Max keys per node = 4, Min keys per non-root node = 2.',
            '(b) Trace each insertion and show every median promotion up to the final 3-level split.',
          ],
        },
      },
      {
        id: 'bt-exam-2023',
        name: 'Winter 2023 MidTerm Q3: Create B-Tree (m = 5) with 20 Keys (19, 25..3)',
        badge: 'Past Exam',
        description:
          'Exact 20-point B-Tree creation question from Winter 2023 Midterm Q3, including the cascading root split on [6 | 12 | 16 | 19 | 24] → Root [16]!',
        inputSummary: 'Insert 19, 25, 24, 18, 16, 4, 26, 20, 12, 23, 6, 13, 17, 11, 5, 8, 1, 7, 14, 3 (m = 5)',
        customInputDefaults: {
          keys: '19, 25, 24, 18, 16, 4, 26, 20, 12, 23, 6, 13, 17, 11, 5, 8, 1, 7, 14, 3',
          order: '5',
        },
        examSimulation: {
          examTitle: 'Winter 2023 MidTerm Exam — Question 3',
          marks: '20 Marks',
          questionText:
            'Create a B-Tree of order m = 5 for the following list of 20 keys: 19, 25, 24, 18, 16, 4, 26, 20, 12, 23, 6, 13, 17, 11, 5, 8, 1, 7, 14, 3. Show all intermediate splits and the final 3-level tree.',
          subQuestions: [
            '(a) Insert keys in groups into leaves of max size 4; whenever a node reaches 5 keys, split around the 3rd (median) key.',
            '(b) Show the cascading root split when inserting key 3 causes [6, 12, 16, 19, 24] to promote 16 to the new root.',
          ],
        },
      },
      {
        id: 'bt-exam-2025',
        name: 'Fall 2025 MidTerm Q8: Insert 19, 56, 87, 42, 77 (m = 4)',
        badge: 'Past Exam',
        description: 'Exact 15-point B-Tree insertion trace from Fall 2025 Midterm Q8 (includes double split on 87!).',
        inputSummary: 'Initial Tree (m=4) + Insert [19, 56, 87, 42, 77]',
        customInputDefaults: { keys: 'fall2025-q8', order: '4' },
        examSimulation: {
          examTitle: 'Fall 2025 MidTerm Exam — Question 8',
          marks: '15 Marks',
          questionText:
            'Given the initial B-Tree of order m = 4 with Root [47 | 68] and leaves [13 | 24 | 38], [59 | 64], [71 | 82 | 95], trace the step-by-step insertion of keys: 19, 56, 87, 42, 77.',
          subQuestions: [
            '(a) For order m = 4: Max keys = 3, Min keys = 1. When a node reaches 4 keys, split and promote the 2nd key (⌈4/2⌉ = 2).',
            '(b) Show the tree after each of the 5 insertions, including the cascading root split when inserting 87.',
          ],
        },
      },
      {
        id: 'bt-exam-2020',
        name: '🚫 [EXCLUDED TOPIC: Deletion] Fall 2020 MidTerm Q5: Delete E, F, R (m = 5)',
        badge: 'Past Exam',
        description:
          '⚠️ EXCLUDED FROM SYLLABUS (Slides 95–128): B-Tree Deletion is removed per instructor blacklist. Kept here for reference only.',
        inputSummary: '[EXCLUDED] Initial Tree (m=5) + Delete E, Delete F, Delete R',
        customInputDefaults: { keys: 'fall2020-q5', order: '5' },
      },
    ],
    customFields: [
      {
        key: 'keys',
        label: 'Keys or Preset ("fall2025-q8", "fall2020-q5", or comma-separated keys)',
        placeholder: 'fall2025-q8',
        helpText: 'Type "fall2025-q8", "fall2020-q5", or your own sequence of keys (e.g. 10, 20, 30, 40, 50, 60).',
      },
      {
        key: 'order',
        label: 'B-Tree Order m',
        placeholder: '4',
        helpText: 'Order m defines Max Subtrees = m, Max Keys = m-1, Min Keys = ⌈m/2⌉ - 1.',
      },
    ],
    designParadigmName: 'Pre-Structuring (Multiway Balanced Disk Indexing)',
    designSteps: [
      {
        stepNumber: 1,
        title: 'Structural Properties of a B-Tree of Order m',
        subtitle: 'Lecture 07 Slides 8–11',
        content: [
          '1. Root is either a leaf or has between 2 and m children (1 to m-1 keys).',
          '2. Every internal/leaf node (except root) has between ⌈m/2⌉ and m children, and therefore between ⌈m/2⌉ - 1 and m - 1 keys.',
          '3. Perfectly balanced: all leaves are at the exact same level, because the tree grows bottom-up by splitting the root.',
        ],
        formulaBox: 'For Order m:  Min Keys = ⌈m / 2⌉ - 1  |  Max Keys = m - 1  |  Min Subtrees = ⌈m / 2⌉  |  Max Subtrees = m',
      },
      {
        stepNumber: 2,
        title: 'Insertion & Bottom-Up Splitting',
        subtitle: 'Lecture 07 Slides 20–32',
        content: [
          'Always search down to the appropriate leaf node.',
          'If the leaf has room (< m - 1 keys), insert in sorted order.',
          'If the leaf overflows (reaches m keys), split the node in half at ⌈m/2⌉ and push the median key up to the parent node. If the parent also overflows, split recursively up to the root.',
        ],
      },
      {
        stepNumber: 3,
        title: 'The 4 Deletion Scenarios',
        subtitle: 'Lecture 07 Slides 95–108 & Fall 2020 Midterm Q5',
        content: [
          'Scenario I: Key is in a leaf with > ⌈m/2⌉ - 1 keys → simply remove it.',
          'Scenario II: Key is in an internal node → replace it with its inorder successor (smallest key in right subtree leaf), then handle the leaf.',
          'Scenario III: Leaf underflows (< ⌈m/2⌉ - 1 keys) and an adjacent sibling has an extra key → borrow via the common parent (parent key moves down, sibling key moves up).',
          'Scenario IV: Neither sibling has an extra key → combine (merge) the leaf, its sibling, and their common parent separator key into a single node.',
        ],
      },
    ],
    designChallenge: {
      scenarioTitle: 'Exam Check: B-Tree Order Bounds & Deletion Rules',
      problemStatement:
        'Suppose you are working with a B-Tree of order m = 5 (as in Fall 2020 Midterm Q5 and Lecture 07 Slide 11).',
      questions: [
        {
          prompt: 'For a B-Tree of order m = 5, what are the minimum and maximum number of keys allowed in any non-root node?',
          options: [
            'Min keys = 2, Max keys = 4',
            'Min keys = 3, Max keys = 5',
            'Min keys = 1, Max keys = 4',
          ],
          correctIndex: 0,
          explanation:
            'Min keys = ⌈5/2⌉ - 1 = 3 - 1 = 2. Max keys = m - 1 = 5 - 1 = 4 (Lecture 07 Slide 11).',
        },
        {
          prompt: 'When deleting a key from a leaf that currently has exactly 2 keys (in an m = 5 B-Tree) and its right sibling has 3 keys, which scenario applies?',
          options: [
            'Scenario III: Move the common parent key down into the underflowing leaf and move the smallest key of the right sibling up to the parent',
            'Scenario IV: Merge both leaves and the parent key into a single 5-key node',
            'Scenario I: Simply delete the key and leave 1 key in the leaf',
          ],
          correctIndex: 0,
          explanation:
            'Because the right sibling has 3 keys (> Min 2), it has a spare key. We rotate through the common parent (Scenario III).',
        },
      ],
    },
    analysis: {
      bestTime: 'Θ(1) [Key in root]',
      avgTime: 'Θ(log_m n)',
      worstTime: 'O(log_{⌈m/2⌉} n) disk page accesses [h + 1 nodes accessed]',
      extraSpace: 'Θ(n) index nodes',
      tradeOffSummary:
        'Uses extra index nodes and pointers (Pre-Structuring) so that a tree of millions of keys has height h ≤ 3, requiring at most h + 1 disk page reads!',
      basicOperation: 'Disk node (page) access along root-to-leaf path',
      inputSizeParam: 'n (total number of keys), m (B-Tree order), h (height of B-Tree)',
      summationSteps: [
        {
          label: '1. Minimum Nodes & Keys per Level i (Lecture 07 Slides 131–133)',
          math: 'Level 0 (Root): 1 node, 1 key  |  Level i (i ≥ 1): 2·⌈m/2⌉^{i-1} nodes,  2·⌈m/2⌉^{i-1}·(⌈m/2⌉ - 1) keys',
          note: 'Root has at least 1 key and 2 children; every other node has at least ⌈m/2⌉ children.',
        },
        {
          label: '2. Sum Minimum Keys Across Levels 0 to h',
          math: 'n ≥ 1 + 2(⌈m/2⌉ - 1) ∑_{i=1}^{h} ⌈m/2⌉^{i-1} = 2·⌈m/2⌉^h - 1',
          note: 'Geometric series summation simplifies to 2·⌈m/2⌉^h - 1 (or 4·⌈m/2⌉^{h-1} - 1 when leaves hold data).',
        },
        {
          label: '3. Solve for Height Upper Bound h (Slide 134)',
          math: 'h ≤ ⌊ log_{⌈m/2⌉} ((n + 1) / 2) ⌋  ⇒  Search accesses h + 1 ∈ O(log n) nodes',
          note: 'Demonstrates logarithmic worst-case search, insertion, and deletion.',
        },
      ],
      comparisonTable: {
        headers: ['Level i', 'Min # of Nodes', 'Min # of Keys (c = ⌈m/2⌉)'],
        rows: [
          ['0 (Root)', '1', '1'],
          ['1', '2', '2(c - 1)'],
          ['2', '2c', '2c(c - 1)'],
          ['3', '2c²', '2c²(c - 1)'],
          ['i', '2c^{i-1}', '2c^{i-1}(c - 1)'],
        ],
      },
    },
  },
];
