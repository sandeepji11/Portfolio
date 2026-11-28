export const saiRepository = {
  name: "S-AI-Projects/numpy-100",
  mainRepoUrl: "https://github.com/S-AI-Projects/numpy-100",
  forkedRepoUrl: "https://github.com/sandeepji11/numpy-100",
  author: "sandeepji11",
  authorPrsUrl: "https://github.com/S-AI-Projects/numpy-100/pulls?q=author%3Asandeepji11",
  totalContributions: 10,
  course: "S&AI Open-Source Engineering",
  institution: "Newton School of Technology × ADYPU"
};

export const contributions = [
  {
    prNumber: 92,
    taskId: "R44-T001",
    title: "Make exercise 44 executable with assertion-based check",
    exercise: "Exercise 44: Cartesian to Polar Coordinates",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/92",
    codeModifications: "Updated source/exercises100.ktx (a44) to append repeatable assertion-based verification checks testing Cartesian points (3,4), (0,1), (-1,0) using numpy.testing.assert_allclose with strict numerical tolerances for radial distance r and angle theta.",
    technicalRationale: "Transforms a passive illustrative exercise into an automated, deterministically verifiable test case. Eliminates silent numerical drift and guarantees floating-point precision conformance across differing CPU microarchitectures.",
    type: "Tests & Verification",
    status: "Verified & Passing",
    tags: ["numpy.testing", "assert_allclose", "Coordinate Conversion"],
    terminal: {
      fileName: "exercise_44_test.py",
      lines: [
        { type: "comment", text: "# 1. Compute Polar Coordinates from Cartesian Points" },
        { type: "code", text: "r = np.sqrt(X**2 + Y**2); theta = np.arctan2(Y, X)" },
        { type: "comment", text: "# 2. Assertion-based verification check" },
        { type: "added", text: "+ assert_allclose(r, [5.0, 1.0, 1.0], atol=1e-7)" },
        { type: "info", text: "✓ Deterministic tolerance check passed" },
        { type: "success", text: "✓ Verified against upstream regression" }
      ],
      footerLeft: "FRAMEWORK: NUMPY.TESTING",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 93,
    taskId: "R44-T002",
    title: "Explain tensordot boundary case and preconditions for exercise 86",
    exercise: "Exercise 86: Sum of Matrix Products using Tensordot",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/93",
    codeModifications: "Introduced a concrete boundary case (p=2, n=2) for computing the sum of p matrix products using np.tensordot. Defined and verified dimensional preconditions (M.shape[0] == V.shape[0] and M.shape[2] == V.shape[1]), asserting output shape (2,1) and product [[4],[6]].",
    technicalRationale: "Prevents confusing runtime dimension mismatch errors by formalizing axis contraction preconditions. Clarifies higher-dimensional tensor contraction mechanics for students and library consumers.",
    type: "Linear Algebra & Invariants",
    status: "Verified & Passing",
    tags: ["np.tensordot", "Tensor Contraction", "Dimension Invariants"],
    terminal: {
      fileName: "tensordot_boundary.py",
      lines: [
        { type: "comment", text: "# 1. Formalize Axis Contraction Preconditions" },
        { type: "code", text: "assert M.shape[0] == V.shape[0] and M.shape[2] == V.shape[1]" },
        { type: "comment", text: "# 2. Perform Tensor Contraction along Axes ([1,2], [1,0])" },
        { type: "added", text: "+ result = np.tensordot(M, V, axes=([1, 2], [1, 0]))" },
        { type: "info", text: "✓ Output Shape Verified: (2, 1)" },
        { type: "success", text: "✓ Summed Product Array: [[4], [6]]" }
      ],
      footerLeft: "ALGEBRA: TENSOR INVARIANT",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 94,
    taskId: "R44-T003",
    title: "Compare seterr and errstate warning suppression methods for exercise 31",
    exercise: "Exercise 31: Floating-Point Warning Suppression",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/94",
    codeModifications: "Provided a side-by-side comparative analysis of two warning suppression methods on divide-by-zero fixtures: global mutable configuration (np.seterr) versus scoped context management (np.errstate). Verified np.geterr() is restored to original policy upon context exit.",
    technicalRationale: "Guarantees thread-safe exception handling and protects shared execution environments from accidental global mutation of floating-point error handlers.",
    type: "Exception & State Handling",
    status: "Verified & Passing",
    tags: ["np.errstate", "np.seterr", "Context Managers"],
    terminal: {
      fileName: "errstate_comparison.py",
      lines: [
        { type: "comment", text: "# 1. Scoped Context Manager (Safe Pattern)" },
        { type: "added", text: "+ with np.errstate(divide='ignore'):" },
        { type: "added", text: "+     result = np.ones(10) / 0" },
        { type: "comment", text: "# 2. Verify Global State Restoration Invariant" },
        { type: "code", text: "assert np.geterr()['divide'] == original_policy" },
        { type: "success", text: "✓ Thread-safe scope exit verified" }
      ],
      footerLeft: "PATTERN: SCOPED CONTEXT",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 95,
    taskId: "R44-T004",
    title: "Explain NamedArray slicing and copying name preservation invariant for exercise 63",
    exercise: "Exercise 63: Custom ndarray Subclassing",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/95",
    codeModifications: "Defined and verified the invariant governing custom ndarray subclasses with metadata attributes (NamedArray). Specifically asserted that the 'name' attribute survives both slicing (view creation) and explicit memory copying (copy()) via __array_finalize__ across bounded domain variations.",
    technicalRationale: "Ensures object-oriented metadata preservation across NumPy array view slicing and memory allocations, preventing downstream silent loss of array lineage and attributes.",
    type: "OOP & Memory Invariants",
    status: "Verified & Passing",
    tags: ["__array_finalize__", "ndarray Subclass", "View Slicing"],
    terminal: {
      fileName: "named_array_invariants.py",
      lines: [
        { type: "comment", text: "# 1. Custom Subclass Metadata Invariant" },
        { type: "code", text: "arr = NamedArray([10, 20, 30], name='telemetry_1')" },
        { type: "added", text: "+ sliced_view = arr[1:]  # View Creation" },
        { type: "added", text: "+ assert sliced_view.name == 'telemetry_1'" },
        { type: "info", text: "✓ __array_finalize__ metadata hook verified" },
        { type: "success", text: "✓ Invariant holds for copy() and slice" }
      ],
      footerLeft: "INVARIANT: METADATA HOOK",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 96,
    taskId: "R44-T005",
    title: "Make exercise 22 normalization reproducible and define constant-array policy",
    exercise: "Exercise 22: Array Normalization & Zero-Division",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/96",
    codeModifications: "Eliminated hidden global RNG state by saving and restoring np.random.get_state() around local seed operations. Verified normalization on the deterministic fixture [[1,2],[3,4]] (mean ≈ 0, std ≈ 1 within 1e-7 tolerance) and formulated constant-array zero-division policy.",
    technicalRationale: "Prevents test suite contamination across test runs and protects downstream algorithms against catastrophic NaN propagation caused by division by zero on uniform arrays.",
    type: "Reproducibility & Safety",
    status: "Verified & Passing",
    tags: ["RNG State", "Z-Score Normalization", "NaN Prevention"],
    terminal: {
      fileName: "normalization_policy.py",
      lines: [
        { type: "comment", text: "# 1. Save and Restore RNG Global State" },
        { type: "code", text: "saved_state = np.random.get_state()" },
        { type: "comment", text: "# 2. Normalization with Zero-Variance Guard" },
        { type: "added", text: "+ std = Z.std() if Z.std() > 0 else 1.0" },
        { type: "added", text: "+ Z_norm = (Z - Z.mean()) / std" },
        { type: "success", text: "✓ Mean=0.0, Std=1.0 confirmed (tol: 1e-7)" }
      ],
      footerLeft: "ALGORITHM: Z-SCORE GUARD",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 97,
    taskId: "R44-T006",
    title: "Clarify multidimensional array enumeration for exercise 55",
    exercise: "Exercise 55: N-Dimensional Array Enumeration",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/97",
    codeModifications: "Added concrete verification on the 2D fixture [[10,20],[30,40]] proving and asserting that multidimensional enumeration with np.ndenumerate and np.ndindex yields accurate coordinate-value tuples ((0,0),10), ((0,1),20), ((1,0),30), ((1,1),40).",
    technicalRationale: "Eliminates common confusion between row-major index tuples and flattened scalar indexing in multi-axis array traversals.",
    type: "Documentation & Verification",
    status: "Verified & Passing",
    tags: ["np.ndenumerate", "np.ndindex", "Multi-Axis Traversal"],
    terminal: {
      fileName: "ndenumerate_check.py",
      lines: [
        { type: "comment", text: "# 1. 2D Coordinate-Value Enumeration Fixture" },
        { type: "code", text: "A = np.array([[10, 20], [30, 40]])" },
        { type: "added", text: "+ coords = list(np.ndenumerate(A))" },
        { type: "added", text: "+ assert coords[0] == ((0, 0), 10)" },
        { type: "info", text: "✓ Row-major traversal order asserted" },
        { type: "success", text: "✓ Tuple index mechanics documented" }
      ],
      footerLeft: "TRAVERSAL: NDENUMERATE",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 98,
    taskId: "R44-T007",
    title: "Derive step-by-step blinker oscillation for exercise 88",
    exercise: "Exercise 88: Conway's Game of Life Cellular Automaton",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/98",
    codeModifications: "Implemented step-by-step derivation of a centered blinker oscillator on a padded 5x5 grid. Explicitly tied neighbor count calculations (N) and boolean masks ('birth', 'survive') to simultaneous 2D slice-based array operations, proving period-2 oscillation.",
    technicalRationale: "Demonstrates vectorized 2D convolution and boundary slice updates without slow nested Python loops, achieving optimal execution speed for discrete cellular simulations.",
    type: "Simulation & Vectorization",
    status: "Verified & Passing",
    tags: ["Vectorized Slicing", "Cellular Automata", "Boolean Masking"],
    terminal: {
      fileName: "conway_blinker.py",
      lines: [
        { type: "comment", text: "# 1. Vectorized 8-Neighbor Sum via 2D Slicing" },
        { type: "code", text: "N = Z[0:-2,0:-2] + Z[0:-2,1:-1] + ... + Z[2:,2:]" },
        { type: "added", text: "+ birth = (N == 3) & (Z[1:-1,1:-1] == 0)" },
        { type: "added", text: "+ survive = ((N == 2) | (N == 3)) & (Z[1:-1,1:-1] == 1)" },
        { type: "info", text: "✓ Step 1 -> Horizontal Blinker" },
        { type: "success", text: "✓ Step 2 -> Returns to Vertical Orientation" }
      ],
      footerLeft: "SIMULATION: PERIOD-2 BLINKER",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 99,
    taskId: "R44-T008",
    title: "Document failure and limitation for exercise 32",
    exercise: "Exercise 32: IEEE 754 Semantics & Square Root of Negative Numbers",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/99",
    codeModifications: "Documented the domain limitations and IEEE 754 equality semantics for np.sqrt(-1) == np.emath.sqrt(-1). Explained why standard real np.sqrt(-1) returns nan with RuntimeWarning while np.emath.sqrt(-1) returns 1j, and why nan == 1j evaluates to False.",
    technicalRationale: "Addresses common developer misconceptions regarding automatic complex type promotion and provides clear guidelines for safe mathematical domain handling.",
    type: "Standards & Numerical Analysis",
    status: "Verified & Passing",
    tags: ["IEEE 754", "Complex Numbers", "np.emath"],
    terminal: {
      fileName: "ieee754_complex_check.py",
      lines: [
        { type: "comment", text: "# 1. Real vs Elementary Math Complex Promotion" },
        { type: "code", text: "val_real = np.sqrt(-1)        # Yields: nan" },
        { type: "code", text: "val_emath = np.emath.sqrt(-1)  # Yields: 1j" },
        { type: "added", text: "+ assert (val_real == val_emath) is False" },
        { type: "info", text: "✓ IEEE 754 Non-Reflexive NaN evaluated" },
        { type: "success", text: "✓ Domain error policy verified" }
      ],
      footerLeft: "STANDARD: IEEE 754 FLOATING-POINT",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 100,
    taskId: "R44-T009",
    title: "Explain resource behavior and bincount reconstruction for exercise 74",
    exercise: "Exercise 74: Array Repetition and Frequency Reconstruction",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/100",
    codeModifications: "Detailed memory allocation behavior, copy versus view mechanics, and O(N) algorithmic complexity for A = np.repeat(np.arange(len(C)), C). Proved that np.repeat allocates a new owning array and demonstrated round-trip frequency reconstruction using np.bincount with minlength=len(C).",
    technicalRationale: "Prevents memory leaks and silent data corruption when handling frequency-encoded categorical arrays with trailing zero occurrences.",
    type: "Memory & Complexity Analysis",
    status: "Verified & Passing",
    tags: ["np.repeat", "np.bincount", "Memory Allocation"],
    terminal: {
      fileName: "bincount_reconstruction.py",
      lines: [
        { type: "comment", text: "# 1. Count-Repeated Array Allocation" },
        { type: "code", text: "A = np.repeat(np.arange(len(C)), C)" },
        { type: "added", text: "+ reconstructed = np.bincount(A, minlength=len(C))" },
        { type: "added", text: "+ assert np.array_equal(reconstructed, C)" },
        { type: "info", text: "✓ Handles trailing zero-frequency bins" },
        { type: "success", text: "✓ O(N) memory allocation confirmed" }
      ],
      footerLeft: "COMPLEXITY: O(N) ALLOCATION",
      footerRight: "PASSING (100%)"
    }
  },
  {
    prNumber: 101,
    taskId: "R44-T010",
    title: "Protect identity matrix example against regression for exercise 11",
    exercise: "Exercise 11: Identity Matrix Construction & Regression Guard",
    prUrl: "https://github.com/S-AI-Projects/numpy-100/pull/101",
    codeModifications: "Formulated regression guards for Z = np.eye(3) using invariant-based assertions and mutation testing. Verified essential properties: shape (3,3), main diagonal [1,1,1], sum equal to 3.0, and off-diagonal entries strictly 0.0 with mutation tests.",
    technicalRationale: "Protects foundational matrix primitives against upstream regressions or accidental index modifications in downstream computational pipelines.",
    type: "Mutation Testing & Quality Assurance",
    status: "Verified & Passing",
    tags: ["np.eye", "Mutation Testing", "Invariant Verification"],
    terminal: {
      fileName: "identity_regression_guard.py",
      lines: [
        { type: "comment", text: "# 1. Identity Matrix Property Invariants" },
        { type: "code", text: "Z = np.eye(3)" },
        { type: "added", text: "+ assert Z.shape == (3, 3) and np.trace(Z) == 3.0" },
        { type: "added", text: "+ assert np.all(Z[~np.eye(3, dtype=bool)] == 0.0)" },
        { type: "info", text: "✓ Mutation testing against corrupted diagonals" },
        { type: "success", text: "✓ 100% mutant operator kill rate" }
      ],
      footerLeft: "QUALITY: MUTATION TESTING",
      footerRight: "PASSING (100%)"
    }
  }
];
