import React, { useEffect } from "react";
import { AlertTriangle, X, Loader2 } from "lucide-react";

/**
 * ConfirmDialog — intercepts every delete action.
 */
const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, isSaving }) => {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape" && isOpen && !isSaving) onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose, isSaving]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && !isSaving && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={24} />
            </div>
            <div className="flex-1 space-y-2">
              <h2 className="text-xl font-bold text-slate-800">{title}</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                {message}
              </p>
            </div>
            <button 
              className="p-1 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
              onClick={onClose}
              disabled={isSaving}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="bg-slate-50 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isSaving}
            className="px-6 py-2 text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-rose-500 text-white rounded-lg font-bold hover:bg-rose-600 transition-all shadow-md shadow-rose-100 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSaving && <Loader2 size={16} className="animate-spin" />}
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;

