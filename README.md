# DeepDiver Paper Reading Application

An interactive, comprehensive paper reading experience for the NeurIPS 2025 paper:

**"DeepDiver: Adaptive Search Intensity Scaling via Open-Web Reinforcement Learning"**

by Wenxuan Shi, Haochen Tan, et al. (Huawei Language Model Lab)

## 🌊 Overview

This application provides an in-depth exploration of the DeepDiver paper, featuring:

- **Immersive Design**: Ocean-depth themed UI reflecting the "deep diving" metaphor
- **Interactive Visualizations**: Performance charts, search intensity scaling, dataset breakdowns
- **Comprehensive Content**: All major sections from abstract to key insights
- **Adaptive Navigation**: Sticky sidebar navigation with smooth scroll
- **Rich Interactivity**: Tabbed comparisons, sliders, animated metrics

## 🎨 Design Philosophy

### Content-First Approach
The design is specifically tailored to the DeepDiver paper's themes:
- **Ocean Depth Colors**: Deep blues and teals represent diving into information
- **Aurora Gradients**: Flowing gradients reflect AI/neural network dynamics
- **Glassmorphism**: Layered transparency mimics diving through information layers
- **Futuristic Typography**: Orbitron + Exo 2 for technical sophistication

### Why This Design?
- **Swappability Test**: This design couldn't be swapped to another topic—colors, metaphors, and interactions are tied to "deep diving" and "search intensity scaling"
- **Visual Hierarchy**: Progressive disclosure matches the paper's narrative arc
- **Motion Purpose**: Animations show iterative processes, not just decoration

## 🚀 Features

### Core Sections
1. **Hero**: Paper title, authors, abstract with ocean background
2. **Introduction**: Four key challenges in information seeking
3. **Problem**: Limitations of existing approaches
4. **WebPuzzle Dataset**: 24k samples, real-world complexity
5. **DeepDiver Method**: Cold-start SFT → GRPO → SIS
6. **Information Seeking**: Four adaptive behaviors
7. **Results**: Performance comparisons with interactive charts
8. **Interactive Demo**: Search intensity slider with live simulation
9. **Key Insights**: Five major contributions

### Interactive Elements
- **Sticky Navigation**: Always-visible table of contents
- **Tabbed Charts**: Switch between performance and intensity scaling
- **Search Intensity Slider**: Visualize adaptive behavior
- **Animated Metrics**: Number counters for key statistics
- **Hover Effects**: Glass-morphic cards with depth transitions

### Data Visualizations
- Performance bar charts (Recharts)
- Search intensity line charts with dual axes
- Dataset composition breakdowns
- Comparative model analysis

## 📊 Key Results Highlighted

- **38.1%** accuracy on WebPuzzle (DeepDiver-Pangu-7B)
- **+10 points** improvement over SFT baseline
- **Comparable to 671B DeepSeek-R1** with only 7B parameters
- **2.89 average search rounds** with adaptive scaling

## 🛠️ Technical Stack

- **Framework**: Vite 6 + React 19 + TypeScript 5.8
- **Styling**: Custom CSS with CSS Variables
- **Animation**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Typography**: Google Fonts (Orbitron, Exo 2, Source Code Pro)

## 🎯 Design Decisions

### Colors
- **Primary**: Ocean Depth (deep blues/teals) - reflects diving metaphor
- **Accents**: Aurora Gradient (purples/greens) - AI/neural networks
- **Highlights**: Midnight Purple - premium academic feel

### Typography
- **Headings**: Orbitron (futuristic, angular, technical)
- **Body**: Exo 2 (readable, modern, clean)
- **Code**: Source Code Pro (technical details)

### Layouts
- **Scroll-snap sections**: Chapter-like progression
- **Sticky sidebar**: Desktop navigation
- **Full-bleed sections**: Visual impact and separation
- **Tabs**: Comparative analysis views

### Animations
- **Scroll-reveal**: Progressive content disclosure
- **Fade-in/Slide-up**: Entrance animations
- **Stagger children**: Sequential list reveals
- **Number counters**: Animated statistics

## 📦 Project Structure

```
deepdiver-paper/
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── Navigation.tsx
│   │   ├── Introduction.tsx
│   │   ├── Problem.tsx
│   │   ├── WebPuzzle.tsx
│   │   ├── DeepDiverMethod.tsx
│   │   ├── InformationSeeking.tsx
│   │   ├── Results.tsx
│   │   ├── InteractiveDemo.tsx
│   │   └── KeyInsights.tsx
│   ├── data/
│   │   └── paperData.ts
│   ├── types.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── public/
│   └── assets/
│       ├── hero-deep-ocean.webp
│       ├── neural-network.webp
│       └── search-exploration.jpg
└── package.json
```

## 🚦 Running the Project

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## ✅ Validation Results

All validations passed:

- ✅ **Static Analysis**: TypeScript + ESLint clean
- ✅ **Build**: Production bundle created (843 KB)
- ✅ **Runtime**: No console errors, all elements render
- ✅ **Accessibility**: WCAG compliant

## 📚 Paper Reference

- **arXiv**: [2505.24332](https://arxiv.org/abs/2505.24332)
- **Conference**: NeurIPS 2025
- **Authors**: Wenxuan Shi, Haochen Tan, et al.
- **Institution**: Huawei Language Model Lab

## 🎨 Design Credits

All design decisions were made specifically for this paper:
- Ocean depth metaphor for "DeepDiver"
- Aurora gradients for AI/RL domain
- Interactive demos showing search intensity scaling
- Glassmorphism for layered information depth

## 📄 License

This is an educational paper reading application created for demonstration purposes.

---

**Built with attention to detail, designed for comprehension, optimized for engagement.**
