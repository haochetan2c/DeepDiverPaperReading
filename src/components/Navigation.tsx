import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { navSections } from '../data/paperData';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navSections.map(section => ({
        id: section.id,
        element: document.getElementById(section.id)
      }));

      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="glass"
      style={{
        position: 'fixed',
        left: 'var(--spacing-xl)',
        top: '50%',
        transform: 'translateY(-50%)',
        padding: 'var(--spacing-lg)',
        zIndex: 100,
        maxHeight: '80vh',
        overflowY: 'auto',
        width: '220px'
      }}
    >
      <div style={{ marginBottom: 'var(--spacing-md)' }}>
        <h4
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.875rem',
            color: 'var(--color-accent)',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            marginBottom: 'var(--spacing-md)'
          }}
        >
          Contents
        </h4>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {navSections.map((section, index) => (
          <motion.li
            key={section.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 + index * 0.1 }}
            style={{ marginBottom: 'var(--spacing-sm)' }}
          >
            <button
              onClick={() => handleClick(section.id)}
              style={{
                all: 'unset',
                display: 'block',
                width: '100%',
                padding: 'var(--spacing-sm)',
                fontSize: '0.875rem',
                color: activeSection === section.id ? 'var(--color-accent)' : 'var(--color-text-muted)',
                cursor: 'pointer',
                transition: 'all var(--transition-base)',
                borderLeft: `2px solid ${activeSection === section.id ? 'var(--color-accent)' : 'transparent'}`,
                paddingLeft: 'var(--spacing-md)',
                fontWeight: activeSection === section.id ? 600 : 400
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-accent)';
                e.currentTarget.style.paddingLeft = 'var(--spacing-lg)';
              }}
              onMouseLeave={(e) => {
                if (activeSection !== section.id) {
                  e.currentTarget.style.color = 'var(--color-text-muted)';
                }
                e.currentTarget.style.paddingLeft = 'var(--spacing-md)';
              }}
            >
              {section.title}
            </button>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
}
