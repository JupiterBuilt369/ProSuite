import { NavLink, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import {
  Home, StickyNote, CheckSquare, Clock, Calendar, Layout,
  BookOpen, Code2, FileText, Bookmark, Brain, Calculator,
  Palette, Hash, Lock, DollarSign, Timer, ListTodo,
  PenTool, Type, BarChart3, X
} from 'lucide-react';

const tools = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/notes', icon: StickyNote, label: 'Notes' },
  { path: '/todo', icon: CheckSquare, label: 'Todo List' },
  { path: '/pomodoro', icon: Timer, label: 'Pomodoro' },
  { path: '/calendar', icon: Calendar, label: 'Calendar' },
  { path: '/kanban', icon: Layout, label: 'Kanban Board' },
  { path: '/timetable', icon: Clock, label: 'Timetable' },
  { path: '/snippets', icon: Code2, label: 'Code Snippets' },
  { path: '/markdown', icon: FileText, label: 'Markdown Editor' },
  { path: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  { path: '/flashcards', icon: Brain, label: 'Flashcards' },
  { path: '/calculator', icon: Calculator, label: 'Calculator' },
  { path: '/whiteboard', icon: PenTool, label: 'Whiteboard' },
  { path: '/habits', icon: BarChart3, label: 'Habit Tracker' },
  { path: '/journal', icon: BookOpen, label: 'Journal' },
  { path: '/passwords', icon: Lock, label: 'Password Gen' },
  { path: '/expenses', icon: DollarSign, label: 'Expenses' },
  { path: '/sticky', icon: ListTodo, label: 'Sticky Wall' },
  { path: '/json', icon: Hash, label: 'JSON Formatter' },
  { path: '/colors', icon: Palette, label: 'Color Picker' },
  { path: '/typing', icon: Type, label: 'Typing Speed' },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  useEffect(() => {
    if (window.innerWidth < 1024) onClose?.();
  }, [location]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.6)' }}
          onClick={onClose}
        />
      )}
      <aside
        className="fixed top-0 left-0 h-full z-50 flex flex-col transition-transform duration-300 ease-in-out"
        style={{
          width: 260,
          background: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-primary)',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        }}
      >
        {/* On lg screens, always show via CSS override */}
        <style>{`@media (min-width: 1024px) { aside { transform: translateX(0) !important; } }`}</style>

        <div className="flex items-center justify-between" style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-primary)' }}>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 8, background: '#fff' }}>
              <span style={{ color: '#000', fontWeight: 800, fontSize: 14 }}>P</span>
            </div>
            <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.3px' }}>Productivity</span>
          </div>
          <button onClick={onClose} className="lg:hidden" style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto" style={{ padding: '8px 10px' }}>
          {tools.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className="block"
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 12px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: isActive ? 600 : 500,
                marginBottom: 2,
                textDecoration: 'none',
                transition: 'all 0.15s ease',
                background: isActive ? '#fff' : 'transparent',
                color: isActive ? '#000' : 'var(--text-secondary)',
              })}
            >
              <Icon size={16} strokeWidth={1.8} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: 16, borderTop: '1px solid var(--border-primary)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>All data stored locally in your browser</p>
        </div>
      </aside>
    </>
  );
}

export { tools };
