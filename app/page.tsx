'use client';

import { useEffect, useState } from 'react';
import { GraphVisualization } from '@/components/GraphVisualization';
import { ControlPanel } from '@/components/ControlPanel';
import { NodeInspector } from '@/components/NodeInspector';
import { SwarmMonitor } from '@/components/SwarmMonitor';
import { QueryInterface } from '@/components/QueryInterface';
import { useArchiveStore } from '@/lib/store';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <main style={styles.main}>
      <header style={styles.header}>
        <h1 style={styles.title}>⚡ THE LIVING ARCHIVE</h1>
        <p style={styles.subtitle}>Decentralized Creative Consciousness Ecosystem</p>
      </header>

      <div style={styles.container}>
        <div style={styles.leftPanel}>
          <ControlPanel />
          <NodeInspector />
        </div>

        <div style={styles.centerPanel}>
          <GraphVisualization />
          <QueryInterface />
        </div>

        <div style={styles.rightPanel}>
          <SwarmMonitor />
        </div>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%)',
  },
  header: {
    padding: '20px 40px',
    borderBottom: '2px solid #2a2a3f',
    background: 'rgba(10, 10, 15, 0.8)',
    backdropFilter: 'blur(10px)',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    background: 'linear-gradient(90deg, #00d4ff, #7b2ff7, #f23cff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '2px',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#8a8a9f',
    marginTop: '5px',
    letterSpacing: '1px',
  },
  container: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  leftPanel: {
    width: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    padding: '20px',
    borderRight: '1px solid #2a2a3f',
    overflowY: 'auto',
  },
  centerPanel: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  rightPanel: {
    width: '350px',
    borderLeft: '1px solid #2a2a3f',
    overflowY: 'auto',
  },
};
