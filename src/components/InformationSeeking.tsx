import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, GitCompare, ShieldCheck, RefreshCw } from 'lucide-react';
import { informationSeekingBehaviors } from '../data/paperData';

const iconMap = {
  Search,
  GitCompare,
  ShieldCheck,
  RefreshCw
};

export default function InformationSeeking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="behaviors" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
            Four Information-Seeking Behaviors
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass"
            style={{
              padding: 'var(--spacing-2xl)',
              marginBottom: 'var(--spacing-2xl)',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(0, 201, 167, 0.1))'
            }}
          >
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--color-text-muted)' }}>
              Unlike existing Wiki-based datasets that primarily test <strong>Evidence Gathering</strong>,
              WebPuzzle and real-world search environments require all four behaviors. This comprehensive
              approach better reflects realistic problem-solving with web search.
            </p>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--spacing-xl)'
            }}
          >
            {informationSeekingBehaviors.map((behavior, index) => {
              const IconComponent = iconMap[behavior.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={behavior.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.15, duration: 0.6 }}
                  className="glass glass-hover"
                  style={{
                    padding: 'var(--spacing-xl)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Background Number */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-20px',
                      right: '-20px',
                      fontSize: '8rem',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 900,
                      color: 'rgba(0, 255, 198, 0.05)',
                      lineHeight: 1,
                      zIndex: 0
                    }}
                  >
                    {index + 1}
                  </div>

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-md)',
                        marginBottom: 'var(--spacing-md)'
                      }}
                    >
                      <div
                        style={{
                          background: 'var(--color-surface)',
                          borderRadius: '50%',
                          padding: 'var(--spacing-md)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <IconComponent size={32} color="var(--color-accent)" />
                      </div>
                      <h3
                        style={{
                          fontSize: '1.125rem',
                          margin: 0,
                          flex: 1,
                          color: 'var(--color-accent)'
                        }}
                      >
                        {behavior.name}
                      </h3>
                    </div>

                    <p
                      style={{
                        color: 'var(--color-text-muted)',
                        marginBottom: 'var(--spacing-md)',
                        fontSize: '0.95rem',
                        lineHeight: '1.7'
                      }}
                    >
                      {behavior.description}
                    </p>

                    <div
                      style={{
                        background: 'var(--color-surface)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-md)',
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
                        Example
                      </div>
                      <p
                        style={{
                          fontSize: '0.875rem',
                          color: 'var(--color-text-muted)',
                          margin: 0,
                          fontStyle: 'italic'
                        }}
                      >
                        {behavior.example}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Key Takeaway */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="glass glow"
            style={{
              marginTop: 'var(--spacing-2xl)',
              padding: 'var(--spacing-2xl)',
              border: '2px solid var(--color-accent)',
              textAlign: 'center'
            }}
          >
            <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-accent)' }}>
              Why This Matters
            </h3>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--color-text-muted)', margin: 0 }}>
              Training on WebPuzzle's real-world environment forces models to develop all four behaviors
              naturally through RL. This leads to more robust, adaptive information-seeking capabilities that
              transfer to diverse tasks beyond simple question answering.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
