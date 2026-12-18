# LocusVeda — Technical & User Documentation

> **LocusVeda** (*Locus* [Latin: "place / space"] + *Veda* [Sanskrit: "knowledge"]) is a 100% frontend, zero-backend interactive Computer Science & Engineering (CSE) Algorithm Playground and Learning Tool featuring synchronized 2D and Three.js 3D visualizations, interactive testing, algorithm racing, a Doctor Doom visual-novel walkthrough, and live multi-language code highlighting.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack & Folder Structure](#2-tech-stack--folder-structure)
3. [Architecture & Core Engine](#3-architecture--core-engine)
4. [Visual Design System](#4-visual-design-system)
5. [Modes & Interactive Features](#5-modes--interactive-features)
6. [Complete Algorithm Catalog](#6-complete-algorithm-catalog)
7. [Local Development & Deployment](#7-local-development--deployment)

---

## 1. Project Overview

### Name & Purpose
- **Name:** **LocusVeda** (`LOCUS // VEDA`) — combining Latin *Locus* (spatial intuition and memory location) with Sanskrit *Veda* (structured knowledge and mastery).
- **Purpose:** Help CSE students and engineers build intuitive spatial and algorithmic mastery across **57 algorithms and reference topics** spanning Sorting, Searching, Hashing, String Matching, Trees & Graphs, Greedy, Dynamic Programming, Backtracking, Branch & Bound, and Complexity Theory.

### Key Architecture Highlights
- **100% Frontend Static SPA:** Runs completely in the browser with no backend server, no authentication, no login, and no user accounts.
- **Browser `localStorage` Persistence:** Persists user state locally under the storage key `locusveda_v1` in [`src/store/useLocusStore.ts`](src/store/useLocusStore.ts):
  - Completed algorithm mastery checkmarks (`masteredIds`)
  - Quick Concept Quiz high scores (`quizScores`)
  - Recently used custom array inputs (`recentArrays`)
  - Preferred programming language (`codeLanguage`)
  - Theme (`dark` | `light`), playback speed (`0.25x`–`4x`), audio FX (`soundEnabled`), ambient magic particles (`fxEnabled`), and 2D/3D preference (`viewMode`)
- **Shareable URL Query Parameters:** Implemented in [`src/utils/urlSync.ts`](src/utils/urlSync.ts), allowing exact algorithm test cases to be shared via URL with zero backend:
  - `?algo=<id>&data=9,2,7,1,5&target=7&text=...&pattern=...`
  - Automatically parsed on initial load (`parseUrlState`) and silently synced on input/algorithm changes (`syncUrlSilent` / `buildShareUrl`).

### Author Credits & Socials
Built by **Ganji Phani Chandra** (rendered in [`src/components/ui/AuthorCredits.tsx`](src/components/ui/AuthorCredits.tsx) in the sidebar footer):
- **GitHub:** [https://github.com/OphioPhani](https://github.com/OphioPhani)
- **LinkedIn:** [https://www.linkedin.com/in/ganji-phani-chandra-730809380/](https://www.linkedin.com/in/ganji-phani-chandra-730809380/)
- **Instagram:** [https://www.instagram.com/2h4ni_/](https://www.instagram.com/2h4ni_/)
- **Discord:** `funnyvalentine1866` (includes a one-click Copy ID button with `"Copied!"` feedback)

---

## 2. Tech Stack & Folder Structure

### Package Dependencies (`package.json`)

| Package | Version (`package.json`) | Role |
| :--- | :--- | :--- |
| `react` / `react-dom` | `^18.3.1` | Core UI runtime and DOM renderer |
| `typescript` | `^5.6.3` | Strict static typing (`noUnusedLocals`, `noUnusedParameters`) |
| `vite` | `^6.0.0` | Dev server and production static bundler |
| `tailwindcss` | `^3.4.14` | Utility CSS styling & theme tokens |
| `zustand` | `^5.0.0` | Global client state store (`useLocusStore`) |
| `framer-motion` | `^11.11.0` | Micro-interactions, transitions, and 2D motion |
| `three` | `^0.169.0` | WebGL 3D rendering engine |
| `@react-three/fiber` | `^8.17.10` | React renderer for Three.js (`<Canvas>`) |
| `@react-three/drei` | `^9.114.0` | `OrbitControls`, `Billboard`, and `Text` 3D primitives |
| `@types/three` | `^0.169.0` | TypeScript declarations for Three.js |
| `lucide-react` | `^0.460.0` | Crisp UI icon set |
| `prism-react-renderer` | `^2.4.0` | Client-side syntax highlighting across all 8 language tabs |
| `vitest` | `^2.1.4` | Unit and algorithm catalog verification test runner |

### Repository Directory Tree

```text
locusveda/
├── index.html                          # HTML shell, favicon link, Share Tech Mono font
├── package.json                        # Scripts & dependencies
├── tailwind.config.js                  # Codec/terminal color tokens & Tailwind setup
├── tsconfig.json                       # TypeScript strict configuration
├── vercel.json                         # Vercel static SPA build & rewrite configuration
├── vite.config.ts                      # Vite build & manual chunk splitting
├── DOCUMENTATION.md                    # Comprehensive project documentation
├── README.md                           # Quick start & documentation entrypoint
├── public/
│   ├── favicon.svg                     # Custom Doctor Doom hooded mask favicon
│   └── assets/
│       └── doom/
│           ├── drdoom.png              # Doctor Doom character portrait used in Doom Explains
│           └── README.md               # Asset drop-in notes
└── src/
    ├── main.tsx                        # React mount entry point
    ├── App.tsx                         # 3-zone layout shell, playback loops, global shortcuts
    ├── index.css                       # Dark/Light CSS variables, scanlines, panel glass styles
    ├── types/
    │   └── algorithm.ts                # Core interfaces: StepFrame, VisualState, AlgorithmMeta, etc.
    ├── store/
    │   └── useLocusStore.ts            # Zustand store, localStorage persistence, test/race state
    ├── algorithms/
    │   ├── registry.ts                 # Master ALGORITHM_CATALOG (57 entries) & generateFrames()
    │   ├── helpers.ts                  # Array presets & step-building utilities
    │   ├── catalog.test.ts             # Catalog & step generator tests
    │   ├── fullAudit.test.ts           # Full 57-algorithm & 8-language audit test suite
    │   ├── sorting/                    # elementary.ts, efficient.ts, nonComparison.ts, hybrid.ts
    │   ├── searching/                  # arraySearch.ts, hashing.ts, stringSearch.ts
    │   ├── graphs/                     # trees.ts, traversal.ts, shortestPath.ts, mstAndStructure.ts, graphPresets.ts
    │   └── paradigms/                  # greedy.ts, dp.ts, backtracking.ts, branchAndBound.ts
    ├── components/
    │   ├── layout/
    │   │   ├── TopBar.tsx              # Wordmark, breadcrumb, Mode Toggle, FX/Theme/Sound/Shortcuts
    │   │   └── AlgorithmCatalog.tsx    # Collapsible sidebar, live search, mastery badges, Reset Progress
    │   ├── workspace/
    │   │   ├── WorkspaceCanvas.tsx     # Center stage: InputToolbar, 2D/3D switcher, ControlsBar
    │   │   ├── InputToolbar.tsx        # Presets, custom array/target/string/graph inputs, auto-sort validation
    │   │   ├── ControlsBar.tsx         # Doom Explains CTA, Play/Pause, Step, Reset, Speed, 4-Color Legend
    │   │   ├── LearningCompanion.tsx   # Right panel: Narration, CodeViewer, MetricsCard / TestModePanel
    │   │   ├── CodeViewer.tsx          # 8-language Prism code viewer with synced line highlighting
    │   │   ├── MetricsCard.tsx         # Comparisons, writes, aux space, Big-O & stability table
    │   │   ├── TestModePanel.tsx       # Score, mistake replay, Quick Concept Quiz
    │   │   └── RaceWorkspace.tsx       # Dual-lane side-by-side Race / Compare workspace
    │   ├── doom/
    │   │   ├── DoomWalkthroughOverlay.tsx # Visual Novel dialogue box, typewriter, Error Boundary
    │   │   └── DoomPortrait.tsx        # 3:4 aspect white-bordered portrait with outer emerald glow
    │   ├── engines/
    │   │   ├── 2d/                     # ArrayBarEngine, BucketLanesEngine, GraphTreeEngine,
    │   │   │                           # SlidingTapeEngine, MatrixBoardEngine, ComplexityReference
    │   │   └── 3d/                     # ThreeStage (lazy-loaded Canvas), palette3d, Sorting3DScene,
    │   │                               # Search3DScene, Buckets3DScene, GraphTree3DScene,
    │   │                               # Matrix3DScene, Board3DScene
    │   └── ui/
    │       ├── AuthorCredits.tsx       # Creator credits & copyable Discord ID
    │       ├── CodecPrimitives.tsx     # Shared themed modal & HUD UI primitives
    │       ├── DoomMaskIcon.tsx        # Custom geometric Doctor Doom mask SVG logo
    │       ├── DoomParticlesCanvas.tsx # Ambient floating emerald arcane particles canvas
    │       └── ShortcutsModal.tsx      # Keyboard shortcuts reference modal
    ├── data/
    │   ├── quizzes.ts                  # Per-algorithm 2–3 question concept quizzes
    │   └── codeSnippets/               # builder.ts, index.ts, sorting.ts, sortingExtra.ts,
    │                                   # searching.ts, graphs.ts, paradigms.ts
    └── utils/
        ├── doomVoice.ts                # Formats StepFrame narration into Doom's dialogue lines
        ├── graphGeometry.ts            # Perimeter-trimmed edge endpoints & arrow vector math
        ├── raceConfig.ts               # Race categories, eligible algorithms, paired frame builder
        ├── sound.ts                    # Web Audio tick / swap / success / error chimes
        ├── treeLayout.ts               # Collision-free subtree-width layout for trees (e.g. Huffman)
        └── urlSync.ts                  # Query-string URL parsing & sharing helpers
```

---

## 3. Architecture & Core Engine

### Pure `StepFrame` Step Generator Pattern
Every algorithm in LocusVeda is implemented as a **pure function** registered in [`src/algorithms/registry.ts`](src/algorithms/registry.ts) (`generateFrames(algoId, input) -> StepFrame[]`). Rather than mutating UI components directly during execution, algorithms pre-compute an immutable timeline of `StepFrame` snapshots defined in [`src/types/algorithm.ts`](src/types/algorithm.ts):

```ts
export interface StepFrame {
  state: VisualState;                  // array | buckets | graph | tape | matrix | complexity-ref
  activeIndices: (number | string)[];        // Blue: inspecting / comparing
  pivotOrTargetIndices: (number | string)[]; // Yellow: pivot / target / key in focus
  swapOrRejectIndices: (number | string)[];  // Red: swap / backtrack / mismatch
  doneIndices: (number | string)[];          // Green: sorted / found / visited / finalized
  narration: string;                         // Plain-English explanation of the current step
  codeTag: string;                           // Maps to tagLines in CodeViewer for live line sync
  metrics: {
    comparisons: number;
    writes: number;
    auxSpace: string;
  };
  expectedAction?: ExpectedAction;           // Used by Test Yourself Mode to validate user moves
}
```

Because **2D Engines**, **Three.js 3D Scenes**, **Doom Explains**, **Race Mode**, **Learning Companion Narration**, and **Synced Code Highlighting** all consume the exact same `StepFrame[]` array from Zustand, forward/backward stepping, speed changes, and 2D ↔ 3D switching stay 100% deterministic and synchronized.

### Zustand State & `localStorage` Persistence
[`src/store/useLocusStore.ts`](src/store/useLocusStore.ts) drives all runtime state and persists user preferences under `localStorage['locusveda_v1']`:
- **Persisted fields:** `masteredIds`, `quizScores`, `recentArrays`, `codeLanguage`, `theme`, `speed`, `soundEnabled`, `viewMode`, and `fxEnabled`.
- **Reset Progress:** A dedicated **Reset Progress** action inside [`AlgorithmCatalog.tsx`](src/components/layout/AlgorithmCatalog.tsx) clears `masteredIds`, `quizScores`, and `recentArrays`.

### Responsive 3-Zone Workspace
Defined in [`src/App.tsx`](src/App.tsx):
1. **Top Bar (`TopBar.tsx`):** `LOCUS // VEDA` brand header with custom Doom mask icon (`CSE ALGORITHM PLAYGROUND`), active algorithm breadcrumb, primary Mode Toggle (`VISUALIZE` | `TEST YOURSELF` | `RACE`), and utility toggles (`FX`, Theme, Sound, Shortcuts `?`).
2. **Left Sidebar (`AlgorithmCatalog.tsx`):** Collapsible category sections across all 57 entries, live search filter (`Ctrl / ⌘ + K`), per-algorithm mastery checkmark badges, `Reset Progress`, and `AuthorCredits`.
3. **Center Stage (`WorkspaceCanvas.tsx` / `RaceWorkspace.tsx`):** Input Toolbar (presets + custom inputs + validation), 2D/3D viewport toggle (`2D` | `3D`), active visualization engine, and bottom Controls Bar (`Doom Explains` button immediately before `PLAY`, playback buttons, speed slider, and 4-color legend).
4. **Right Panel (`LearningCompanion.tsx`):** Narration log, 8-language Synced `CodeViewer`, and `MetricsCard` (swapping to `TestModePanel` when `appMode === 'test'`).
5. **Mobile View:** Collapses cleanly into 3 bottom/top switcher tabs: `Catalog` (`catalog`), `Stage` (`canvas`), and `Code & Info` (`learn`).

---

## 4. Visual Design System

### Dual Theme System (`src/index.css`)
- **Dark Mode (Default — Obsidian & Emerald Doom Terminal):**
  - Background void: `#010603`, primary panel: `#04120a`, secondary panel: `#071a0e`, bright ink: `#b6ffcc`, primary emerald accent: `#33ff77`.
  - Subtle terminal glassmorphism, radial emerald lighting, CRT scanlines (`.codec-scanlines`), and edge vignette (`.codec-vignette`).
- **Light Mode (High-Contrast Brushed Steel & Forest Emerald):**
  - Clean cool-gray canvas (`#f4f6f5`), crisp pure-white elevated panels (`#ffffff`), subtle `#d1dbd6` hairline borders, obsidian text (`#0f1a14`), slate-green metadata (`#41554a`), and forest emerald accents (`#059669`), with scanlines and dark vignettes disabled.

### Semantic 4-Color Highlight Palette

| Semantic Color | Dark Mode Hex | Light Mode Hex | Algorithmic Meaning |
| :--- | :--- | :--- | :--- |
| **Blue** | `#38bdf8` | `#2563eb` | Active / Comparing / Current pointer or node being inspected |
| **Yellow / Amber** | `#facc15` | `#d97706` | Pivot / Target / Boundary / Key in focus |
| **Red** | `#ff3b3b` | `#dc2626` | Swap / Mismatch / Backtrack / Discarded or rejected path |
| **Green** | `#33ff77` | `#059669` | Sorted / Found / Visited / Finalized / Correct answer |

### Custom Branding, Particles & Portrait Framing
- **Doctor Doom Mask Icon & Favicon:** Geometric hooded armored mask SVG in [`src/components/ui/DoomMaskIcon.tsx`](src/components/ui/DoomMaskIcon.tsx) and [`public/favicon.svg`](public/favicon.svg).
- **Ambient Arcane Particles (`DoomParticlesCanvas.tsx`):** Lightweight `<canvas>` layer rendering subtle emerald motes (respects `prefers-reduced-motion` and is toggleable via the top-bar `FX` button).
- **Doom Portrait (`DoomPortrait.tsx`):** Renders [`public/assets/doom/drdoom.png`](public/assets/doom/drdoom.png) inside a zero-padding `aspect-[3/4]` container (`border-2 border-white`, `object-cover object-top` edge-to-edge fit, outer emerald glow `box-shadow`, and automatic SVG mask fallback on load error).

---

## 5. Modes & Interactive Features

### Visualize Mode (2D & Three.js 3D)
- **5 Reusable 2D Visualization Engines** (`src/components/engines/2d/`):
  1. `ArrayBarEngine.tsx`: Renders **proportional vertical bars** for Sorting Techniques and **uniform equal-height boxes/tiles** with aligned `[index]` labels and pointer badges for Searching Techniques.
  2. `BucketLanesEngine.tsx`: Numbered lanes/slots for Counting, Radix, Bucket Sort, and Hash Tables.
  3. `GraphTreeEngine.tsx`: Interactive SVG nodes/edges using [`src/utils/graphGeometry.ts`](src/utils/graphGeometry.ts) (perimeter-trimmed line endpoints & flush directional arrowheads) and [`src/utils/treeLayout.ts`](src/utils/treeLayout.ts) (subtree-width layout preventing node collisions in BSTs and Huffman Coding).
  4. `SlidingTapeEngine.tsx`: Character tape alignment with LPS/hash auxiliary tables for string pattern matching.
  5. `MatrixBoardEngine.tsx`: Interactive 2D grids for Dynamic Programming tables, Floyd-Warshall, Greedy item tables, and Backtracking boards (N-Queens, Sudoku).
  - Plus `ComplexityReference.tsx`: Interactive Asymptotic Notation, Master Theorem, Amortized Analysis, and P/NP/NP-Complete reference view.
- **Lazy-Loaded 3D Stage** (`src/components/engines/3d/ThreeStage.tsx`):
  - Loaded via `React.lazy` + `Suspense` with a `WebGLErrorBoundary` and `OrbitControls` + one-click **Reset Camera**.
  - 6 specialized scenes: `Sorting3DScene`, `Search3DScene` (uniform 3D tiles + hovering target beacon), `Buckets3DScene`, `GraphTree3DScene`, `Matrix3DScene` (3D DP value heightmap), and `Board3DScene`.
  - Uses a grid-free transparent `<shadowMaterial depthWrite={false} />` floor and `depthTest={false}` / `renderOrder={10}` index labels so all `[0]..[n-1]` indices stay unclipped from every orbit angle.
- **Playback Controls (`ControlsBar.tsx`):** `Doom Explains` button, `Reset`, `Step Back`, `Play / Pause`, `Step Forward`, Speed Slider (`0.25x`–`4x`), and the 4-color legend.

### Test Yourself Mode
- Switchable between **Guided Practice** (instant feedback + subtle hints) and **Exam Mode** (scored evaluation at completion).
- Supports **`My values`** vs. **`Random set`**, **Undo Move**, **Hint**, and step-by-step interactive validation (`swap`, `pick-index`, `pick-node`, `pick-bucket`, `pick-cell`, `confirm-step`).
- Displays [`TestModePanel.tsx`](src/components/workspace/TestModePanel.tsx) with accuracy metrics, side-by-side mistake replay (*Your move* vs. *Expected move*), and a 2–3 question **Quick Concept Quiz** (`src/data/quizzes.ts`) that awards persistent mastery checkmarks.

### Race / Compare Mode
- Accessible from the **`RACE`** tab in the Top Bar (`RaceWorkspace.tsx`, `src/utils/raceConfig.ts`).
- Lets users pit two compatible algorithms head-to-head on the **exact same dataset** across 3 categories:
  - **Sorting Techniques** (comparison-based `array-bar` sorts)
  - **Searching Techniques** (array search engines, auto-sorting inputs when a contender requires sorted data)
  - **Graphs & Shortest Paths** (compatible graph traversal/path/MST/flow algorithms)
- Displays live step count, comparisons, writes, progress %, and a green **`WINNER`** badge upon completion.

### Doom Explains (Visual Novel Walkthrough)
- Triggered via **`DOOM EXPLAINS`** directly to the left of `PLAY` in `ControlsBar.tsx` (or keyboard shortcut `D`).
- Implemented in [`DoomWalkthroughOverlay.tsx`](src/components/doom/DoomWalkthroughOverlay.tsx) wrapped in `DoomErrorBoundary` for crash resilience.
- Pairs the `3:4` Doctor Doom portrait (`DoomPortrait.tsx`) with Doom-voiced dialogue formatted from each `StepFrame` (`src/utils/doomVoice.ts`), featuring a typewriter effect (click to reveal instantly), `← Back` / `Next →` buttons, synchronized canvas stepping behind the overlay, and quick-launch buttons into **Test Yourself** or **Race Mode** upon completion.

### Multi-Language Synced Code Viewer
- Implemented in [`src/components/workspace/CodeViewer.tsx`](src/components/workspace/CodeViewer.tsx) using `prism-react-renderer`.
- **8 Language Tabs:** `Pseudocode` | `C` | `C++` | `Java` | `Python` | `Rust` | `JS / TS` | `Go`.
- Highlights active execution lines dynamically by matching `frame.codeTag` against per-language `tagLines`.
- Includes an **Expand Code Drawer** modal toggle and a one-click **Copy** button for the active language tab.

### Keyboard Shortcuts (`src/components/ui/ShortcutsModal.tsx`)

| Key(s) | Action |
| :--- | :--- |
| `Space` | Play / Pause (or reveal/advance dialogue in Doom Walkthrough) |
| `→` / `←` | Step Forward / Step Backward |
| `R` | Reset current visualization or race |
| `V` | Switch to Visualize Mode |
| `T` | Switch to Test Yourself Mode |
| `C` | Switch to Compare / Race Mode |
| `D` | Toggle Doctor Doom Walkthrough |
| `M` | Mute / Unmute sound effects |
| `Ctrl / ⌘ + K` | Focus sidebar algorithm search |
| `?` | Open / close Keyboard Shortcuts modal |
| `Esc` | Close active overlay or modal |

*(Shortcuts automatically ignore keystrokes while typing inside inputs, textareas, or selects.)*

---

## 6. Complete Algorithm Catalog

All **57 catalog entries** defined in [`src/algorithms/registry.ts`](src/algorithms/registry.ts):

### 1. Sorting Techniques (12 Algorithms)

| Algorithm | ID | Subcategory | 2D / 3D Visualizer | Best | Average | Worst | Space |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Bubble Sort | `bubble-sort` | Elementary Sorts | `array-bar` (bars) / `sorting-3d` | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` |
| Selection Sort | `selection-sort` | Elementary Sorts | `array-bar` (bars) / `sorting-3d` | `O(n²)` | `O(n²)` | `O(n²)` | `O(1)` |
| Insertion Sort | `insertion-sort` | Elementary Sorts | `array-bar` (bars) / `sorting-3d` | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` |
| Merge Sort | `merge-sort` | Divide & Conquer / Efficient | `array-bar` (bars) / `sorting-3d` | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` |
| Quick Sort | `quick-sort` | Divide & Conquer / Efficient | `array-bar` (bars) / `sorting-3d` | `O(n log n)` | `O(n log n)` | `O(n²)` | `O(log n)` |
| Heap Sort | `heap-sort` | Divide & Conquer / Efficient | `array-bar` (bars) / `sorting-3d` | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(1)` |
| Shell Sort | `shell-sort` | Divide & Conquer / Efficient | `array-bar` (bars) / `sorting-3d` | `O(n log n)` | `O(n^1.3)` | `O(n²)` | `O(1)` |
| Counting Sort | `counting-sort` | Non-Comparison / Linear-Time | `bucket-lanes` / `buckets-3d` | `O(n + k)` | `O(n + k)` | `O(n + k)` | `O(n + k)` |
| Radix Sort | `radix-sort` | Non-Comparison / Linear-Time | `bucket-lanes` / `buckets-3d` | `O(d(n + b))` | `O(d(n + b))` | `O(d(n + b))` | `O(n + b)` |
| Bucket Sort | `bucket-sort` | Non-Comparison / Linear-Time | `bucket-lanes` / `buckets-3d` | `O(n + k)` | `O(n + k)` | `O(n²)` | `O(n + k)` |
| Timsort | `timsort` | Hybrid & Real-World | `array-bar` (bars) / `sorting-3d` | `O(n)` | `O(n log n)` | `O(n log n)` | `O(n)` |
| Introsort | `introsort` | Hybrid & Real-World | `array-bar` (bars) / `sorting-3d` | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(log n)` |

### 2. Searching Techniques (14 Algorithms)

| Algorithm | ID | Subcategory | 2D / 3D Visualizer | Best | Average | Worst | Space |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Linear Search | `linear-search` | Array & Sequence Searching | `array-bar` (uniform tiles) / `search-3d` | `O(1)` | `O(n)` | `O(n)` | `O(1)` |
| Binary Search | `binary-search` | Array & Sequence Searching | `array-bar` (uniform tiles) / `search-3d` | `O(1)` | `O(log n)` | `O(log n)` | `O(1)` |
| Jump Search | `jump-search` | Array & Sequence Searching | `array-bar` (uniform tiles) / `search-3d` | `O(1)` | `O(√n)` | `O(√n)` | `O(1)` |
| Interpolation Search | `interpolation-search` | Array & Sequence Searching | `array-bar` (uniform tiles) / `search-3d` | `O(1)` | `O(log log n)` | `O(n)` | `O(1)` |
| Exponential Search | `exponential-search` | Array & Sequence Searching | `array-bar` (uniform tiles) / `search-3d` | `O(1)` | `O(log i)` | `O(log n)` | `O(1)` |
| Ternary Search | `ternary-search` | Array & Sequence Searching | `array-bar` (uniform tiles) / `search-3d` | `O(1)` | `O(log₃ n)` | `O(log₃ n)` | `O(1)` |
| Hash Table (Chaining) | `hash-chaining` | Hashing | `bucket-lanes` / `buckets-3d` | `O(1)` | `O(1 + α)` | `O(n)` | `O(n + m)` |
| Hash Table (Linear Probing) | `hash-linear` | Hashing | `bucket-lanes` / `buckets-3d` | `O(1)` | `O(1/(1-α))` | `O(n)` | `O(m)` |
| Hash Table (Quadratic Probing) | `hash-quadratic` | Hashing | `bucket-lanes` / `buckets-3d` | `O(1)` | `O(1/(1-α))` | `O(n)` | `O(m)` |
| Hash Table (Double Hashing) | `hash-double` | Hashing | `bucket-lanes` / `buckets-3d` | `O(1)` | `O(1/(1-α))` | `O(n)` | `O(m)` |
| Naive Pattern Matching | `naive-string` | String Searching / Pattern Matching | `sliding-tape` / 2D only | `O(n)` | `O(n·m)` | `O(n·m)` | `O(1)` |
| KMP (Knuth-Morris-Pratt) | `kmp` | String Searching / Pattern Matching | `sliding-tape` / 2D only | `O(n + m)` | `O(n + m)` | `O(n + m)` | `O(m)` |
| Rabin-Karp | `rabin-karp` | String Searching / Pattern Matching | `sliding-tape` / 2D only | `O(n + m)` | `O(n + m)` | `O(n·m)` | `O(1)` |
| Boyer-Moore | `boyer-moore` | String Searching / Pattern Matching | `sliding-tape` / 2D only | `O(n / m)` | `O(n)` | `O(n·m)` | `O(\|Σ\|)` |

### 3. Trees & Graph Algorithms (15 Algorithms)

| Algorithm | ID | Subcategory | 2D / 3D Visualizer | Best | Average | Worst | Space |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Binary Search Tree (BST) | `bst-ops` | Tree Structures & Operations | `graph-tree` / `graph-3d` | `O(log n)` | `O(log n)` | `O(n)` | `O(n)` |
| Tree Traversals (In/Pre/Post) | `tree-traversals` | Tree Structures & Operations | `graph-tree` / `graph-3d` | `O(n)` | `O(n)` | `O(n)` | `O(h)` |
| Breadth-First Search (BFS) | `bfs` | Graph Search & Traversal | `graph-tree` / `graph-3d` | `O(V + E)` | `O(V + E)` | `O(V + E)` | `O(V)` |
| Depth-First Search (DFS) | `dfs` | Graph Search & Traversal | `graph-tree` / `graph-3d` | `O(V + E)` | `O(V + E)` | `O(V + E)` | `O(V)` |
| Iterative Deepening DFS | `iddfs` | Graph Search & Traversal | `graph-tree` / `graph-3d` | `O(b^d)` | `O(b^d)` | `O(b^d)` | `O(d)` |
| Best-First Search | `best-first` | Graph Search & Traversal | `graph-tree` / `graph-3d` | `O(E)` | `O(b^m)` | `O(b^m)` | `O(V)` |
| A* Search | `a-star` | Graph Search & Traversal | `graph-tree` / `graph-3d` | `O(E)` | `O(E log V)` | `O(b^d)` | `O(V)` |
| Dijkstra's Algorithm | `dijkstra` | Shortest Path | `graph-tree` / `graph-3d` | `O((V+E) log V)` | `O((V+E) log V)` | `O((V+E) log V)` | `O(V)` |
| Bellman-Ford | `bellman-ford` | Shortest Path | `graph-tree` / `graph-3d` | `O(E)` | `O(V·E)` | `O(V·E)` | `O(V)` |
| Floyd-Warshall | `floyd-warshall` | Shortest Path | `matrix-board` / `matrix-3d` | `O(V³)` | `O(V³)` | `O(V³)` | `O(V²)` |
| Prim's MST | `prims-mst` | Minimum Spanning Tree | `graph-tree` / `graph-3d` | `O(E log V)` | `O(E log V)` | `O(E log V)` | `O(V)` |
| Kruskal's MST (DSU) | `kruskals-mst` | Minimum Spanning Tree | `graph-tree` / `graph-3d` | `O(E log E)` | `O(E log E)` | `O(E log E)` | `O(V)` |
| Topological Sort (Kahn's) | `topological-sort` | Ordering & Structure | `graph-tree` / `graph-3d` | `O(V + E)` | `O(V + E)` | `O(V + E)` | `O(V)` |
| Strongly Connected Components | `scc` | Ordering & Structure | `graph-tree` / `graph-3d` | `O(V + E)` | `O(V + E)` | `O(V + E)` | `O(V)` |
| Network Flow (Ford-Fulkerson) | `ford-fulkerson` | Ordering & Structure | `graph-tree` / `graph-3d` | `O(E)` | `O(V·E²)` | `O(E·maxFlow)` | `O(V + E)` |

### 4. Algorithmic Paradigms (16 Entries)

| Algorithm | ID | Subcategory | 2D / 3D Visualizer | Best | Average | Worst | Space |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Activity Selection | `activity-selection` | Greedy Algorithms | `matrix-board` / 2D only | `O(n)` | `O(n log n)` | `O(n log n)` | `O(1)` |
| Huffman Coding | `huffman-coding` | Greedy Algorithms | `graph-tree` / `graph-3d` | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` |
| Fractional Knapsack | `fractional-knapsack` | Greedy Algorithms | `matrix-board` / 2D only | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(1)` |
| Job Sequencing with Deadlines | `job-sequencing` | Greedy Algorithms | `matrix-board` / 2D only | `O(n log n)` | `O(n²)` | `O(n²)` | `O(n)` |
| 0/1 Knapsack (DP) | `knapsack-01` | Dynamic Programming | `matrix-board` / `matrix-3d` | `O(n·W)` | `O(n·W)` | `O(n·W)` | `O(n·W)` |
| Longest Common Subsequence | `lcs` | Dynamic Programming | `matrix-board` / `matrix-3d` | `O(m·n)` | `O(m·n)` | `O(m·n)` | `O(m·n)` |
| Matrix Chain Multiplication | `matrix-chain` | Dynamic Programming | `matrix-board` / `matrix-3d` | `O(n³)` | `O(n³)` | `O(n³)` | `O(n²)` |
| Edit Distance (Levenshtein) | `edit-distance` | Dynamic Programming | `matrix-board` / `matrix-3d` | `O(m·n)` | `O(m·n)` | `O(m·n)` | `O(m·n)` |
| Coin Change (Min Coins) | `coin-change` | Dynamic Programming | `matrix-board` / `matrix-3d` | `O(n·A)` | `O(n·A)` | `O(n·A)` | `O(A)` |
| N-Queens | `n-queens` | Backtracking | `matrix-board` / `board-3d` | `O(N!)` | `O(N!)` | `O(N!)` | `O(N)` |
| Sudoku Solver | `sudoku-solver` | Backtracking | `matrix-board` / `board-3d` | `O(1)` | `O(9^m)` | `O(9^m)` | `O(N²)` |
| Graph Coloring (M-Coloring) | `graph-coloring` | Backtracking | `graph-tree` / `graph-3d` | `O(V)` | `O(m^V)` | `O(m^V)` | `O(V)` |
| Subset Sum | `subset-sum` | Backtracking | `matrix-board` / `matrix-3d` | `O(n)` | `O(n·T)` | `O(n·T)` | `O(n·T)` |
| Travelling Salesman (B&B) | `tsp-bnb` | Branch and Bound | `graph-tree` / `graph-3d` | `O(N²)` | `O(N!)` | `O(N!)` | `O(N!)` |
| 0/1 Knapsack (Branch & Bound) | `knapsack-bnb` | Branch and Bound | `matrix-board` / 2D only | `O(n)` | `O(2^n)` | `O(2^n)` | `O(n)` |
| Complexity & Master Theorem | `complexity-reference` | Complexity Reference | `complexity-ref` / 2D only | `O(1)` | `O(n log n)` | `O(2^n)` | `Ref` |

---

## 7. Local Development & Deployment

### Setup & Verification Commands

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server (http://localhost:5173)
npm run dev

# 3. Typecheck with TypeScript (tsc --noEmit)
npm run typecheck

# 4. Run Vitest algorithm & code-snippet audit suite
npm test

# 5. Build static production bundle (tsc -b && vite build -> dist/)
npm run build

# 6. Preview production bundle locally
npm run preview
```

### Vercel Static Deployment
LocusVeda is pre-configured for zero-config static deployment on Vercel via [`vercel.json`](vercel.json):
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Framework Preset:** `vite`
- **SPA Rewrite:** All routes (`/(.*)`) rewrite cleanly to `/index.html`, ensuring shareable `?algo=...&data=...` deep links work immediately on refresh.

### Static Asset Checklist
Verify these files in `public/` before deploying so Vite copies them into `dist/`:
- `public/favicon.svg` — Custom Doctor Doom mask icon linked in `index.html`.
- `public/assets/doom/drdoom.png` — Character portrait loaded by `DoomPortrait.tsx` at `/assets/doom/drdoom.png` (falls back gracefully to `DoomMaskIcon` if absent).
