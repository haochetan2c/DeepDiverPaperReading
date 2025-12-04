import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Database, Globe, BookMarked, Target } from 'lucide-react';
import { datasetStats } from '../data/paperData';

export default function WebPuzzle() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const chartData = datasetStats.slice(0, 3).map(stat => ({
    name: stat.name,
    samples: stat.samples,
    easy: stat.difficulty?.easy || 0,
    medium: stat.difficulty?.medium || 0,
    hard: stat.difficulty?.hard || 0
  }));

  const colors = ['var(--color-accent)', 'var(--color-aurora-1)', 'var(--color-purple)'];

  return (
    <section id="webpuzzle" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
            WebPuzzle: A Real-World Benchmark
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 'var(--spacing-lg)',
              marginBottom: 'var(--spacing-2xl)'
            }}
          >
            {[
              { icon: Database, label: 'Total Samples', value: '24,000', subtext: 'Training set' },
              { icon: Target, label: 'Test Samples', value: '275', subtext: 'Human-annotated' },
              { icon: Globe, label: 'Open-Domain', value: '17,500', subtext: 'Real web queries' },
              { icon: BookMarked, label: 'Wiki-Based', value: '6,000', subtext: 'Validated riddles' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="glass glass-hover"
                style={{
                  padding: 'var(--spacing-xl)',
                  textAlign: 'center'
                }}
              >
                <stat.icon
                  size={48}
                  color="var(--color-accent)"
                  style={{ marginBottom: 'var(--spacing-md)' }}
                />
                <div
                  style={{
                    fontSize: '2.5rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    color: 'var(--color-accent)',
                    marginBottom: 'var(--spacing-xs)'
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    marginBottom: 'var(--spacing-xs)',
                    color: 'var(--color-text)'
                  }}
                >
                  {stat.label}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                  {stat.subtext}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dataset Composition Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="glass"
            style={{ padding: 'var(--spacing-2xl)', marginBottom: 'var(--spacing-2xl)' }}
          >
            <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-accent)' }}>
              Dataset Composition by Type
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(227, 242, 253, 0.1)" />
                <XAxis
                  dataKey="name"
                  stroke="var(--color-text-muted)"
                  style={{ fontSize: '0.875rem' }}
                />
                <YAxis stroke="var(--color-text-muted)" style={{ fontSize: '0.875rem' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--color-text)'
                  }}
                />
                <Legend
                  wrapperStyle={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}
                />
                <Bar dataKey="samples" fill="var(--color-primary-light)" name="Total Samples">
                  {chartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Key Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-accent)' }}>
              What Makes WebPuzzle Different?
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--spacing-lg)'
              }}
            >
              {[
                {
                  title: 'Real-World Complexity',
                  description:
                    'Unlike clean Wikipedia datasets, WebPuzzle includes noisy, inconsistent, and unreliable sources from the open web.'
                },
                {
                  title: 'Difficulty Tagging',
                  description:
                    'Each problem is tagged as easy/medium/hard using pass@k evaluation, enabling adaptive curriculum learning during RL training.'
                },
                {
                  title: 'Two Generation Approaches',
                  description:
                    'Cross-page QA extracts facts to generate inverted questions. Riddle creation obfuscates entity attributes for challenging problems.'
                },
                {
                  title: 'Human-Annotated Test Set',
                  description:
                    '275 test samples manually annotated by 5 experts using open-web search engines, ensuring meaningful evaluation.'
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                  className="glass glass-hover"
                  style={{ padding: 'var(--spacing-xl)' }}
                >
                  <h4
                    style={{
                      fontSize: '1.125rem',
                      marginBottom: 'var(--spacing-md)',
                      color: 'var(--color-accent)'
                    }}
                  >
                    {feature.title}
                  </h4>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', margin: 0 }}>
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
