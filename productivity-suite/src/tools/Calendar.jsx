import { useState, useEffect, useRef } from 'react';
import { Calendar as CalIcon, Plus, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';
import gsap from 'gsap';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export default function CalendarTool() {
  const [events, setEvents] = useLocalStorage('calendar_events', []);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', time: '09:00' });
  const gridRef = useRef(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  useEffect(() => {
    if (gridRef.current) {
      const cells = gridRef.current.querySelectorAll('.cal-cell');
      gsap.fromTo(cells, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.25, stagger: 0.01, ease: 'power2.out' });
    }
  }, [month, year]);

  const dateKey = (d) => `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const addEvent = () => {
    if (!newEvent.title.trim() || !selectedDate) return;
    setEvents([...events, { id: generateId(), date: selectedDate, ...newEvent }]);
    setNewEvent({ title: '', time: '09:00' });
    setShowForm(false);
  };

  const removeEvent = id => setEvents(events.filter(e => e.id !== id));
  const getEvents = (day) => events.filter(e => e.date === dateKey(day));
  const navigate = (dir) => { setCurrentDate(new Date(year, month + dir, 1)); setSelectedDate(null); };

  const today = new Date();
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className="tool-page">
      <ToolHeader icon={CalIcon} title="Calendar" />

      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <button onClick={() => navigate(-1)} className="btn-secondary btn-sm"><ChevronLeft size={16} /></button>
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>{MONTHS[month]} {year}</h2>
          <button onClick={() => navigate(1)} className="btn-secondary btn-sm"><ChevronRight size={16} /></button>
        </div>

        <div
          ref={gridRef}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1,
            background: 'var(--border-primary)', borderRadius: 14, overflow: 'hidden',
            border: '1px solid var(--border-primary)',
          }}
        >
          {DAYS.map(d => (
            <div key={d} style={{ background: 'var(--bg-secondary)', padding: 10, textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>{d}</div>
          ))}

          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`e-${i}`} className="cal-cell" style={{ background: 'var(--bg-secondary)', padding: 10, minHeight: 80 }} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const key = dateKey(day);
            const dayEvents = getEvents(day);
            return (
              <div
                key={day}
                className="cal-cell"
                onClick={() => { setSelectedDate(key); setShowForm(false); }}
                style={{
                  background: 'var(--bg-secondary)', padding: 8, minHeight: 80,
                  cursor: 'pointer', transition: 'background 0.15s',
                  outline: selectedDate === key ? '2px solid #fff' : 'none',
                  outlineOffset: -2,
                }}
              >
                <span style={{
                  fontSize: 12, display: 'inline-flex', width: 26, height: 26,
                  alignItems: 'center', justifyContent: 'center', borderRadius: '50%',
                  background: isToday(day) ? '#fff' : 'transparent',
                  color: isToday(day) ? '#000' : 'var(--text-secondary)',
                  fontWeight: isToday(day) ? 700 : 400,
                }}>
                  {day}
                </span>
                <div style={{ marginTop: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {dayEvents.slice(0, 2).map(ev => (
                    <div key={ev.id} style={{ fontSize: 9, padding: '2px 4px', borderRadius: 4, background: 'var(--bg-elevated)', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {ev.time} {ev.title}
                    </div>
                  ))}
                  {dayEvents.length > 2 && <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>+{dayEvents.length - 2}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {selectedDate && (
          <div style={{ marginTop: 20, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600 }}>{selectedDate}</h3>
              <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm"><Plus size={13} /> Add Event</button>
            </div>

            {showForm && (
              <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
                <input value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} placeholder="Event title" className="input-field" style={{ flex: 1 }} />
                <input type="time" value={newEvent.time} onChange={e => setNewEvent({...newEvent, time: e.target.value})} className="input-field" style={{ width: 120 }} />
                <button onClick={addEvent} className="btn-primary btn-sm">Add</button>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {events.filter(e => e.date === selectedDate).map(ev => (
                <div key={ev.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 12, background: 'var(--bg-tertiary)', borderRadius: 10 }}>
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{ev.title}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 10 }}>{ev.time}</span>
                  </div>
                  <button onClick={() => removeEvent(ev.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.5 }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
              {events.filter(e => e.date === selectedDate).length === 0 && (
                <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: 16 }}>No events</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
