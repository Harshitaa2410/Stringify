import React from 'react';
import {
  Copy,
  Check,
  RefreshCw,
  Wand2,
  AlertCircle,
  Shield,
  SlidersHorizontal,
} from 'lucide-react';

const CHAR_OPTIONS = [
  { key: 'uppercase', label: 'Uppercase', sample: 'A-Z' },
  { key: 'lowercase', label: 'Lowercase', sample: 'a-z' },
  { key: 'numbers', label: 'Numbers', sample: '0-9' },
  { key: 'symbols', label: 'Special', sample: '!@#$%^&*' },
];

function getStrengthInfo(length, options) {
  const activeTypes = Object.values(options).filter(Boolean).length;
  if (activeTypes === 0) {
    return { label: 'None', level: 0, colorClass: 'strength-none' };
  }

  let score = 0;
  if (length >= 8) score += 1;
  if (length >= 14) score += 1;
  if (length >= 24) score += 1;
  if (activeTypes >= 2) score += 1;
  if (activeTypes >= 4) score += 1;

  if (score <= 1) return { label: 'Weak', level: 1, colorClass: 'strength-weak' };
  if (score === 2) return { label: 'Fair', level: 2, colorClass: 'strength-fair' };
  if (score === 3) return { label: 'Good', level: 3, colorClass: 'strength-good' };
  if (score === 4) return { label: 'Strong', level: 4, colorClass: 'strength-strong' };
  return { label: 'Very Strong', level: 5, colorClass: 'strength-very-strong' };
}

export default function GeneratorCard({
  length,
  setLength,
  options,
  onToggleOption,
  count,
  setCount,
  autoGenerate,
  setAutoGenerate,
  generatedStrings,
  onGenerate,
  onCopy,
  copiedKey,
  hasValidOptions,
}) {
  const strength = getStrengthInfo(length, options);
  const primaryString = generatedStrings[0] || '';

  return (
    <section className="glass-card generator-card" aria-label="Random String Generator">
      {/* Generated String Display */}
      <div className="output-panel">
        <div className="output-header">
          <div className="output-meta">
            <span className="meta-pill">
              {generatedStrings.length > 1
                ? `${generatedStrings.length} strings · ${length} chars each`
                : `${primaryString.length} characters`}
            </span>
            <div className={`strength-badge ${strength.colorClass}`}>
              <Shield size={13} />
              <span>Variety &amp; Length: {strength.label}</span>
            </div>
          </div>

          <div className="output-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onGenerate}
              disabled={!hasValidOptions}
              title="Regenerate"
              aria-label="Regenerate strings"
            >
              <RefreshCw size={16} />
              <span>Regenerate</span>
            </button>
            <button
              type="button"
              className="icon-btn primary-copy"
              onClick={() => onCopy(generatedStrings.join('\n'), 'all')}
              disabled={!hasValidOptions || generatedStrings.length === 0}
              title="Copy to clipboard"
              aria-label="Copy generated string to clipboard"
            >
              {copiedKey === 'all' ? <Check size={16} /> : <Copy size={16} />}
              <span>{copiedKey === 'all' ? 'Copied!' : generatedStrings.length > 1 ? 'Copy All' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Strength Bar */}
        <div className="strength-bar-track" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`strength-segment ${step <= strength.level ? strength.colorClass : ''}`}
            />
          ))}
        </div>

        {/* String Output List */}
        {!hasValidOptions ? (
          <div className="validation-banner" role="alert">
            <AlertCircle size={18} />
            <span>Select at least one character type below to generate strings.</span>
          </div>
        ) : (
          <div className="strings-list">
            {generatedStrings.map((str, idx) => {
              const itemKey = `gen-${idx}`;
              const isCopied = copiedKey === itemKey;
              return (
                <div key={itemKey} className="string-row">
                  <code className="string-value">{str}</code>
                  {generatedStrings.length > 1 && (
                    <button
                      type="button"
                      className="mini-copy-btn"
                      onClick={() => onCopy(str, itemKey)}
                      aria-label={`Copy string ${idx + 1}`}
                      title="Copy string"
                    >
                      {isCopied ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="controls-grid">
        {/* Length Slider */}
        <div className="control-block">
          <div className="control-label-row">
            <label htmlFor="length-slider" className="control-label">
              <SlidersHorizontal size={15} />
              <span>String Length</span>
            </label>
            <span className="value-badge">{length}</span>
          </div>
          <input
            id="length-slider"
            type="range"
            min={1}
            max={100}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="neon-slider"
          />
          <div className="slider-bounds">
            <span>1</span>
            <span>50</span>
            <span>100</span>
          </div>
        </div>

        {/* Number of Strings & Auto-Generate */}
        <div className="control-block">
          <div className="control-label-row">
            <label htmlFor="count-select" className="control-label">
              <span>Number of Strings</span>
            </label>
            <select
              id="count-select"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="neon-select"
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'string' : 'strings'}
                </option>
              ))}
            </select>
          </div>

          <label className="auto-toggle-row">
            <span>Auto-generate on change</span>
            <input
              type="checkbox"
              checked={autoGenerate}
              onChange={(e) => setAutoGenerate(e.target.checked)}
              className="toggle-input"
            />
            <span className="toggle-track" aria-hidden="true">
              <span className="toggle-thumb" />
            </span>
          </label>
        </div>
      </div>

      {/* Character Type Toggles */}
      <div className="char-options-section">
        <span className="section-caption">Character Types</span>
        <div className="char-toggles-grid">
          {CHAR_OPTIONS.map(({ key, label, sample }) => {
            const active = options[key];
            return (
              <label
                key={key}
                className={`char-toggle-card ${active ? 'active' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => onToggleOption(key)}
                  className="sr-only"
                />
                <div className="char-toggle-info">
                  <span className="char-toggle-label">{label}</span>
                  <code className="char-toggle-sample">{sample}</code>
                </div>
                <span className="toggle-track small" aria-hidden="true">
                  <span className="toggle-thumb" />
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Primary Generate Button */}
      <button
        type="button"
        className="generate-btn"
        onClick={onGenerate}
        disabled={!hasValidOptions}
      >
        <Wand2 size={18} />
        <span>Generate Random {count > 1 ? 'Strings' : 'String'}</span>
      </button>
    </section>
  );
}
