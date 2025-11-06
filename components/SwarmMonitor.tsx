'use client';

import { useEffect, useState } from 'react';
import { useArchiveStore } from '@/lib/store';

export function SwarmMonitor() {
  const { getSwarmStatus } = useArchiveStore();
  const [status, setStatus] = useState(getSwarmStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getSwarmStatus());
    }, 1000);

    return () => clearInterval(interval);
  }, [getSwarmStatus]);

  return (
    <div style={styles.panel}>
      <h2 style={styles.title}>🐝 Swarm Consciousness</h2>

      <div style={styles.stats}>
        <div style={styles.stat}>
          <div style={styles.statLabel}>Total Agents</div>
          <div style={styles.statValue}>{status.totalAgents}</div>
        </div>

        <div style={styles.stat}>
          <div style={styles.statLabel}>Active Agents</div>
          <div style={styles.statValue}>{status.activeAgents}</div>
        </div>

        <div style={styles.stat}>
          <div style={styles.statLabel}>Total Tasks</div>
          <div style={styles.statValue}>{status.totalTasks}</div>
        </div>

        <div style={styles.stat}>
          <div style={styles.statLabel}>Completed</div>
          <div style={styles.statValue}>{status.completedTasks}</div>
        </div>
      </div>

      <div style={styles.integralSection}>
        <h3 style={styles.integralTitle}>Context Integral</h3>
        <div style={styles.integralValue}>
          ∫(N<sub>i</sub> ↔ N<sub>j</sub>) dσ = {status.contextIntegral.toFixed(2)}
        </div>
        <p style={styles.integralDesc}>
          Total relational value across all knowledge nodes
        </p>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Agent Distribution</h3>
        <AgentTypeList />
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Recent Activity</h3>
        <RecentTasks />
      </div>
    </div>
  );
}

function AgentTypeList() {
  const agentTypes = [
    { type: 'orchestrator', count: 1, icon: '🎯' },
    { type: 'character-analyst', count: 6, icon: '👤' },
    { type: 'theme-explorer', count: 6, icon: '🌟' },
    { type: 'dialogue-crafter', count: 6, icon: '💬' },
    { type: 'world-builder', count: 6, icon: '🌍' },
    { type: 'pattern-detector', count: 6, icon: '🔍' },
    { type: 'contradiction-resolver', count: 6, icon: '⚖️' },
    { type: 'narrative-synthesizer', count: 5, icon: '📚' },
    { type: 'emotional-resonance', count: 5, icon: '💫' },
    { type: 'temporal-mapper', count: 5, icon: '⏰' },
  ];

  return (
    <div style={styles.agentList}>
      {agentTypes.map((agent) => (
        <div key={agent.type} style={styles.agentItem}>
          <span style={styles.agentIcon}>{agent.icon}</span>
          <span style={styles.agentType}>{agent.type}</span>
          <span style={styles.agentCount}>×{agent.count}</span>
        </div>
      ))}
    </div>
  );
}

function RecentTasks() {
  const { swarmConsciousness } = useArchiveStore();
  const tasks = swarmConsciousness.getAllTasks().slice(-5).reverse();

  return (
    <div style={styles.taskList}>
      {tasks.length === 0 ? (
        <p style={styles.noTasks}>No tasks yet. Submit a query below.</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} style={styles.taskItem}>
            <div style={styles.taskHeader}>
              <span style={styles.taskStatus}>
                {task.status === 'completed' ? '✓' : '⋯'}
              </span>
              <span style={styles.taskQuery}>{task.query}</span>
            </div>
            <div style={styles.taskDetails}>
              <span style={styles.taskDetail}>
                {task.decomposedSubtasks.length} subtasks
              </span>
              <span style={styles.taskDetail}>
                {task.results.length} results
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  panel: {
    padding: '20px',
    height: '100%',
    overflowY: 'auto',
  },
  title: {
    fontSize: '1.3rem',
    marginBottom: '20px',
    color: '#00d4ff',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '20px',
  },
  stat: {
    padding: '12px',
    background: 'rgba(20, 20, 30, 0.8)',
    borderRadius: '8px',
    border: '1px solid #2a2a3f',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#8a8a9f',
    marginBottom: '4px',
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: '1.5rem',
    color: '#00ff88',
    fontWeight: '700',
  },
  integralSection: {
    padding: '15px',
    background: 'linear-gradient(135deg, rgba(123, 47, 247, 0.2), rgba(0, 212, 255, 0.2))',
    borderRadius: '8px',
    border: '1px solid rgba(123, 47, 247, 0.5)',
    marginBottom: '20px',
  },
  integralTitle: {
    fontSize: '0.9rem',
    color: '#8a8a9f',
    marginBottom: '8px',
    textTransform: 'uppercase',
  },
  integralValue: {
    fontSize: '1.3rem',
    color: '#7b2ff7',
    fontWeight: '700',
    marginBottom: '8px',
  },
  integralDesc: {
    fontSize: '0.75rem',
    color: '#8a8a9f',
    lineHeight: '1.4',
  },
  section: {
    marginBottom: '20px',
  },
  sectionTitle: {
    fontSize: '0.85rem',
    color: '#8a8a9f',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  agentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  agentItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px',
    background: 'rgba(20, 20, 30, 0.6)',
    borderRadius: '6px',
    fontSize: '0.8rem',
  },
  agentIcon: {
    fontSize: '1.2rem',
  },
  agentType: {
    flex: 1,
    color: '#b0b0c0',
  },
  agentCount: {
    color: '#00ff88',
    fontWeight: '600',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  noTasks: {
    color: '#6a6a7f',
    fontStyle: 'italic',
    fontSize: '0.85rem',
  },
  taskItem: {
    padding: '10px',
    background: 'rgba(20, 20, 30, 0.6)',
    borderRadius: '6px',
    border: '1px solid #2a2a3f',
  },
  taskHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '6px',
  },
  taskStatus: {
    fontSize: '1rem',
    color: '#00ff88',
  },
  taskQuery: {
    flex: 1,
    color: '#e0e0e0',
    fontSize: '0.85rem',
    lineHeight: '1.3',
  },
  taskDetails: {
    display: 'flex',
    gap: '12px',
  },
  taskDetail: {
    fontSize: '0.7rem',
    color: '#8a8a9f',
  },
};
