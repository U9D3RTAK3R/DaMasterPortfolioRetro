import { useState, useCallback, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Send } from 'lucide-react';

const EMAILJS_SERVICE_ID = 'service_pph6m9w';
const EMAILJS_TEMPLATE_ID = 'template_qj0w0vp';
const EMAILJS_PUBLIC_KEY = 'D0v0z3ymtO1EfL-ui';

function normalizeUrl(input: string): string {
  let url = input.trim();
  if (!url) return '';
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  try {
    new URL(url);
    return url;
  } catch {
    return '';
  }
}

export default function Browser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const [urlInput, setUrlInput] = useState('');
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeKey, setIframeKey] = useState(0);

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const navigateTo = useCallback((url: string) => {
    const normalized = normalizeUrl(url);
    if (!normalized) return;
    setCurrentUrl(normalized);
    setUrlInput(normalized);
    setIsLoading(true);
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(normalized);
      return newHistory;
    });
    setHistoryIndex(prev => prev + 1);
  }, [historyIndex]);

  const goBack = useCallback(() => {
    if (!canGoBack) return;
    const newIndex = historyIndex - 1;
    const url = history[newIndex];
    setCurrentUrl(url);
    setUrlInput(url);
    setHistoryIndex(newIndex);
    setIsLoading(true);
    setIframeKey(k => k + 1);
  }, [canGoBack, historyIndex, history]);

  const goForward = useCallback(() => {
    if (!canGoForward) return;
    const newIndex = historyIndex + 1;
    const url = history[newIndex];
    setCurrentUrl(url);
    setUrlInput(url);
    setHistoryIndex(newIndex);
    setIsLoading(true);
    setIframeKey(k => k + 1);
  }, [canGoForward, historyIndex, history]);

  const refresh = useCallback(() => {
    if (!currentUrl) return;
    setIframeKey(k => k + 1);
    setIsLoading(true);
  }, [currentUrl]);

  const handleUrlKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      navigateTo(urlInput);
    }
  }, [navigateTo, urlInput]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError('Please fill in name, email, and message.');
      return;
    }
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setError('EmailJS is not configured yet. Add your API keys to Browser.tsx.');
      return;
    }
    setSending(true);
    setError('');
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { name, email, subject, message }, EMAILJS_PUBLIC_KEY);
      setSent(true);
    } catch {
      setError('Failed to send message. Please try again later.');
    } finally {
      setSending(false);
    }
  }, [name, email, subject, message]);

  useEffect(() => {
    if (currentUrl) {
      setIframeKey(k => k + 1);
    }
  }, [currentUrl]);

  return (
    <div className="browser-container">
      <div className="browser-toolbar">
        <div className="browser-nav-buttons">
          <span
            className={`browser-nav-btn${!canGoBack ? ' disabled' : ''}`}
            onClick={canGoBack ? goBack : undefined}
          >
            ◀
          </span>
          <span
            className={`browser-nav-btn${!canGoForward ? ' disabled' : ''}`}
            onClick={canGoForward ? goForward : undefined}
          >
            ▶
          </span>
          <span
            className={`browser-nav-btn${!currentUrl ? ' disabled' : ''}`}
            onClick={currentUrl ? refresh : undefined}
          >
            ⟳
          </span>
        </div>
        <div className="browser-url-bar">
          <span className="browser-url-icon">🌐</span>
          <input
            className="browser-url-input"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            onKeyDown={handleUrlKeyDown}
            placeholder="Enter a URL..."
          />
        </div>
      </div>

      {isLoading && <div className="browser-loading-bar" />}

      <div className="browser-content" style={currentUrl ? { padding: 0, overflow: 'hidden' } : undefined}>
        {currentUrl ? (
          <iframe
            key={iframeKey}
            ref={iframeRef}
            className="browser-iframe"
            src={currentUrl}
            title="Browser"
            onLoad={() => setIsLoading(false)}
            onError={() => setIsLoading(false)}
          />
        ) : sent ? (
          <div className="browser-content-inner browser-success">
            <div className="browser-success-icon">✓</div>
            <div className="browser-success-title">Message Sent!</div>
            <div className="browser-success-text">
              Thank you for reaching out. I'll get back to you as soon as possible.
            </div>
            <button className="browser-success-btn" onClick={() => setSent(false)}>Send Another</button>
          </div>
        ) : (
          <form className="browser-content-inner browser-form" onSubmit={handleSubmit}>
            <h2 className="browser-form-title">Contact Me</h2>
            <p className="browser-form-subtitle">
              Fill out the form below and I'll get back to you.
            </p>

            {error && <div className="browser-form-error">{error}</div>}

            <label className="browser-field">
              <span className="browser-field-label">Name *</span>
              <input
                className="browser-input"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
              />
            </label>

            <label className="browser-field">
              <span className="browser-field-label">Email *</span>
              <input
                className="browser-input"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
              />
            </label>

            <label className="browser-field">
              <span className="browser-field-label">Subject</span>
              <input
                className="browser-input"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="What's this about?"
              />
            </label>

            <label className="browser-field">
              <span className="browser-field-label">Message *</span>
              <textarea
                className="browser-textarea"
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Your message..."
                rows={5}
              />
            </label>

            <button className="browser-submit-btn" type="submit" disabled={sending}>
              <Send size={14} />
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
