import React from 'react';
import { Zap } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#141520] text-[#0f1026] dark:text-white border-2 border-black dark:border-[#caf300] brutal-shadow-lime backdrop-blur-xl transition-all duration-200 ${
        message
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <Zap className="w-4 h-4 text-[#4d5e00] dark:text-[#caf300] shrink-0" aria-hidden="true" />
      <span className="font-mono text-xs font-bold">{message ?? ''}</span>
    </div>
  );
};
