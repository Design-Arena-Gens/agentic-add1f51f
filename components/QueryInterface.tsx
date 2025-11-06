'use client';

import { useState } from 'react';
import { useArchiveStore } from '@/lib/store';

export function QueryInterface() {
  const [query, setQuery] = useState('');
  const { processQuery, isProcessing, graphEngine } = useArchiveStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isProcessing) {
      const nodes = graphEngine.getAllNodes();
      const contextNodeIds = nodes.slice(0, 3).map(n => n.id);
      await processQuery(query.trim(), contextNodeIds);
      setQuery('');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Query the Living Archive... (e.g., 'Explore themes of identity' or 'Analyze character relationships')"
          style={styles.input}
          disabled={isProcessing}
        />
        <button
          type="submit"
          style={{
            ...styles.button,
            ...(isProcessing ? styles.buttonDisabled : {}),
          }}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <span style={styles.spinner}>⚡</span>
              Processing...
            </>
          ) : (
            '🚀 Submit Query'
          )}
        </button>
      </form>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '20px',
    background: 'rgba(10, 10, 15, 0.9)',
    borderTop: '2px solid #2a2a3f',
  },
  form: {
    display: 'flex',
    gap: '12px',
  },
  input: {
    flex: 1,
    padding: '14px 20px',
    background: '#1a1a2e',
    border: '2px solid #3a3a5f',
    borderRadius: '8px',
    color: '#e0e0e0',
    fontSize: '14px',
    transition: 'border-color 0.3s',
  },
  button: {
    padding: '14px 30px',
    background: 'linear-gradient(90deg, #00d4ff, #7b2ff7)',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  spinner: {
    animation: 'pulse 1s infinite',
  },
};
