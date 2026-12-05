import React, { useState, useCallback, useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Background3D from './components/Background3D';
import Header from './components/Header';
import GeneratorCard from './components/GeneratorCard';
import HistorySection from './components/HistorySection';

const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*',
};

function getRandomInt(max) {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
  }
  return Math.floor(Math.random() * max);
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [length, setLength] = useState(16);
  const [count, setCount] = useState(1);
  const [autoGenerate, setAutoGenerate] = useState(true);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });

  const [generatedStrings, setGeneratedStrings] = useState([]);
  const [history, setHistory] = useState([]);
  const [copiedKey, setCopiedKey] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);
  const hasInitializedRef = useRef(false);

  const hasValidOptions = Object.values(options).some(Boolean);

  const generateStrings = useCallback(() => {
    let pool = '';
    if (options.uppercase) pool += CHAR_SETS.uppercase;
    if (options.lowercase) pool += CHAR_SETS.lowercase;
    if (options.numbers) pool += CHAR_SETS.numbers;
    if (options.symbols) pool += CHAR_SETS.symbols;

    if (!pool) {
      setGeneratedStrings([]);
      return;
    }

    const results = [];
    for (let i = 0; i < count; i += 1) {
      let str = '';
      for (let j = 0; j < length; j += 1) {
        str += pool[getRandomInt(pool.length)];
      }
      results.push(str);
    }

    setGeneratedStrings(results);

    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const newEntries = results.map((val, idx) => ({
      id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      value: val,
      timestamp,
    }));

    setHistory((prev) => [...newEntries, ...prev].slice(0, 30));
  }, [length, count, options]);

  // Initial generation on mount & auto-generate when settings change
  useEffect(() => {
    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      generateStrings();
      return;
    }
    if (autoGenerate) {
      generateStrings();
    }
  }, [autoGenerate, generateStrings]);

  // Sync theme attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Cleanup toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleToggleOption = (key) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleCopy = async (text, key) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setToastMessage('Copied to clipboard!');
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => {
        setCopiedKey(null);
        setToastMessage('');
      }, 2200);
    } catch {
      setToastMessage('Unable to copy to clipboard');
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app-shell">
      <Background3D isDark={isDark} />

      <div className="app-content">
        <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

        <main className="main-container">
          <section className="hero-section">
            <div className="hero-badge">
              <span className="pulse-dot" />
              <span>Instant · Customizable · Client-Side</span>
            </div>
            <h1 className="hero-title">Create Randomness. Instantly.</h1>
            <p className="hero-subtitle">
              Generate unique strings with complete control.
            </p>
          </section>

          <GeneratorCard
            length={length}
            setLength={setLength}
            options={options}
            onToggleOption={handleToggleOption}
            count={count}
            setCount={setCount}
            autoGenerate={autoGenerate}
            setAutoGenerate={setAutoGenerate}
            generatedStrings={generatedStrings}
            onGenerate={generateStrings}
            onCopy={handleCopy}
            copiedKey={copiedKey}
            hasValidOptions={hasValidOptions}
          />

          <HistorySection
            history={history}
            onCopy={handleCopy}
            onClear={handleClearHistory}
            copiedKey={copiedKey}
          />
        </main>

        <footer className="app-footer">
          <p>Designed with React Hooks ❤️</p>
        </footer>
      </div>

      {toastMessage && (
        <div className="toast-notification" role="status" aria-live="polite">
          <CheckCircle2 size={17} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
