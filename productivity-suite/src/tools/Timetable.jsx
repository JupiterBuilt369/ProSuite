import { useState, Fragment } from 'react';
import { Clock, Plus, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

const HOURS = Array.from({ length: 14 }, (_, i) => i + 7);
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const COLORS = ['#333', '#444', '#555', '#2a2a2a', '#383838', '#4a4a4a', '#303030'];

export default function Timetable() {
  const [entries, setEntries] = useLocalStorage('timetable', []);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ subject: '', day: 'Monday', startHour: 9, endHour: 10, room: '' });

  const addEntry = () => {
    if (!form.subject.trim()) return;
    const color = COLORS[entries.length % COLORS.length];
    setEntries([...entries, { id: generateId(), ...form, color }]);
    setForm({ subject: '', day: 'Monday', startHour: 9, endHour: 10, room: '' });
    setShowForm(false);
  };

  const removeEntry = id => setEntries(entries.filter(e => e.id !== id));
  const getEntry = (day, hour) => entries.find(e => e.day === day && hour >= e.startHour && hour < e.endHour);
  const isStart = (day, hour) => entries.find(e => e.day === day && e.startHour === hour);

  return (
    <div className="tool-page-wide">
      <ToolHeader icon={Clock} title="Timetable">
        <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm"><Plus size={14} /> Add Class</button>
      </ToolHeader>

      {showForm && (
        <div style={{ marginBottom: 20, padding: 18, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
            <input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="Subject" className="input-field" />
            <select value={form.day} onChange={e => setForm({...form, day: e.target.value})} className="input-field">
              {WEEKDAYS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={form.startHour} onChange={e => setForm({...form, startHour: +e.target.value})} className="input-field">
              {HOURS.map(h => <option key={h} value={h}>{h}:00</option>)}
            </select>
            <select value={form.endHour} onChange={e => setForm({...form, endHour: +e.target.value})} className="input-field">
              {HOURS.map(h => <option key={h} value={h}>{h}:00</option>)}
            </select>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={form.room} onChange={e => setForm({...form, room: e.target.value})} placeholder="Room" className="input-field" />
              <button onClick={addEntry} className="btn-primary btn-sm" style={{ flexShrink: 0 }}>Add</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: 850, display: 'grid', gridTemplateColumns: '60px repeat(7, 1fr)', gap: 1, background: 'var(--border-primary)', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border-primary)' }}>
          <div style={{ background: 'var(--bg-secondary)', padding: 10 }} />
          {WEEKDAYS.map(d => (
            <div key={d} style={{ background: 'var(--bg-secondary)', padding: 10, textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
              {d.slice(0, 3)}
            </div>
          ))}

          {HOURS.map(hour => (
            <Fragment key={`row-${hour}`}>
              <div style={{ background: 'var(--bg-secondary)', padding: 10, fontSize: 11, color: 'var(--text-muted)', textAlign: 'right', paddingRight: 12 }}>
                {hour}:00
              </div>
              {WEEKDAYS.map(day => {
                const entry = getEntry(day, hour);
                const start = isStart(day, hour);
                if (entry && !start) return <div key={`${day}-${hour}`} style={{ background: 'var(--bg-secondary)' }} />;
                if (start) {
                  const span = entry.endHour - entry.startHour;
                  return (
                    <div
                      key={`${day}-${hour}`}
                      style={{ gridRow: `span ${span}`, background: entry.color, padding: 8, borderRadius: 8, margin: 2, position: 'relative' }}
                    >
                      <p style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>{entry.subject}</p>
                      {entry.room && <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{entry.room}</p>}
                      <button
                        onClick={() => removeEntry(entry.id)}
                        style={{ position: 'absolute', top: 4, right: 4, background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', opacity: 0.5 }}
                      >
                        <Trash2 size={10} />
                      </button>
                    </div>
                  );
                }
                return <div key={`${day}-${hour}`} style={{ background: 'var(--bg-secondary)' }} />;
              })}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
