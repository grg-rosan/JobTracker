import React from "react";
import { Briefcase, MessageSquare, Trophy, XCircle } from "lucide-react";

/**
 * SummaryCards — four metric tiles at the top of the dashboard.
 */
const SummaryCards = ({ interviewing, offers, rejected, total }) => (
  <section className="px-4 md:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 bg-slate-50/50">
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
        <Briefcase size={24} />
      </div>
      <div>
        <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">Total</span>
        <span className="block text-2xl font-black text-slate-800 tabular-nums leading-tight">{total}</span>
      </div>
    </div>

    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
        <MessageSquare size={24} />
      </div>
      <div>
        <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">Interviews</span>
        <span className="block text-2xl font-black text-slate-800 tabular-nums leading-tight">{interviewing}</span>
      </div>
    </div>

    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
        <Trophy size={24} />
      </div>
      <div>
        <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">Offers</span>
        <span className="block text-2xl font-black text-slate-800 tabular-nums leading-tight">{offers}</span>
      </div>
    </div>

    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
        <XCircle size={24} />
      </div>
      <div>
        <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">Rejected</span>
        <span className="block text-2xl font-black text-slate-800 tabular-nums leading-tight">{rejected}</span>
      </div>
    </div>
  </section>
);

export default SummaryCards;

