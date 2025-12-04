import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { paperMetadata } from '../data/paperData';

export default function Hero() {
  return (
    <section id="hero" className="section flex-center" style={{ position: 'relative' }}>
      {/* Background Image with Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/assets/hero-deep-ocean.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
          zIndex: 0
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(10, 25, 41, 0.7) 0%, rgba(10, 25, 41, 0.95) 100%)',
          zIndex: 0
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Conference Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{
              display: 'inline-block',
              marginBottom: 'var(--spacing-lg)',
              padding: 'var(--spacing-sm) var(--spacing-lg)',
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--radius-xl)',
              fontSize: '0.875rem',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }}
          >
            <span className="gradient-text">{paperMetadata.conference}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="gradient-text"
            style={{ marginBottom: 'var(--spacing-xl)' }}
          >
            {paperMetadata.title}
          </motion.h1>

          {/* Authors */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={{
              marginBottom: 'var(--spacing-lg)',
              fontSize: '1rem',
              color: 'var(--color-text-muted)'
            }}
          >
            {paperMetadata.authors.slice(0, 3).join(' • ')}
            <span style={{ color: 'var(--color-accent)' }}> et al.</span>
          </motion.div>

          {/* Affiliation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{
              marginBottom: 'var(--spacing-2xl)',
              fontSize: '0.95rem',
              color: 'var(--color-secondary)',
              fontFamily: 'var(--font-heading)'
            }}
          >
            {paperMetadata.affiliation}
          </motion.div>

          {/* Abstract */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="glass"
            style={{
              maxWidth: '900px',
              margin: '0 auto var(--spacing-2xl)',
              padding: 'var(--spacing-xl)',
              textAlign: 'left'
            }}
          >
            <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-accent)' }}>
              Abstract
            </h3>
            <p style={{ fontSize: '1rem', lineHeight: '1.8', color: 'var(--color-text-muted)' }}>
              {paperMetadata.abstract}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            style={{
              display: 'flex',
              gap: 'var(--spacing-md)',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: 'var(--spacing-2xl)'
            }}
          >
            <a
              href={`https://arxiv.org/abs/${paperMetadata.arxivId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Read on arXiv
            </a>
            <a href="#deepdiver" className="btn btn-accent">
              Explore Method
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            style={{ marginTop: 'var(--spacing-3xl)' }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ display: 'inline-block' }}
            >
              <ArrowDown size={32} color="var(--color-accent)" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
