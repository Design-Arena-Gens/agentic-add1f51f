'use client';

import { useArchiveStore } from '@/lib/store';

export function NodeInspector() {
  const { selectedNode, graphEngine } = useArchiveStore();

  if (!selectedNode) {
    return (
      <div style={styles.panel}>
        <h2 style={styles.title}>🔍 Node Inspector</h2>
        <p style={styles.placeholder}>Select a node to inspect</p>
      </div>
    );
  }

  const relationships = graphEngine.getRelationships(selectedNode.id);
  const connectedNodes = graphEngine.findConnectedNodes(selectedNode.id, 1);

  return (
    <div style={styles.panel}>
      <h2 style={styles.title}>🔍 Node Inspector</h2>

      <div style={styles.section}>
        <div style={styles.badge}>{selectedNode.type}</div>
        <h3 style={styles.nodeLabel}>{selectedNode.label}</h3>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Properties</h4>
        <div style={styles.properties}>
          {Object.entries(selectedNode.properties).map(([key, value]) => (
            <div key={key} style={styles.property}>
              <span style={styles.propertyKey}>{key}:</span>
              <span style={styles.propertyValue}>
                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>
          Relationships ({relationships.length})
        </h4>
        <div style={styles.relationships}>
          {relationships.map((rel) => (
            <div key={rel.id} style={styles.relationship}>
              <span style={styles.relationType}>{rel.type}</span>
              <span style={styles.relationshipWeight}>
                weight: {rel.weight.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>
          Swarm Contributions ({selectedNode.swarmContributions.length})
        </h4>
        <div style={styles.contributions}>
          {selectedNode.swarmContributions.slice(-3).reverse().map((contrib, idx) => (
            <div key={idx} style={styles.contribution}>
              <div style={styles.contributionHeader}>
                <span style={styles.agentType}>{contrib.agentType}</span>
                <span style={styles.confidence}>
                  {(contrib.confidence * 100).toFixed(0)}%
                </span>
              </div>
              <p style={styles.contributionText}>{contrib.contribution}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.stats}>
        <div style={styles.stat}>
          <div style={styles.statLabel}>Connected Nodes</div>
          <div style={styles.statValue}>{connectedNodes.size - 1}</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statLabel}>Created</div>
          <div style={styles.statValue}>
            {new Date(selectedNode.createdAt).toLocaleDateString()}
          </div>
        </div>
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
    maxHeight: '600px',
    overflowY: 'auto',
  },
  title: {
    fontSize: '1.3rem',
    marginBottom: '20px',
    color: '#00d4ff',
  },
  placeholder: {
    color: '#6a6a7f',
    fontStyle: 'italic',
  },
  section: {
    marginBottom: '20px',
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    background: 'rgba(123, 47, 247, 0.3)',
    borderRadius: '12px',
    fontSize: '0.75rem',
    color: '#7b2ff7',
    textTransform: 'uppercase',
    marginBottom: '8px',
  },
  nodeLabel: {
    fontSize: '1.2rem',
    color: '#e0e0e0',
    marginTop: '8px',
  },
  sectionTitle: {
    fontSize: '0.85rem',
    color: '#8a8a9f',
    marginBottom: '10px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  properties: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  property: {
    display: 'flex',
    gap: '8px',
    fontSize: '0.85rem',
  },
  propertyKey: {
    color: '#00d4ff',
    fontWeight: '600',
  },
  propertyValue: {
    color: '#b0b0c0',
  },
  relationships: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  relationship: {
    padding: '8px',
    background: 'rgba(58, 58, 95, 0.3)',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'space-between',
  },
  relationType: {
    color: '#f23cff',
    fontSize: '0.85rem',
  },
  relationshipWeight: {
    color: '#8a8a9f',
    fontSize: '0.75rem',
  },
  contributions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  contribution: {
    padding: '10px',
    background: 'rgba(0, 212, 255, 0.1)',
    borderRadius: '6px',
    border: '1px solid rgba(0, 212, 255, 0.3)',
  },
  contributionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '6px',
  },
  agentType: {
    color: '#00d4ff',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  confidence: {
    color: '#00ff88',
    fontSize: '0.75rem',
  },
  contributionText: {
    color: '#b0b0c0',
    fontSize: '0.8rem',
    lineHeight: '1.4',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginTop: '20px',
  },
  stat: {
    padding: '12px',
    background: 'rgba(58, 58, 95, 0.3)',
    borderRadius: '6px',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#8a8a9f',
    marginBottom: '4px',
  },
  statValue: {
    fontSize: '1.1rem',
    color: '#00ff88',
    fontWeight: '600',
  },
};
