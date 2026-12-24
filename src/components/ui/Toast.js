/* One short message at a time, read out politely. */
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const show = useCallback((text, action) => setToast({ text, action, key: Date.now() }), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-place" role="status">
        {toast && (
          <div className="toast" key={toast.key}>
            <span>{toast.text}</span>
            {toast.action && (
              <button type="button" className="toast__act" onClick={() => { toast.action.run(); setToast(null); }}>
                {toast.action.label}
              </button>
            )}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
