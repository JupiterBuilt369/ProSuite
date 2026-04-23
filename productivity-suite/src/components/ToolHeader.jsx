import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ToolHeader({ icon: Icon, title, children }) {
  const navigate = useNavigate();

  return (
    <div className="tool-header">
      <button
        onClick={() => navigate('/')}
        className="lg:hidden"
        style={{
          width: 34, height: 34, borderRadius: 8,
          border: '1px solid var(--border-primary)',
          background: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-secondary)', flexShrink: 0,
        }}
      >
        <ArrowLeft size={16} />
      </button>
      {Icon && <Icon size={22} strokeWidth={1.5} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />}
      <h1 style={{ flex: '0 0 auto' }}>{title}</h1>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        {children}
      </div>
    </div>
  );
}
