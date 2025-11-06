'use client';

import { useState } from 'react';
import { useArchiveStore } from '@/lib/store';
import { KnowledgeNode } from '@/lib/graph-engine';

export function ControlPanel() {
  const { createNode, createRelationship, graphEngine, exportGraph, importGraph } = useArchiveStore();
  const [nodeType, setNodeType] = useState<KnowledgeNode['type']>('concept');
  const [nodeLabel, setNodeLabel] = useState('');

  const handleCreateNode = () => {
    if (nodeLabel.trim()) {
      createNode(nodeType, nodeLabel.trim());
      setNodeLabel('');
    }
  };

  const handleExport = () => {
    const data = exportGraph();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `archive-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          importGraph(data);
        } catch (error) {
          console.error('Failed to import graph:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div style={styles.panel}>
      <h2 style={styles.title}>⚙️ Control Panel</h2>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Create Node</h3>
        <select
          value={nodeType}
          onChange={(e) => setNodeType(e.target.value as KnowledgeNode['type'])}
          style={styles.select}
        >
          <option value="character">Character</option>
          <option value="concept">Concept</option>
          <option value="dialogue">Dialogue</option>
          <option value="location">Location</option>
          <option value="event">Event</option>
          <option value="theme">Theme</option>
        </select>

        <input
          type="text"
          value={nodeLabel}
          onChange={(e) => setNodeLabel(e.target.value)}
          placeholder="Node label..."
          style={styles.input}
          onKeyPress={(e) => e.key === 'Enter' && handleCreateNode()}
        />

        <button onClick={handleCreateNode} style={styles.button}>
          Create Node
        </button>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Archive Management</h3>
        <button onClick={handleExport} style={styles.button}>
          Export Graph
        </button>
        <label style={styles.fileLabel}>
          Import Graph
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={styles.fileInput}
          />
        </label>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  panel: {
    background: 'rgba(20, 20, 30, 0.8)',
    borderRadius: '12px',
    padding: '20px',
    border: '1px solid #2a2a3f',
  },
  title: {
    fontSize: '1.3rem',
    marginBottom: '20px',
    color: '#00d4ff',
  },
  section: {
    marginBottom: '20px',
  },
  sectionTitle: {
    fontSize: '0.9rem',
    color: '#8a8a9f',
    marginBottom: '10px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  select: {
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    background: '#1a1a2e',
    border: '1px solid #3a3a5f',
    borderRadius: '6px',
    color: '#e0e0e0',
    fontSize: '14px',
  },
  input: {
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    background: '#1a1a2e',
    border: '1px solid #3a3a5f',
    borderRadius: '6px',
    color: '#e0e0e0',
    fontSize: '14px',
  },
  button: {
    width: '100%',
    padding: '10px',
    background: 'linear-gradient(90deg, #00d4ff, #7b2ff7)',
    border: 'none',
    borderRadius: '6px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  fileLabel: {
    display: 'block',
    width: '100%',
    padding: '10px',
    background: 'linear-gradient(90deg, #7b2ff7, #f23cff)',
    borderRadius: '6px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '600',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  fileInput: {
    display: 'none',
  },
};
