import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

const ToastContext = createContext(null);

const DOT_COLORS = {
  success: '#4ade80',
  error:   '#f87171',
  info:    'rgba(255,255,255,0.85)',
};

function Toast({ id, message, type, onRemove }) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    // Trigger slide-in on next tick
    const raf = requestAnimationFrame(() => setVisible(true));

    timerRef.current = setTimeout(() => {
      setVisible(false);
      // Wait for slide-out transition before removing from state
      setTimeout(() => onRemove(id), 320);
    }, 3000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timerRef.current);
    };
  }, [id, onRemove]);

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderRadius: '4px',
    minWidth: '260px',
    maxWidth: '360px',
    transform: visible ? 'translateX(0)' : 'translateX(120%)',
    opacity: visible ? 1 : 0,
    transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease',
    willChange: 'transform, opacity',
    cursor: 'default',
  };

  const dotStyle = {
    flexShrink: 0,
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: DOT_COLORS[type] ?? DOT_COLORS.info,
    boxShadow: `0 0 6px 1px ${DOT_COLORS[type] ?? DOT_COLORS.info}`,
  };

  const textStyle = {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '0.75rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    fontWeight: 400,
    lineHeight: 1.4,
    flex: 1,
  };

  return (
    <div style={containerStyle} role="alert" aria-live="polite">
      <span style={dotStyle} aria-hidden="true" />
      <span style={textStyle}>{message}</span>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const wrapperStyle = {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    alignItems: 'flex-end',
    zIndex: 9999,
    pointerEvents: 'none',
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={wrapperStyle} aria-label="Notifications">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onRemove={removeToast}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
