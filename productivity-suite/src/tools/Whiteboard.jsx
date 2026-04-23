import { useState, useRef, useEffect, useCallback } from 'react';
import { PenTool, Trash2, Download } from 'lucide-react';
import ToolHeader from '../components/ToolHeader';

export default function Whiteboard() {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState('#ffffff');
  const [size, setSize] = useState(2);
  const [tool, setTool] = useState('pen');
  const lastPoint = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctxRef.current = ctx;

    const saved = localStorage.getItem('prodSuite_whiteboard');
    if (saved) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = saved;
    }
  }, []);

  const save = useCallback(() => {
    if (canvasRef.current) localStorage.setItem('prodSuite_whiteboard', canvasRef.current.toDataURL());
  }, []);

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDraw = (e) => { e.preventDefault(); setDrawing(true); lastPoint.current = getPos(e); };

  const draw = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const ctx = ctxRef.current;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.strokeStyle = tool === 'eraser' ? '#09090b' : color;
    ctx.lineWidth = tool === 'eraser' ? size * 5 : size;
    ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPoint.current = pos;
  };

  const stopDraw = () => { setDrawing(false); lastPoint.current = null; save(); };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    ctxRef.current.clearRect(0, 0, canvas.width, canvas.height);
    localStorage.removeItem('prodSuite_whiteboard');
  };

  const download = () => {
    const link = document.createElement('a');
    link.download = 'whiteboard.png';
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  const colors = ['#ffffff', '#888888', '#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];

  return (
    <div className="tool-page-wide">
      <ToolHeader icon={PenTool} title="Whiteboard">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 2, background: 'var(--bg-tertiary)', borderRadius: 8, padding: 3 }}>
            {['pen', 'eraser'].map(t => (
              <button
                key={t}
                onClick={() => setTool(t)}
                style={{
                  padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 500,
                  border: 'none', cursor: 'pointer',
                  background: tool === t ? '#fff' : 'transparent',
                  color: tool === t ? '#000' : 'var(--text-muted)',
                }}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 4 }}>
            {colors.map(c => (
              <button
                key={c}
                onClick={() => { setColor(c); setTool('pen'); }}
                style={{
                  width: 22, height: 22, borderRadius: '50%', border: color === c && tool === 'pen' ? '2px solid #fff' : '2px solid transparent',
                  background: c, cursor: 'pointer', transition: 'transform 0.15s',
                }}
              />
            ))}
          </div>

          <input type="range" min="1" max="20" value={size} onChange={e => setSize(+e.target.value)} style={{ width: 80, accentColor: '#fff' }} />

          <button onClick={clearCanvas} className="btn-danger btn-sm"><Trash2 size={13} /> Clear</button>
          <button onClick={download} className="btn-secondary btn-sm"><Download size={13} /></button>
        </div>
      </ToolHeader>

      <div style={{ height: 'calc(100vh - 140px)', background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, overflow: 'hidden', cursor: 'crosshair' }}>
        <canvas
          ref={canvasRef}
          onMouseDown={startDraw} onMouseMove={draw} onMouseUp={stopDraw} onMouseLeave={stopDraw}
          onTouchStart={startDraw} onTouchMove={draw} onTouchEnd={stopDraw}
          style={{ width: '100%', height: '100%', display: 'block' }}
        />
      </div>
    </div>
  );
}
