import { useState } from 'react';
import { Layout, Plus, Trash2, GripVertical } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

const DEFAULT_COLUMNS = [
  { id: 'backlog', title: 'Backlog', cards: [] },
  { id: 'todo', title: 'To Do', cards: [] },
  { id: 'doing', title: 'In Progress', cards: [] },
  { id: 'done', title: 'Done', cards: [] },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useLocalStorage('kanban', DEFAULT_COLUMNS);
  const [dragItem, setDragItem] = useState(null);
  const [editCard, setEditCard] = useState(null);

  const addCard = (colId) => {
    setColumns(columns.map(col =>
      col.id === colId ? { ...col, cards: [...col.cards, { id: generateId(), text: 'New task', labels: [] }] } : col
    ));
  };

  const updateCard = (colId, cardId, text) => {
    setColumns(columns.map(col =>
      col.id === colId ? { ...col, cards: col.cards.map(c => c.id === cardId ? { ...c, text } : c) } : col
    ));
  };

  const deleteCard = (colId, cardId) => {
    setColumns(columns.map(col =>
      col.id === colId ? { ...col, cards: col.cards.filter(c => c.id !== cardId) } : col
    ));
  };

  const handleDragStart = (colId, cardId) => setDragItem({ colId, cardId });

  const handleDrop = (targetColId) => {
    if (!dragItem) return;
    const { colId: srcColId, cardId } = dragItem;
    if (srcColId === targetColId) { setDragItem(null); return; }

    const srcCol = columns.find(c => c.id === srcColId);
    const card = srcCol.cards.find(c => c.id === cardId);
    setColumns(columns.map(col => {
      if (col.id === srcColId) return { ...col, cards: col.cards.filter(c => c.id !== cardId) };
      if (col.id === targetColId) return { ...col, cards: [...col.cards, card] };
      return col;
    }));
    setDragItem(null);
  };

  return (
    <div className="tool-page-wide">
      <ToolHeader icon={Layout} title="Kanban Board" />

      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 16 }}>
        {columns.map(col => (
          <div
            key={col.id}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(col.id)}
            style={{
              width: 270, flexShrink: 0, background: 'var(--bg-secondary)',
              border: '1px solid var(--border-primary)', borderRadius: 14, padding: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <h3 style={{ fontSize: 13, fontWeight: 600 }}>{col.title}</h3>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: 99 }}>
                {col.cards.length}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minHeight: 180 }}>
              {col.cards.map(card => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => handleDragStart(col.id, card.id)}
                  style={{
                    background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)',
                    borderRadius: 10, padding: 12, cursor: 'grab',
                    transition: 'border-color 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <GripVertical size={14} style={{ color: 'var(--text-muted)', marginTop: 2, flexShrink: 0, opacity: 0.5 }} />
                    {editCard === card.id ? (
                      <input
                        autoFocus
                        value={card.text}
                        onChange={e => updateCard(col.id, card.id, e.target.value)}
                        onBlur={() => setEditCard(null)}
                        onKeyDown={e => e.key === 'Enter' && setEditCard(null)}
                        style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: 13, flex: 1, color: 'var(--text-primary)' }}
                      />
                    ) : (
                      <span onClick={() => setEditCard(card.id)} style={{ fontSize: 13, flex: 1, cursor: 'text' }}>{card.text}</span>
                    )}
                    <button
                      onClick={() => deleteCard(col.id, card.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4, flexShrink: 0 }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => addCard(col.id)}
              style={{
                width: '100%', marginTop: 10, padding: '8px 0', fontSize: 13,
                color: 'var(--text-muted)', background: 'none', border: 'none',
                cursor: 'pointer', borderRadius: 8, display: 'flex',
                alignItems: 'center', justifyContent: 'center', gap: 6,
                transition: 'color 0.15s ease',
              }}
            >
              <Plus size={14} /> Add Card
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
