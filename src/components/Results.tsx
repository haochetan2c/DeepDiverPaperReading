import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { performanceData, searchIntensityData } from '../data/paperData';

export default function Results() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState<'performance' | 'intensity'>('performance');

  const trainedModels = performanceData.filter(d => d.category === 'trained');
  const withRAG = performanceData.filter(d => d.category === 'with-rag');

  return (
    <section
      id="results"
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
            Experimental Results
          </h2>

          {/* Key Results Summary */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 'var(--spacing-lg)',
              marginBottom: 'var(--spacing-2xl)'
            }}
          >
            {[
              {
                label: 'WebPuzzle Accuracy',
                value: '38.1%',
                subtext: 'DeepDiver-Pangu-7B',
                color: 'var(--color-accent)'
              },
              {
                label: 'vs. DeepSeek-R1',
                value: '37.1%',
                subtext: '671B params with RAG',
                color: 'var(--color-aurora-1)'
              },
              {
                label: 'Improvement over SFT',
                value: '+10 pts',
                subtext: 'Qwen2.5-7B baseline',
                color: 'var(--color-secondary)'
              },
              {
                label: 'Search Rounds',
                value: '2.89',
                subtext: 'Adaptive scaling',
                color: 'var(--color-purple)'
              }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="glass glass-hover"
                style={{
                  padding: 'var(--spacing-xl)',
                  textAlign: 'center',
                  borderTop: `4px solid ${stat.color}`
                }}
              >
                <div
                  style={{
                    fontSize: '2.5rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    color: stat.color,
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

          {/* Tabbed Charts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="glass"
            style={{ padding: 'var(--spacing-2xl)' }}
          >
            {/* Tabs */}
            <div
              style={{
                display: 'flex',
                gap: 'var(--spacing-md)',
                marginBottom: 'var(--spacing-xl)',
                borderBottom: '2px solid var(--glass-border)'
              }}
            >
              {[
                { id: 'performance' as const, label: 'Model Performance' },
                { id: 'intensity' as const, label: 'Search Intensity Scaling' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    all: 'unset',
                    padding: 'var(--spacing-md) var(--spacing-lg)',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    borderBottom: `3px solid ${activeTab === tab.id ? 'var(--color-accent)' : 'transparent'}`,
                    color: activeTab === tab.id ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    transition: 'all var(--transition-base)',
                    marginBottom: '-2px'
                  }}
                  onMouseEnter={e => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.color = 'var(--color-text)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.color = 'var(--color-text-muted)';
                    }
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Performance Chart */}
            {activeTab === 'performance' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-accent)' }}>
                  WebPuzzle Performance: Trained Models vs. Baselines
                </h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={[...withRAG.slice(-1), ...trainedModels]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(227, 242, 253, 0.1)" />
                    <XAxis
                      dataKey="model"
                      stroke="var(--color-text-muted)"
                      style={{ fontSize: '0.75rem' }}
                      angle={-15}
                      textAnchor="end"
                      height={100}
                    />
                    <YAxis
                      stroke="var(--color-text-muted)"
                      style={{ fontSize: '0.875rem' }}
                      label={{
                        value: 'Accuracy (%)',
                        angle: -90,
                        position: 'insideLeft',
                        style: { fill: 'var(--color-text-muted)' }
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-surface)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text)'
                      }}
                    />
                    <Legend wrapperStyle={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }} />
                    <Bar dataKey="webPuzzle" fill="var(--color-accent)" name="WebPuzzle" />
                    <Bar dataKey="cSimpleQA" fill="var(--color-aurora-1)" name="C-SimpleQA-500" />
                    <Bar dataKey="frames" fill="var(--color-purple)" name="FRAMES-zh-230" />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>
            )}

            {/* Search Intensity Chart */}
            {activeTab === 'intensity' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-accent)' }}>
                  Search Intensity Scaling During Training
                </h3>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={searchIntensityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(227, 242, 253, 0.1)" />
                    <XAxis
                      dataKey="step"
                      stroke="var(--color-text-muted)"
                      style={{ fontSize: '0.875rem' }}
                      label={{
                        value: 'Training Step',
                        position: 'insideBottom',
                        offset: -5,
                        style: { fill: 'var(--color-text-muted)' }
                      }}
                    />
                    <YAxis
                      yAxisId="left"
                      stroke="var(--color-accent)"
                      style={{ fontSize: '0.875rem' }}
                      label={{
                        value: 'Reward',
                        angle: -90,
                        position: 'insideLeft',
                        style: { fill: 'var(--color-accent)' }
                      }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      stroke="var(--color-aurora-1)"
                      style={{ fontSize: '0.875rem' }}
                      label={{
                        value: 'Search Rounds',
                        angle: 90,
                        position: 'insideRight',
                        style: { fill: 'var(--color-aurora-1)' }
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-surface)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text)'
                      }}
                    />
                    <Legend wrapperStyle={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }} />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="reward"
                      stroke="var(--color-accent)"
                      strokeWidth={3}
                      dot={{ fill: 'var(--color-accent)', r: 5 }}
                      name="LLM Grader Reward"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="searchRounds"
                      stroke="var(--color-aurora-1)"
                      strokeWidth={3}
                      dot={{ fill: 'var(--color-aurora-1)', r: 5 }}
                      name="Search Rounds"
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div
                  style={{
                    marginTop: 'var(--spacing-lg)',
                    padding: 'var(--spacing-md)',
                    background: 'var(--color-surface)',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '4px solid var(--color-accent)'
                  }}
                >
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', margin: 0 }}>
                    <strong style={{ color: 'var(--color-accent)' }}>Key Observation:</strong> As training
                    progresses and rewards increase, the model learns to perform more search rounds. This
                    demonstrates emergent <strong>Search Intensity Scaling</strong> — the model adaptively
                    increases search depth based on problem complexity.
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
