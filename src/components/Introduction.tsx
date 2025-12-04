import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, Brain, Search, AlertCircle } from 'lucide-react';

export default function Introduction() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="introduction" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
            Introduction
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--spacing-lg)',
              marginBottom: 'var(--spacing-2xl)'
            }}
          >
            {[
              {
                icon: BookOpen,
                title: 'Information Seeking',
                description: 'A fundamental cognitive skill involving iterative evidence gathering, reflective reasoning, and resolving conflicting information.'
              },
              {
                icon: Brain,
                title: 'LLM Challenge',
                description: 'Despite advances in AI, LLMs struggle to determine when and what information to seek, verify evidence relevance, and reason over noisy contexts.'
              },
              {
                icon: Search,
                title: 'Iterative RAG',
                description: 'Retrieval-Augmented Generation frameworks alternate between retrieval and reasoning, but existing approaches are limited by fixed prompts or training corpora.'
              },
              {
                icon: AlertCircle,
                title: 'Real-World Gap',
                description: 'Most methods train on clean Wikipedia data, failing to generalize to noisy, inconsistent, and unreliable real-world web sources.'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                className="glass glass-hover"
                style={{ padding: 'var(--spacing-xl)' }}
              >
                <item.icon
                  size={40}
                  color="var(--color-accent)"
                  style={{ marginBottom: 'var(--spacing-md)' }}
                />
                <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-sm)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Key Quote */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="glass"
            style={{
              padding: 'var(--spacing-2xl)',
              borderLeft: '4px solid var(--color-accent)',
              background: 'linear-gradient(135deg, var(--glass-bg), rgba(0, 201, 167, 0.05))'
            }}
          >
            <p
              style={{
                fontSize: '1.25rem',
                fontStyle: 'italic',
                color: 'var(--color-text)',
                lineHeight: '1.8',
                margin: 0
              }}
            >
              "Recently, reinforcement learning has been applied to enhance inference-time reasoning in
              LLMs, enabling iterative refinement and exploration. However, these works predominantly
              train and evaluate on well-structured datasets like HotpotQA, limiting generalizability to
              realistic, open-ended information-seeking scenarios."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
