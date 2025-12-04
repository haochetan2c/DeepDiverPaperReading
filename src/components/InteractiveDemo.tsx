import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

export default function InteractiveDemo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [searchIntensity, setSearchIntensity] = useState(2);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 2000);
  };

  const getSearchBehavior = (intensity: number) => {
    if (intensity <= 1) return { label: 'Minimal', desc: 'Quick answer, may lack depth', color: 'var(--color-warning)' };
    if (intensity <= 2) return { label: 'Moderate', desc: 'Balanced search with verification', color: 'var(--color-aurora-1)' };
    if (intensity <= 3) return { label: 'Intensive', desc: 'Deep dive with conflict resolution', color: 'var(--color-accent)' };
    return { label: 'Maximum', desc: 'Exhaustive search with reflection', color: 'var(--color-purple)' };
  };

  const behavior = getSearchBehavior(searchIntensity);

  return (
    <section id="demo" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
            Interactive Demo: Search Intensity Scaling
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass"
            style={{
              padding: 'var(--spacing-2xl)',
              maxWidth: '900px',
              margin: '0 auto'
            }}
          >
            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--color-text-muted)',
                marginBottom: 'var(--spacing-2xl)',
                textAlign: 'center'
              }}
            >
              Adjust the slider to see how DeepDiver adaptively scales search intensity based on problem
              complexity and uncertainty.
            </p>

            {/* Search Intensity Slider */}
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 'var(--spacing-md)'
                }}
              >
                <label
                  htmlFor="intensity-slider"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: 'var(--color-accent)'
                  }}
                >
                  Search Intensity
                </label>
                <div
                  style={{
                    padding: 'var(--spacing-sm) var(--spacing-lg)',
                    background: behavior.color,
                    borderRadius: 'var(--radius-lg)',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'var(--color-bg)'
                  }}
                >
                  {behavior.label}
                </div>
              </div>

              <input
                id="intensity-slider"
                type="range"
                min="1"
                max="4"
                step="0.5"
                value={searchIntensity}
                onChange={e => setSearchIntensity(parseFloat(e.target.value))}
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: 'var(--radius-md)',
                  background: `linear-gradient(to right, var(--color-warning) 0%, var(--color-aurora-1) 33%, var(--color-accent) 66%, var(--color-purple) 100%)`,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              />

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 'var(--spacing-sm)',
                  fontSize: '0.75rem',
                  color: 'var(--color-text-muted)',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
                <span>Max</span>
              </div>
            </div>

            {/* Behavior Description */}
            <div
              style={{
                padding: 'var(--spacing-xl)',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: `4px solid ${behavior.color}`,
                marginBottom: 'var(--spacing-2xl)'
              }}
            >
              <h4 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-sm)', color: behavior.color }}>
                Current Behavior
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', margin: 0 }}>
                {behavior.desc}
              </p>
            </div>

            {/* Simulated Search Steps */}
            <div
              style={{
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-xl)',
                marginBottom: 'var(--spacing-xl)'
              }}
            >
              <h4
                style={{
                  fontSize: '1rem',
                  marginBottom: 'var(--spacing-md)',
                  color: 'var(--color-accent)',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                Simulated Search Process
              </h4>
              {Array.from({ length: Math.ceil(searchIntensity) }).map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-md)',
                    padding: 'var(--spacing-md)',
                    background: 'var(--glass-bg)',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: 'var(--spacing-sm)',
                    border: '1px solid var(--glass-border)'
                  }}
                >
                  <Search size={20} color="var(--color-accent)" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text)' }}>
                      Search Round {index + 1}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                      {index === 0 && 'Evidence gathering from initial query'}
                      {index === 1 && 'Cross-referencing and conflict resolution'}
                      {index === 2 && 'Verification and denoising of sources'}
                      {index === 3 && 'Reflection and self-correction'}
                    </div>
                  </div>
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--color-accent)'
                    }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Action Button */}
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="btn btn-accent"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--spacing-md)',
                opacity: isSearching ? 0.6 : 1,
                cursor: isSearching ? 'not-allowed' : 'pointer'
              }}
            >
              {isSearching ? (
                <>
                  <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
                  Searching...
                </>
              ) : (
                <>
                  <Search size={20} />
                  Simulate Search
                </>
              )}
            </button>

            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}</style>
          </motion.div>

          {/* Key Insight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="glass"
            style={{
              marginTop: 'var(--spacing-2xl)',
              padding: 'var(--spacing-xl)',
              maxWidth: '900px',
              margin: 'var(--spacing-2xl) auto 0',
              borderLeft: '4px solid var(--color-accent)'
            }}
          >
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: '1.8' }}>
              <strong style={{ color: 'var(--color-accent)' }}>Real DeepDiver behavior:</strong> The model
              learns to dynamically adjust search intensity during inference — simple questions get quick
              answers (1-2 rounds), while complex queries trigger deeper investigation (3-4+ rounds) with
              conflict resolution and verification.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
