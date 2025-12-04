# TODO: DeepDiver Paper Reading Application

## Goal & Stack
Create a comprehensive and in-depth interactive paper reading application for the NeurIPS 2025 paper "DeepDiver: Adaptive Search Intensity Scaling via Open-Web Reinforcement Learning" by Huawei. 

**Stack**: Vite + React 19 + TypeScript | UI: Custom with Tailwind + Framer Motion | State: Zustand | Viz: Recharts | Icons: Lucide React

## Design Decisions

### Styles: gradient_aurora + glassmorphism + dark_premium + futuristic + neo_minimalism
**WHY**: This paper is about *deep diving* into web search using RL. The ocean depth metaphor combined with aurora gradients reflects both the "diving deep" concept and the AI/ML domain. Glassmorphism creates layered depth (like diving through information layers). Dark premium provides sophistication for academic content. Futuristic elements reflect cutting-edge RL research. Neo-minimalism ensures readability despite visual richness.

### Layouts: scroll_snap_sections + sticky_sidebar + tabs_panel + full_bleed
**WHY**: Paper reading requires progressive disclosure. Scroll-snap sections create chapter-like experience (Introduction → Method → Results → Analysis). Sticky sidebar for navigation through dense content. Tabs for comparing different aspects (Baselines vs DeepDiver, Different datasets). Full-bleed sections for visual impact and clear separation.

### Typography: sci_fi_tech (primary) + modern_sans (fallback)
**WHY**: Orbitron + Exo 2 creates futuristic tech aesthetic matching the AI/RL domain, but NOT generic. This specific paper is about advanced search algorithms - the angular, technical letterforms reflect computational sophistication. Modern_sans as fallback ensures readability for long-form content.

### Colors: ocean_depth (primary) + aurora_gradient (accents) + midnight_purple (highlights)
**WHY**: "DeepDiver" literally evokes ocean diving - deep blues/teals create immersive depth. Aurora gradients for AI/neural network vibes (flowing, dynamic, intelligent). Midnight purple for premium academic feel. This combination is specific to the diving/search metaphor and couldn't be swapped to another paper topic.

### Animations: scroll_reveal + fade_in + slide_up + stagger_children + number_counter + skeleton_shimmer
**WHY**: Scroll-reveal for progressive content disclosure (mimics diving deeper). Stagger for showing iterative search steps. Number counters for performance metrics (37.6% accuracy, search rounds). Skeleton shimmer for loading paper sections. All animations serve the narrative of progressive exploration.

## Features

### Core Content
- [√] Hero section with paper title, authors, abstract, and key visual
- [√] Introduction section explaining the problem and motivation
- [√] Method section with WebPuzzle dataset and DeepDiver framework details
- [√] Results section with performance comparisons and visualizations
- [√] Interactive search intensity scaling demonstration
- [√] Key insights and takeaways section

### Interactive Elements
- [√] Sticky navigation sidebar with section links
- [√] Tabbed comparison views (Baselines vs DeepDiver)
- [√] Interactive search intensity slider/demo
- [√] Animated performance metrics with number counters
- [√] Expandable/collapsible detailed sections
- [√] Visual diagrams of the four information-seeking behaviors

### Data Visualization
- [√] Performance comparison bar charts (Table 1 results)
- [√] Search intensity vs reward correlation (Figure 4)
- [√] Dataset composition visualization (WebPuzzle breakdown)
- [√] Model architecture diagram (GRPO with iterative RAG)

### Polish & UX
- [√] Smooth scroll-snap between major sections
- [√] Glass-morphic cards for content blocks
- [√] Aurora gradient backgrounds with depth
- [√] Responsive design (desktop + tablet + mobile)
- [√] Loading states with skeleton screens
- [√] Hover effects on interactive elements

## Images
- [√] Deep ocean/underwater research theme → public/assets/hero-deep-ocean.jpg
- [√] Neural network/AI visualization → public/assets/neural-network.jpg
- [√] Search/exploration concept → public/assets/search-exploration.jpg

## Validation
- [√] Static (after Phase 1 - core components)
- [√] Build (after Phase 2 - all features)
- [√] Full 4-stage (before task_done)

## Technical Notes
- Paper source: arXiv:2505.24332
- Full paper extracted to: deepdiver_paper_full.txt (1509 lines, 17494 words)
- Key concepts: Search Intensity Scaling (SIS), WebPuzzle dataset, GRPO, Four information-seeking behaviors
- Performance: 7B models achieve 37.6-38.1% on WebPuzzle (comparable to 671B DeepSeek-R1)
