import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Introduction from './components/Introduction';
import Problem from './components/Problem';
import WebPuzzle from './components/WebPuzzle';
import DeepDiverMethod from './components/DeepDiverMethod';
import InformationSeeking from './components/InformationSeeking';
import Results from './components/Results';
import InteractiveDemo from './components/InteractiveDemo';
import KeyInsights from './components/KeyInsights';

export default function App() {
  return (
    <div style={{ position: 'relative' }}>
      {/* Navigation - only show on larger screens */}
      <div style={{ display: window.innerWidth > 1024 ? 'block' : 'none' }}>
        <Navigation />
      </div>

      {/* Main Content */}
      <main style={{ marginLeft: window.innerWidth > 1024 ? '280px' : '0' }}>
        <Hero />
        <Introduction />
        <Problem />
        <WebPuzzle />
        <DeepDiverMethod />
        <InformationSeeking />
        <Results />
        <InteractiveDemo />
        <KeyInsights />
      </main>

      {/* Footer */}
      <footer
        style={{
          padding: 'var(--spacing-2xl)',
          textAlign: 'center',
          borderTop: '1px solid var(--glass-border)',
          marginLeft: window.innerWidth > 1024 ? '280px' : '0'
        }}
      >
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', margin: 0 }}>
          DeepDiver: Adaptive Search Intensity Scaling via Open-Web Reinforcement Learning
          <br />
          <a
            href="https://arxiv.org/abs/2505.24332"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--color-accent)',
              textDecoration: 'none',
              marginTop: 'var(--spacing-sm)',
              display: 'inline-block'
            }}
          >
            arXiv:2505.24332
          </a>
          {' • '}
          <span style={{ color: 'var(--color-secondary)' }}>NeurIPS 2025</span>
          {' • '}
          <span>Huawei Language Model Lab</span>
        </p>
      </footer>
    </div>
  );
}
