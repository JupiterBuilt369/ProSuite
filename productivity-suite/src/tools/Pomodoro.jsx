import { useState, useEffect, useRef, useCallback } from 'react';
import { Timer, Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatTime } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';
import gsap from 'gsap';

export default function Pomodoro() {
  const [settings] = useLocalStorage('pomodoro_settings', { work: 25, short: 5, long: 15 });
  const [stats, setStats] = useLocalStorage('pomodoro_stats', { sessions: 0, totalMinutes: 0 });
  const [mode, setMode] = useState('work');
  const [time, setTime] = useState(settings.work * 60);
  const [running, setRunning] = useState(false);
  const circleRef = useRef(null);
  const timerRef = useRef(null);

  const totalTime = mode === 'work' ? settings.work * 60 : mode === 'short' ? settings.short * 60 : settings.long * 60;
  const progress = 1 - time / totalTime;
  const circumference = 2 * Math.PI * 140;

  useEffect(() => {
    if (running && time > 0) {
      timerRef.current = setInterval(() => setTime(t => t - 1), 1000);
      return () => clearInterval(timerRef.current);
    }
    if (time === 0 && running) {
      setRunning(false);
      if (mode === 'work') {
        setStats(s => ({ sessions: s.sessions + 1, totalMinutes: s.totalMinutes + settings.work }));
      }
    }
  }, [running, time]);

  useEffect(() => {
    if (circleRef.current) {
      gsap.to(circleRef.current, { strokeDashoffset: circumference * (1 - progress), duration: 0.5, ease: 'power1.out' });
    }
  }, [progress]);

  const switchMode = useCallback((m) => {
    setMode(m);
    setRunning(false);
    setTime(m === 'work' ? settings.work * 60 : m === 'short' ? settings.short * 60 : settings.long * 60);
  }, [settings]);

  const reset = () => { setRunning(false); setTime(totalTime); };

  return (
    <div className="tool-page">
      <ToolHeader icon={Timer} title="Pomodoro Timer" />

      <div style={{ maxWidth: 460, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 36 }}>
          {[
            { key: 'work', label: 'Focus', icon: Brain },
            { key: 'short', label: 'Short Break', icon: Coffee },
            { key: 'long', label: 'Long Break', icon: Coffee },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => switchMode(key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px',
                borderRadius: 12, fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer',
                background: mode === key ? '#fff' : 'var(--bg-secondary)',
                color: mode === key ? '#000' : 'var(--text-muted)',
                transition: 'all 0.2s ease',
              }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', width: 280, height: 280, margin: '0 auto 36px' }}>
          <svg width="280" height="280" viewBox="0 0 300 300" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="150" cy="150" r="140" fill="none" stroke="var(--border-primary)" strokeWidth="2" />
            <circle
              ref={circleRef}
              cx="150" cy="150" r="140" fill="none"
              stroke="white" strokeWidth="3" strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 52, fontWeight: 300, letterSpacing: 4, fontVariantNumeric: 'tabular-nums' }}>{formatTime(time)}</span>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>{mode === 'work' ? 'Focus Time' : 'Break Time'}</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button onClick={() => setRunning(!running)} className="btn-primary" style={{ padding: '14px 32px', fontSize: 15 }}>
            {running ? <><Pause size={18} /> Pause</> : <><Play size={18} /> Start</>}
          </button>
          <button onClick={reset} className="btn-secondary" style={{ padding: '14px 20px' }}>
            <RotateCcw size={18} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 44 }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, padding: 20, textAlign: 'center' }}>
            <p style={{ fontSize: 28, fontWeight: 700 }}>{stats.sessions}</p>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Sessions</p>
          </div>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, padding: 20, textAlign: 'center' }}>
            <p style={{ fontSize: 28, fontWeight: 700 }}>{stats.totalMinutes}</p>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Minutes Focused</p>
          </div>
        </div>
      </div>
    </div>
  );
}
