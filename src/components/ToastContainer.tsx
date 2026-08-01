/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div id="toast-container" className="fixed top-20 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let icon = <Info className="w-5 h-5 text-blue-400" />;
          let borderColor = 'border-blue-500/30';
          let bgGradient = 'from-blue-950/90 to-slate-900/90';
          let textColor = 'text-blue-200';

          switch (toast.type) {
            case 'success':
              icon = <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
              borderColor = 'border-emerald-500/30';
              bgGradient = 'from-emerald-950/90 to-slate-900/90';
              textColor = 'text-emerald-200';
              break;
            case 'warning':
              icon = <AlertTriangle className="w-5 h-5 text-amber-400" />;
              borderColor = 'border-amber-500/30';
              bgGradient = 'from-amber-950/90 to-slate-900/90';
              textColor = 'text-amber-200';
              break;
            case 'error':
              icon = <XCircle className="w-5 h-5 text-rose-400" />;
              borderColor = 'border-rose-500/30';
              bgGradient = 'from-rose-950/90 to-slate-900/90';
              textColor = 'text-rose-200';
              break;
          }

          return (
            <motion.div
              id={`toast-${toast.id}`}
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 80, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.85, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border ${borderColor} bg-gradient-to-r ${bgGradient} backdrop-blur-xl shadow-2xl`}
            >
              <div className="flex-shrink-0 mt-0.5">{icon}</div>
              <div className="flex-grow">
                <p className={`text-xs font-bold ${textColor}`}>{toast.text}</p>
              </div>
              <button
                id={`toast-close-${toast.id}`}
                onClick={() => onRemove(toast.id)}
                className="flex-shrink-0 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
