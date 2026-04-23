import { useState } from 'react';
import { BarChart3, Plus, Check, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

export default function HabitTracker() {
  const [habits, setHabits] = useLocalStorage('habits', []);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const today = new Date().toISOString().split('T')[0];

  const addHabit = () => {
    if (!name.trim()) return;
    setHabits([...habits, { id: generateId(), name: name.trim(), completions: {} }]);
    setName('');
    setShowForm(false);
  };

  const toggleDay = (habitId, date) => {
    setHabits(habits.map(h => {
      if (h.id !== habitId) return h;
      const completions = { ...h.completions };
      completions[date] = !completions[date];
      return { ...h, completions };
    }));
  };

  const deleteHabit = id => setHabits(habits.filter(h => h.id !== id));

  const getStreak = (habit) => {
    let streak = 0;
    const d = new Date();
    while (true) {
      const key = d.toISOString().split('T')[0];
      if (habit.completions[key]) { streak++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return streak;
  };

  const dayNames = last7.map(d => new Date(d).toLocaleDateString('en', { weekday: 'short' }));

  return (
    <div className="tool-page">
      <ToolHeader icon={BarChart3} title="Habit Tracker">
        <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm"><Plus size={14} /> Add Habit</button>
      </ToolHeader>

      {showForm && (
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="New habit" className="input-field" style={{ flex: 1 }} onKeyDown={e => e.key === 'Enter' && addHabit()} />
          <button onClick={addHabit} className="btn-primary">Add</button>
        </div>
      )}

      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr repeat(7, 48px) 56px 36px', gap: 0, alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--border-primary)' }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Habit</span>
          {dayNames.map((d, i) => (
            <span key={i} style={{ fontSize: 11, fontWeight: 500, textAlign: 'center', color: last7[i] === today ? '#fff' : 'var(--text-muted)' }}>{d}</span>
          ))}
          <span style={{ fontSize: 11, fontWeight: 500, textAlign: 'center', color: 'var(--text-muted)' }}>Streak</span>
          <span />
        </div>

        {/* Rows */}
        {habits.map(habit => (
          <div key={habit.id} style={{ display: 'grid', gridTemplateColumns: '1fr repeat(7, 48px) 56px 36px', gap: 0, alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--border-primary)', transition: 'background 0.15s' }}>
            <span style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{habit.name}</span>
            {last7.map(date => (
              <div key={date} style={{ display: 'flex', justifyContent: 'center' }}>
                <button
                  onClick={() => toggleDay(habit.id, date)}
                  style={{
                    width: 30, height: 30, borderRadius: 8, border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.15s',
                    background: habit.completions[date] ? '#fff' : 'var(--bg-tertiary)',
                    color: habit.completions[date] ? '#000' : 'transparent',
                  }}
                >
                  {habit.completions[date] && <Check size={14} strokeWidth={3} />}
                </button>
              </div>
            ))}
            <span style={{ textAlign: 'center', fontSize: 14, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{getStreak(habit)}</span>
            <button onClick={() => deleteHabit(habit.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4, display: 'flex', justifyContent: 'center' }}>
              <X size={14} />
            </button>
          </div>
        ))}

        {habits.length === 0 && (
          <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
            <BarChart3 size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <p style={{ fontSize: 13 }}>Track your daily habits</p>
          </div>
        )}
      </div>
    </div>
  );
}
