import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Cpu, Zap, Target, TrendingUp, Award } from 'lucide-react';

export default function DeepDiverMethod() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="deepdiver"
      className="section"
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, var(--color-bg) 0%, rgba(124, 58, 237, 0.05) 100%)'
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
            DeepDiver: The Method
          </h2>

          {/* Training Pipeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass"
            style={{ padding: 'var(--spacing-2xl)', marginBottom: 'var(--spacing-2xl)' }}
          >
            <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-accent)' }}>
              Training Pipeline
            </h3>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-lg)',
                flexWrap: 'wrap',
                justifyContent: 'center'
              }}
            >
              {[
                { icon: Cpu, label: 'Cold-Start SFT', desc: '5.5k samples' },
                { icon: Zap, label: 'GRPO + Iterative RAG', desc: '5k WebPuzzle' },
                { icon: Target, label: 'Loose-to-Strict', desc: 'Reward scheduling' },
                { icon: Award, label: 'Search Intensity Scaling', desc: 'Emergent capability' }
              ].map((step, index) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.15, duration: 0.5 }}
                  style={{
                    textAlign: 'center',
                    flex: '1 1 200px',
                    position: 'relative'
                  }}
                >
                  <div
                    className="glass glass-hover"
                    style={{
                      padding: 'var(--spacing-xl)',
                      borderRadius: '50%',
                      width: '120px',
                      height: '120px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      margin: '0 auto var(--spacing-md)',
                      border: '2px solid var(--color-accent)'
                    }}
                  >
                    <step.icon size={48} color="var(--color-accent)" />
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 600,
                      marginBottom: 'var(--spacing-xs)',
                      fontSize: '1rem'
                    }}
                  >
                    {step.label}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    {step.desc}
                  </div>
                  {index < 3 && (
                    <div
                      style={{
                        position: 'absolute',
                        right: '-20px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-accent)',
                        fontSize: '2rem'
                      }}
                    >
                      →
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Components */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--spacing-lg)',
              marginBottom: 'var(--spacing-2xl)'
            }}
          >
            {[
              {
                title: 'Cold-Start SFT',
                description:
                  'Initialize with 2k WebPuzzle samples, 300 real-user questions, 2.2k reasoning problems, and 1k retrieval examples. Distills responses from DeepSeek-R1 to establish foundational search and reasoning capabilities.',
                color: 'var(--color-primary-light)'
              },
              {
                title: 'GRPO with Iterative RAG',
                description:
                  'Extends Group Relative Policy Optimization with iterative retrieval-augmented generation. Model alternates between reasoning and searching until reaching an acceptable answer. Loss mask distinguishes generated from retrieved tokens.',
                color: 'var(--color-aurora-1)'
              },
              {
                title: 'Extra Search Call Rewards',
                description:
                  'When no search-free rollouts solve a problem but search-enabled ones succeed, assign +1.0 reward. Teaches models to leverage external tools when internal knowledge is insufficient.',
                color: 'var(--color-accent)'
              },
              {
                title: 'Loose-to-Strict Grading',
                description:
                  'Start with loose grader (scores 1-10, ≥6 gets reward) to prevent early training collapse. Transition to strict grader (2 of 3 positive judgments required) for final quality assurance.',
                color: 'var(--color-purple)'
              }
            ].map((component, index) => (
              <motion.div
                key={component.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                className="glass glass-hover"
                style={{
                  padding: 'var(--spacing-xl)',
                  borderLeft: `4px solid ${component.color}`
                }}
              >
                <h4
                  style={{
                    fontSize: '1.25rem',
                    marginBottom: 'var(--spacing-md)',
                    color: component.color
                  }}
                >
                  {component.title}
                </h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                  {component.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Architecture Diagram Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="glass"
            style={{
              padding: 'var(--spacing-2xl)',
              textAlign: 'center'
            }}
          >
            <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-accent)' }}>
              GRPO with Iterative RAG Architecture
            </h3>
            <div
              style={{
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-2xl)',
                border: '2px dashed var(--glass-border)'
              }}
            >
              <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                <TrendingUp size={64} color="var(--color-accent)" />
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.875rem',
                  color: 'var(--color-text-muted)',
                  textAlign: 'left',
                  maxWidth: '600px',
                  margin: '0 auto'
                }}
              >
                <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                  <strong style={{ color: 'var(--color-accent)' }}>Loop:</strong> Reason → Search → Retrieve
                  → Reason ...
                </div>
                <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                  <strong style={{ color: 'var(--color-aurora-1)' }}>Mask:</strong> Retrieved text excluded
                  from loss calculation
                </div>
                <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                  <strong style={{ color: 'var(--color-purple)' }}>Update:</strong> GRPO refines LLM using
                  advantages from rewards
                </div>
                <div>
                  <strong style={{ color: 'var(--color-secondary)' }}>Reward:</strong> Format + Accuracy +
                  Extra Search Call
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
