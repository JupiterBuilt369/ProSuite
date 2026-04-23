import { useState } from 'react';
import { Brain, Plus, Trash2, RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/storage';
import ToolHeader from '../components/ToolHeader';

export default function Flashcards() {
  const [decks, setDecks] = useLocalStorage('flashcard_decks', []);
  const [activeDeck, setActiveDeck] = useState(null);
  const [studyMode, setStudyMode] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showDeckForm, setShowDeckForm] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const [deckName, setDeckName] = useState('');
  const [cardForm, setCardForm] = useState({ front: '', back: '' });

  const addDeck = () => {
    if (!deckName.trim()) return;
    setDecks([...decks, { id: generateId(), name: deckName.trim(), cards: [] }]);
    setDeckName(''); setShowDeckForm(false);
  };

  const deleteDeck = id => { setDecks(decks.filter(d => d.id !== id)); if (activeDeck === id) { setActiveDeck(null); setStudyMode(false); } };

  const addCard = () => {
    if (!cardForm.front.trim() || !cardForm.back.trim()) return;
    setDecks(decks.map(d => d.id === activeDeck ? { ...d, cards: [...d.cards, { id: generateId(), ...cardForm }] } : d));
    setCardForm({ front: '', back: '' }); setShowCardForm(false);
  };

  const deleteCard = cardId => setDecks(decks.map(d => d.id === activeDeck ? { ...d, cards: d.cards.filter(c => c.id !== cardId) } : d));

  const deck = decks.find(d => d.id === activeDeck);
  const card = deck?.cards[currentCard];
  const nextCard = () => { setFlipped(false); setCurrentCard(c => Math.min(c + 1, (deck?.cards.length || 1) - 1)); };
  const prevCard = () => { setFlipped(false); setCurrentCard(c => Math.max(c - 1, 0)); };

  if (studyMode && deck && deck.cards.length > 0) {
    return (
      <div className="tool-page">
        <ToolHeader icon={Brain} title={`Studying: ${deck.name}`}>
          <button onClick={() => { setStudyMode(false); setCurrentCard(0); setFlipped(false); }} className="btn-secondary btn-sm">Exit Study</button>
        </ToolHeader>
        <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>{currentCard + 1} / {deck.cards.length}</p>
          <div
            onClick={() => setFlipped(!flipped)}
            style={{ minHeight: 260, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 18, padding: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'border-color 0.2s' }}
          >
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, color: 'var(--text-muted)', display: 'block', marginBottom: 16 }}>
                {flipped ? 'Answer' : 'Question'}
              </span>
              <p style={{ fontSize: 20, fontWeight: 500 }}>{flipped ? card.back : card.front}</p>
            </div>
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 10 }}>Click card to flip</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 28 }}>
            <button onClick={prevCard} disabled={currentCard === 0} className="btn-secondary" style={{ opacity: currentCard === 0 ? 0.3 : 1 }}><ArrowLeft size={16} /> Prev</button>
            <button onClick={() => { setFlipped(false); setCurrentCard(0); }} className="btn-secondary"><RotateCcw size={16} /> Reset</button>
            <button onClick={nextCard} disabled={currentCard >= deck.cards.length - 1} className="btn-secondary" style={{ opacity: currentCard >= deck.cards.length - 1 ? 0.3 : 1 }}>Next <ArrowRight size={16} /></button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tool-page">
      <ToolHeader icon={Brain} title="Flashcards">
        <button onClick={() => setShowDeckForm(!showDeckForm)} className="btn-primary btn-sm"><Plus size={14} /> New Deck</button>
      </ToolHeader>

      {showDeckForm && (
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <input value={deckName} onChange={e => setDeckName(e.target.value)} placeholder="Deck name" className="input-field" style={{ flex: 1 }} onKeyDown={e => e.key === 'Enter' && addDeck()} />
          <button onClick={addDeck} className="btn-primary">Create</button>
        </div>
      )}

      {!activeDeck ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
          {decks.map(d => (
            <div key={d.id} style={{ padding: 20, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{d.name}</h3>
                <button onClick={() => deleteDeck(d.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4 }}><Trash2 size={14} /></button>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>{d.cards.length} cards</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setActiveDeck(d.id)} className="btn-secondary btn-sm" style={{ flex: 1 }}>Edit</button>
                <button onClick={() => { setActiveDeck(d.id); setStudyMode(true); setCurrentCard(0); }} disabled={d.cards.length === 0} className="btn-primary btn-sm" style={{ flex: 1, opacity: d.cards.length === 0 ? 0.3 : 1 }}>Study</button>
              </div>
            </div>
          ))}
          {decks.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '56px 0', color: 'var(--text-muted)' }}>
              <Brain size={40} strokeWidth={1} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p style={{ fontSize: 13 }}>Create your first flashcard deck</p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setActiveDeck(null)} className="btn-secondary btn-sm"><ArrowLeft size={14} /> Back</button>
              <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{deck?.name}</h2>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setShowCardForm(!showCardForm)} className="btn-primary btn-sm"><Plus size={14} /> Add Card</button>
              <button onClick={() => { setStudyMode(true); setCurrentCard(0); }} disabled={!deck?.cards.length} className="btn-secondary btn-sm" style={{ opacity: !deck?.cards.length ? 0.3 : 1 }}>Study</button>
            </div>
          </div>

          {showCardForm && (
            <div style={{ marginBottom: 20, padding: 18, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input value={cardForm.front} onChange={e => setCardForm({...cardForm, front: e.target.value})} placeholder="Front (question)" className="input-field" />
              <input value={cardForm.back} onChange={e => setCardForm({...cardForm, back: e.target.value})} placeholder="Back (answer)" className="input-field" />
              <button onClick={addCard} className="btn-primary" style={{ alignSelf: 'flex-start' }}>Add Card</button>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {deck?.cards.map((c, i) => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 12 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', width: 24 }}>{i + 1}</span>
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <p style={{ fontSize: 13, margin: 0 }}>{c.front}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>{c.back}</p>
                </div>
                <button onClick={() => deleteCard(c.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', opacity: 0.4 }}><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
