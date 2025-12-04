import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb, TrendingUp, Zap, Award, Target } from 'lucide-react';
import { keyInsights } from '../data/paperData';

const iconMap = [TrendingUp, Zap, Award, Target, Lightbulb];

export default function KeyInsights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="insights"
      className="section"
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, var(--color-bg) 0%, rgba(124, 58, 237, 0.1) 100%)'
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
            Key Insights & Contributions
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--spacing-xl)'
            }}
          >
            {keyInsights.map((insight, index) => {
              const IconComponent = iconMap[index];
              return (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
                  className="glass glass-hover"
                  style={{
                    padding: 'var(--spacing-xl)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Background Icon */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-40px',
                      right: '-40px',
                      opacity: 0.05,
                      zIndex: 0
                    }}
                  >
                    <IconComponent size={200} color="var(--color-accent)" />
                  </div>

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '60px',
                        height: '60px',
                        background: 'var(--color-surface)',
                        borderRadius: '50%',
                        marginBottom: 'var(--spacing-md)',
                        border: '2px solid var(--color-accent)'
                      }}
                    >
                      <IconComponent size={32} color="var(--color-accent)" />
                    </div>

                    <h3
                      style={{
                        fontSize: '1.25rem',
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--color-accent)'
                      }}
                    >
                      {insight.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: 'var(--spacing-md)',
                        lineHeight: '1.7'
                      }}
                    >
                      {insight.description}
                    </p>

                    <div
                      style={{
                        padding: 'var(--spacing-md)',
                        background: 'var(--color-surface)',
                        borderRadius: 'var(--radius-md)',
                        borderLeft: '3px solid var(--color-accent)'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.75rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          color: 'var(--color-accent)',
                          marginBottom: 'var(--spacing-xs)',
                          fontFamily: 'var(--font-heading)'
                        }}
                      >
                        Impact
                      </div>
                      <p
                        style={{
                          fontSize: '0.875rem',
                          color: 'var(--color-text)',
                          margin: 0,
                          lineHeight: '1.6'
                        }}
                      >
                        {insight.impact}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Conclusion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="glass glow"
            style={{
              marginTop: 'var(--spacing-3xl)',
              padding: 'var(--spacing-2xl)',
              border: '2px solid var(--color-accent)',
              textAlign: 'center'
            }}
          >
            <Lightbulb size={64} color="var(--color-accent)" style={{ marginBottom: 'var(--spacing-md)' }} />
            <h3
              style={{
                fontSize: '1.75rem',
                marginBottom: 'var(--spacing-md)',
                color: 'var(--color-accent)'
              }}
            >
              The Future of Adaptive Information Seeking
            </h3>
            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: 'var(--color-text-muted)',
                maxWidth: '800px',
                margin: '0 auto var(--spacing-lg)'
              }}
            >
              DeepDiver demonstrates that reinforcement learning can cultivate emergent adaptive behaviors in
              LLMs. By training on realistic web environments, models learn to dynamically scale their search
              efforts, verify information, resolve conflicts, and self-correct—capabilities essential for
              trustworthy AI systems in real-world applications.
            </p>
            <div
              style={{
                display: 'flex',
                gap: 'var(--spacing-md)',
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginTop: 'var(--spacing-xl)'
              }}
            >
              <a
                href="https://arxiv.org/abs/2505.24332"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Read Full Paper
              </a>
              <a href="#hero" className="btn btn-accent">
                Back to Top
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
