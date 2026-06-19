// ApplicationDetailPanel.jsx

import React, { useEffect, useState } from "react";
import {
  X,
  Pencil,
  Briefcase,
  Calendar,
  Tag,
  FileText,
  Building2,
  Loader2,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  const [year, month, day] = dateStr.split("T")[0].split("-");
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const STATUS_STYLES = {
  applied:      { pill: "bg-blue-50 text-blue-700 border-blue-200",     dot: "bg-blue-500"    },
  interviewing: { pill: "bg-amber-50 text-amber-700 border-amber-200",   dot: "bg-amber-500"   },
  offer:        { pill: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  rejected:     { pill: "bg-rose-50 text-rose-700 border-rose-200",      dot: "bg-rose-500"    },
};

const getStatusStyle = (status) =>
  STATUS_STYLES[status?.toLowerCase()] ?? {
    pill: "bg-slate-50 text-slate-700 border-slate-200",
    dot: "bg-slate-400",
  };

// ─── Field row helper ─────────────────────────────────────────────────────────
const DetailField = ({ icon: Icon, label, children }) => (
  <div className="flex items-start gap-3 py-4 border-b border-slate-100 last:border-0">
    <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 mt-0.5">
      <Icon size={15} className="text-slate-400" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
        {label}
      </p>
      <div className="text-sm font-semibold text-slate-800 break-words">{children}</div>
    </div>
  </div>
);

// ─── Loading skeleton ─────────────────────────────────────────────────────────
const DetailSkeleton = () => (
  <div className="p-6 space-y-1 animate-pulse">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="flex items-start gap-3 py-4 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-slate-100 shrink-0" />
        <div className="flex-1 space-y-2 pt-1">
          <div className="h-2.5 bg-slate-100 rounded w-16" />
          <div className="h-4 bg-slate-100 rounded w-3/4" />
        </div>
      </div>
    ))}
  </div>
);

// ─── Main component ───────────────────────────────────────────────────────────
const ApplicationDetailPanel = ({
  isOpen,
  app,                  // locally-cached app object (shown immediately)
  freshApp,             // server-fetched fresh copy (replaces app once loaded)
  isFetchingDetail,
  detailError,
  onClose,
  onEdit,
  onRetry,
}) => {
  const [visible, setVisible] = useState(false);

  // Drive the CSS slide-in/out
  useEffect(() => {
    if (isOpen) {
      // Tiny delay so the browser registers the initial state before animating
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    } else {
      setVisible(false);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen && !visible) return null;

  // Use freshApp (server data) if available, else fall back to locally cached app
  const displayApp = freshApp ?? app;
  const statusStyle = getStatusStyle(displayApp?.status);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Application details"
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            {/* Animated status dot */}
            {displayApp && (
              <span
                className={`w-2.5 h-2.5 rounded-full ${statusStyle.dot} shadow-sm`}
              />
            )}
            <h2 className="text-lg font-extrabold text-slate-800 leading-tight">
              Application Details
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all"
            aria-label="Close detail panel"
          >
            <X size={18} />
          </button>
        </div>

        {/* ── Body ── */}
        <div className="flex-1 overflow-y-auto">
          {/* Show skeleton only while loading AND we have no local data to show */}
          {isFetchingDetail && !displayApp ? (
            <DetailSkeleton />
          ) : detailError && !displayApp ? (
            // Hard error — no local data fallback either
            <div className="flex flex-col items-center justify-center h-full p-8 text-center gap-4">
              <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center">
                <AlertTriangle size={28} className="text-rose-400" />
              </div>
              <div>
                <p className="font-bold text-slate-800 mb-1">Failed to load details</p>
                <p className="text-sm text-slate-500">{detailError}</p>
              </div>
              <button
                onClick={onRetry}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold text-sm transition-all"
              >
                <RefreshCw size={14} />
                Retry
              </button>
            </div>
          ) : displayApp ? (
            <div className="px-6">
              {/* Hero block */}
              <div className="py-6 flex items-start gap-4 border-b border-slate-100">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-extrabold text-2xl shrink-0 shadow-sm">
                  {displayApp.company_name?.charAt(0)?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-extrabold text-slate-900 text-lg leading-tight truncate">
                    {displayApp.job_title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500 truncate mt-0.5">
                    {displayApp.company_name}
                  </p>
                  {/* Inline loading shimmer when refreshing with local data visible */}
                  {isFetchingDetail && (
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                      <Loader2 size={11} className="animate-spin" />
                      Refreshing…
                    </div>
                  )}
                </div>
              </div>

              {/* Fields */}
              <DetailField icon={Building2} label="Company">
                {displayApp.company_name || "—"}
              </DetailField>

              <DetailField icon={Briefcase} label="Job Type">
                {displayApp.job_type || "—"}
              </DetailField>

              <DetailField icon={Tag} label="Status">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${statusStyle.pill}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                  {displayApp.status}
                </span>
              </DetailField>

              <DetailField icon={Calendar} label="Applied Date">
                {formatDate(displayApp.applied_date)}
              </DetailField>

              <DetailField icon={FileText} label="Notes">
                {displayApp.notes?.trim() ? (
                  <span className="whitespace-pre-wrap text-slate-700 font-medium leading-relaxed">
                    {displayApp.notes}
                  </span>
                ) : (
                  <span className="text-slate-400 italic font-normal">No notes added</span>
                )}
              </DetailField>
            </div>
          ) : null}
        </div>

        {/* ── Footer: Edit button ── */}
        {displayApp && (
          <div className="shrink-0 px-6 py-4 border-t border-slate-100 bg-slate-50/60">
            <button
              onClick={() => onEdit(displayApp)}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 active:scale-[0.98]"
            >
              <Pencil size={15} />
              Edit Application
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default ApplicationDetailPanel;
