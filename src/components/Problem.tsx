import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { XCircle, CheckCircle, TrendingUp } from 'lucide-react';

export default function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="problem"
      className="section"
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, var(--color-bg) 0%, rgba(15, 76, 117, 0.1) 100%)'
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
            The Problem: Fixed Approaches in Dynamic Environments
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--spacing-xl)',
              marginBottom: 'var(--spacing-2xl)'
            }}
          >
            {/* Prompting-Based Limitations */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="glass"
              style={{ padding: 'var(--spacing-xl)' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-md)',
                  marginBottom: 'var(--spacing-md)'
                }}
              >
                <XCircle size={32} color="var(--color-error)" />
                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Prompting-Based Methods</h3>
              </div>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-md)' }}>
                Leverage predefined rules or in-context learning, forcing LLMs to follow specific pipelines.
              </p>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  color: 'var(--color-text-muted)',
                  fontSize: '0.95rem'
                }}
              >
                <li style={{ marginBottom: 'var(--spacing-sm)' }}>
                  ❌ Fixed reasoning flow limits adaptability
                </li>
                <li style={{ marginBottom: 'var(--spacing-sm)' }}>
                  ❌ Cannot adjust to complex, dynamic problems
                </li>
                <li>❌ Poor generalization to unseen scenarios</li>
              </ul>
            </motion.div>

            {/* SFT Limitations */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="glass"
              style={{ padding: 'var(--spacing-xl)' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-md)',
                  marginBottom: 'var(--spacing-md)'
                }}
              >
                <XCircle size={32} color="var(--color-warning)" />
                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Supervised Fine-Tuning</h3>
              </div>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-md)' }}>
                Train models to improve retrieval and reasoning, but internalize patterns from training corpus.
              </p>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  color: 'var(--color-text-muted)',
                  fontSize: '0.95rem'
                }}
              >
                <li style={{ marginBottom: 'var(--spacing-sm)' }}>
                  ⚠️ Tied to training corpus patterns
                </li>
                <li style={{ marginBottom: 'var(--spacing-sm)' }}>
                  ⚠️ Limited to seen task distributions
                </li>
                <li>⚠️ Struggles with dynamic situations</li>
              </ul>
            </motion.div>
          </div>

          {/* The Solution Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="glass glow"
            style={{
              padding: 'var(--spacing-2xl)',
              background: 'linear-gradient(135deg, rgba(0, 255, 198, 0.1), rgba(102, 126, 234, 0.1))',
              border: '2px solid var(--color-accent)'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 'var(--spacing-lg)',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ flex: '0 0 auto' }}>
                <CheckCircle size={48} color="var(--color-accent)" />
              </div>
              <div style={{ flex: '1 1 300px' }}>
                <h3
                  style={{
                    fontSize: '1.5rem',
                    marginBottom: 'var(--spacing-md)',
                    color: 'var(--color-accent)'
                  }}
                >
                  The DeepDiver Solution
                </h3>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: 'var(--spacing-md)' }}>
                  Reinforcement learning enables <strong>adaptive search intensity scaling</strong> — models
                  learn to dynamically adjust search depth and frequency based on problem complexity and their
                  own uncertainty.
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: 'var(--spacing-lg)',
                    flexWrap: 'wrap',
                    marginTop: 'var(--spacing-lg)'
                  }}
                >
                  {[
                    { label: 'Adaptive Behavior', value: '✓' },
                    { label: 'Real-World Training', value: '✓' },
                    { label: 'Emergent Capabilities', value: '✓' }
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                      style={{ textAlign: 'center' }}
                    >
                      <div
                        style={{
                          fontSize: '2rem',
                          color: 'var(--color-accent)',
                          marginBottom: 'var(--spacing-xs)'
                        }}
                      >
                        {item.value}
                      </div>
                      <div
                        style={{
                          fontSize: '0.875rem',
                          color: 'var(--color-text-muted)',
                          fontFamily: 'var(--font-heading)'
                        }}
                      >
                        {item.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Comparison Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            style={{ marginTop: 'var(--spacing-2xl)', textAlign: 'center' }}
          >
            <div
              className="glass"
              style={{
                padding: 'var(--spacing-xl)',
                display: 'inline-block',
                maxWidth: '600px'
              }}
            >
              <TrendingUp size={64} color="var(--color-accent)" style={{ marginBottom: 'var(--spacing-md)' }} />
              <h4 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-accent)' }}>
                Performance Leap
              </h4>
              <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
                7B parameter models trained with DeepDiver achieve performance comparable to{' '}
                <strong style={{ color: 'var(--color-accent)' }}>671B DeepSeek-R1</strong> on real-world web
                tasks through adaptive search intensity scaling.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
