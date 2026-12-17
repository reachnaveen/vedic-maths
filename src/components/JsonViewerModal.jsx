import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Copy, Check, FileJson } from 'lucide-react';

export default function JsonViewerModal({ method, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!method) return null;

  const formatted = JSON.stringify(method, null, 2);

  const handleCopy = () => {
    navigator.clipboard?.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl border-4 border-violet-300 max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
      >
        <div className="px-5 py-4 bg-violet-50 border-b-2 border-violet-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileJson className="w-6 h-6 text-violet-600" />
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">
                Method JSON Data File
              </h3>
              <p className="text-xs font-mono text-violet-700">public/{method.jsonPath}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <pre className="p-5 overflow-auto text-xs sm:text-sm font-mono bg-slate-950 text-emerald-300 leading-relaxed flex-1">
          {formatted}
        </pre>
      </motion.div>
    </div>
  );
}
