import { useState } from 'react';
import { Palette, Copy, Check } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ToolHeader from '../components/ToolHeader';

export default function ColorPicker() {
  const [color, setColor] = useState('#ffffff');
  const [saved, setSaved] = useLocalStorage('saved_colors', []);
  const [copied, setCopied] = useState('');

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  };

  const hexToHsl = (hex) => {
    let { r, g, b } = hexToRgb(hex);
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) { case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break; case g: h = ((b - r) / d + 2) / 6; break; case b: h = ((r - g) / d + 4) / 6; break; }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const rgb = hexToRgb(color);
  const hsl = hexToHsl(color);

  const copy = (text) => { navigator.clipboard.writeText(text); setCopied(text); setTimeout(() => setCopied(''), 2000); };
  const saveColor = () => { if (!saved.includes(color)) setSaved([color, ...saved.slice(0, 29)]); };

  const formats = [
    { label: 'HEX', value: color.toUpperCase() },
    { label: 'RGB', value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { label: 'RGBA', value: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)` },
  ];

  return (
    <div className="tool-page">
      <ToolHeader icon={Palette} title="Color Picker" />

      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 18, padding: 24, marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 120, height: 120, borderRadius: 16, border: '1px solid var(--border-secondary)', background: color, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }} />
              <input type="color" value={color} onChange={e => setColor(e.target.value)} style={{ width: 120, height: 36, cursor: 'pointer', borderRadius: 8, border: 'none', background: 'transparent' }} />
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text" value={color}
                  onChange={e => { if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) setColor(e.target.value); }}
                  className="input-field" style={{ fontFamily: 'ui-monospace, monospace' }}
                />
                <button onClick={saveColor} className="btn-primary btn-sm">Save</button>
              </div>

              {formats.map(f => (
                <div key={f.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 12, background: 'var(--bg-tertiary)', borderRadius: 10 }}>
                  <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)', width: 40 }}>{f.label}</span>
                  <code style={{ fontSize: 13, flex: 1, marginLeft: 10 }}>{f.value}</code>
                  <button onClick={() => copy(f.value)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                    {copied === f.value ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {saved.length > 0 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <h3 style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Saved Colors</h3>
              <button onClick={() => setSaved([])} style={{ fontSize: 12, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>Clear</button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {saved.map((c, i) => (
                <button key={i} onClick={() => setColor(c)} title={c} style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid var(--border-secondary)', background: c, cursor: 'pointer', transition: 'transform 0.15s' }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
