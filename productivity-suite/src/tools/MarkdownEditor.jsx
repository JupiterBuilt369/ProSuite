import { useState } from 'react';
import { FileText } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ToolHeader from '../components/ToolHeader';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const SAMPLE = `# Markdown Editor

## Features
- **Bold** and *italic* text
- [Links](https://example.com)
- Code blocks

\`\`\`javascript
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

### Task List
- [x] Create markdown editor
- [ ] Add more features

> "The best way to predict the future is to create it."

| Feature | Status |
|---------|--------|
| Bold | Done |
| Tables | Done |
`;

export default function MarkdownEditor() {
  const [content, setContent] = useLocalStorage('markdown_content', SAMPLE);
  const [view, setView] = useState('split');

  return (
    <div className="tool-page">
      <ToolHeader icon={FileText} title="Markdown Editor">
        <div style={{ display: 'flex', gap: 2, background: 'var(--bg-tertiary)', borderRadius: 8, padding: 3 }}>
          {['edit', 'split', 'preview'].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 500,
                border: 'none', cursor: 'pointer',
                background: view === v ? '#fff' : 'transparent',
                color: view === v ? '#000' : 'var(--text-muted)',
              }}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </ToolHeader>

      <div style={{ display: 'flex', gap: 14, height: 'calc(100vh - 160px)' }}>
        {(view === 'edit' || view === 'split') && (
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Write markdown here..."
            style={{
              flex: view === 'split' ? 1 : undefined,
              width: view === 'edit' ? '100%' : undefined,
              background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)',
              borderRadius: 12, padding: 20, fontSize: 13,
              fontFamily: 'ui-monospace, monospace', lineHeight: 1.7,
              outline: 'none', resize: 'none', color: 'var(--text-primary)',
            }}
          />
        )}
        {(view === 'preview' || view === 'split') && (
          <div
            className="markdown-body"
            style={{
              flex: view === 'split' ? 1 : undefined,
              width: view === 'preview' ? '100%' : undefined,
              background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
              borderRadius: 12, padding: 24, overflowY: 'auto',
            }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}
