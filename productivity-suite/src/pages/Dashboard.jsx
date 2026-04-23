import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { tools } from '../components/Sidebar';

export default function Dashboard() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo('.hero-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );

      tl.fromTo('.hero-sub',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      );

      tl.fromTo('.hero-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
        '-=0.2'
      );

      tl.fromTo('.dash-card',
        { opacity: 0, y: 40, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.04, ease: 'power2.out' },
        '-=0.3'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const dashboardTools = tools.filter(t => t.path !== '/');

  return (
    <div ref={heroRef} style={{ minHeight: '100vh', padding: '40px 28px' }}>
      {/* Hero */}
      <div style={{ maxWidth: 700, margin: '0 auto 60px', textAlign: 'center', paddingTop: 40 }}>
        <h1
          className="hero-title"
          style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 900, letterSpacing: '-2px', lineHeight: 1.05, marginBottom: 20 }}
        >
          Your<br />
          <span style={{ color: 'var(--text-muted)' }}>Productivity</span><br />
          Suite
        </h1>
        <p
          className="hero-sub"
          style={{ color: 'var(--text-secondary)', fontSize: 16, maxWidth: 420, margin: '0 auto', lineHeight: 1.7 }}
        >
          20 essential tools for coders &amp; students.
          Everything runs locally — your data never leaves your browser.
        </p>
        <div
          className="hero-line"
          style={{ height: 1, maxWidth: 400, margin: '36px auto 0', background: 'linear-gradient(to right, transparent, var(--border-secondary), transparent)' }}
        />
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: 14,
          maxWidth: 900,
          margin: '0 auto',
        }}
      >
        {dashboardTools.map(({ path, icon: Icon, label }) => (
          <Link
            key={path}
            to={path}
            className="dash-card tool-card"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '28px 16px', textDecoration: 'none', color: 'inherit' }}
          >
            <div
              style={{
                width: 44, height: 44, borderRadius: 12,
                border: '1px solid var(--border-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.25s ease',
              }}
            >
              <Icon size={20} strokeWidth={1.5} style={{ color: 'var(--text-secondary)' }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', textAlign: 'center' }}>
              {label}
            </span>
          </Link>
        ))}
      </div>

      <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', marginTop: 56 }}>
        Built with React + GSAP — All data persisted in localStorage
      </p>
    </div>
  );
}
