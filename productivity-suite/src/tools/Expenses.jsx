import { useState } from 'react';
import { DollarSign, Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, formatDate } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Education', 'Health', 'Other'];

export default function Expenses() {
  const [expenses, setExpenses] = useLocalStorage('expenses', []);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food', type: 'expense' });

  const addExpense = () => {
    if (!form.title.trim() || !form.amount) return;
    setExpenses([{ id: generateId(), ...form, amount: parseFloat(form.amount), date: Date.now() }, ...expenses]);
    setForm({ title: '', amount: '', category: 'Food', type: 'expense' });
    setShowForm(false);
  };

  const deleteExpense = id => setExpenses(expenses.filter(e => e.id !== id));

  const totalExpense = expenses.filter(e => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = expenses.filter(e => e.type === 'income').reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpense;

  const categoryTotals = CATEGORIES.map(cat => ({
    name: cat,
    total: expenses.filter(e => e.category === cat && e.type === 'expense').reduce((s, e) => s + e.amount, 0)
  })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

  return (
    <div className="tool-page">
      <ToolHeader icon={DollarSign} title="Expense Tracker">
        <button onClick={() => setShowForm(!showForm)} className="btn-primary btn-sm"><Plus size={14} /> Add</button>
      </ToolHeader>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { icon: TrendingUp, label: 'Income', value: totalIncome, color: '#22c55e' },
          { icon: TrendingDown, label: 'Expenses', value: totalExpense, color: '#ef4444' },
          { icon: DollarSign, label: 'Balance', value: balance, color: balance >= 0 ? '#22c55e' : '#ef4444' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, padding: 20, textAlign: 'center' }}>
            <Icon size={18} style={{ margin: '0 auto 8px', color }} />
            <p style={{ fontSize: 22, fontWeight: 700, color: label === 'Balance' ? color : 'var(--text-primary)' }}>${Math.abs(value).toFixed(2)}</p>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{label}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={{ marginBottom: 20, padding: 18, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {['expense', 'income'].map(t => (
              <button key={t} onClick={() => setForm({...form, type: t})} style={{
                padding: '8px 18px', borderRadius: 8, fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer',
                background: form.type === t ? '#fff' : 'transparent', color: form.type === t ? '#000' : 'var(--text-muted)',
              }}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Description" className="input-field" />
            <input type="number" step="0.01" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} placeholder="Amount" className="input-field" />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field" style={{ flex: 1 }}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button onClick={addExpense} className="btn-primary">Add</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 20 }}>
        {categoryTotals.length > 0 && (
          <div style={{ width: 220, flexShrink: 0 }}>
            <h3 style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 10 }}>By Category</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {categoryTotals.map(cat => (
                <div key={cat.name} style={{ padding: 12, background: 'var(--bg-secondary)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                    <span>{cat.name}</span>
                    <span style={{ fontFamily: 'ui-monospace, monospace' }}>${cat.total.toFixed(2)}</span>
                  </div>
                  <div style={{ height: 3, background: 'var(--bg-tertiary)', borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(cat.total / totalExpense) * 100}%`, background: '#fff', borderRadius: 99 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {expenses.map(exp => (
            <div key={exp.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: exp.type === 'income' ? '#22c55e' : '#ef4444', flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: 0 }}>{exp.title}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0 }}>{exp.category} · {formatDate(exp.date)}</p>
              </div>
              <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, fontWeight: 500, color: exp.type === 'income' ? '#22c55e' : '#ef4444', flexShrink: 0 }}>
                {exp.type === 'income' ? '+' : '-'}${exp.amount.toFixed(2)}
              </span>
              <button onClick={() => deleteExpense(exp.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4, flexShrink: 0 }}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {expenses.length === 0 && (
            <div style={{ textAlign: 'center', padding: '56px 0', color: 'var(--text-muted)' }}>
              <DollarSign size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p style={{ fontSize: 13 }}>No transactions yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
