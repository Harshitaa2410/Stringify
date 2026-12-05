import React from 'react';
import { History, Trash2, Copy, Check } from 'lucide-react';

export default function HistorySection({ history, onCopy, onClear, copiedKey }) {
  return (
    <section className="glass-card history-card" aria-label="Generated String History">
      <div className="history-header">
        <div className="history-title">
          <History size={18} />
          <h2>History</h2>
          <span className="history-count">{history.length}</span>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            className="clear-history-btn"
            onClick={onClear}
            aria-label="Clear history"
          >
            <Trash2 size={15} />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="history-empty">
          No strings generated yet. Click Generate to build your history.
        </p>
      ) : (
        <ul className="history-list">
          {history.map((item) => {
            const isCopied = copiedKey === item.id;
            return (
              <li key={item.id} className="history-item">
                <div className="history-item-content">
                  <code className="history-string">{item.value}</code>
                  <span className="history-meta">
                    {item.value.length} chars · {item.timestamp}
                  </span>
                </div>
                <button
                  type="button"
                  className="mini-copy-btn"
                  onClick={() => onCopy(item.value, item.id)}
                  aria-label="Copy historical string"
                  title="Copy string"
                >
                  {isCopied ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
