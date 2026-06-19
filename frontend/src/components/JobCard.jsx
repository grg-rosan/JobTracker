// JobCard.jsx

import React from "react";
import { Pencil, Trash2, Calendar, Briefcase } from "lucide-react";

const JobCard = ({ application, onEdit, onDelete, onViewDetail }) => {
  const { id, company_name, job_title, job_type, applied_date } = application;

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("T")[0].split("-");
    const dateObj = new Date(year, month - 1, day);
    return dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.style.opacity = "0.4";
    }, 0);
  };

  const handleDragEnd = () => {
    const el = document.getElementById(id);
    if (el) el.style.opacity = "1";
  };

  // Single click on the card body (not action buttons) → open detail view
  const handleCardClick = (e) => {
    // Ignore clicks that originated from the action buttons
    if (e.target.closest("[data-action]")) return;
    onViewDetail?.(application);
  };

  return (
    <div
      id={id}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleCardClick}
      className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer active:cursor-grabbing group animate-in slide-in-from-bottom-2 duration-300"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500 font-bold border border-slate-100 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
          {company_name?.charAt(0)}
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity" data-action>
          <button
            data-action
            onClick={(e) => { e.stopPropagation(); onEdit(application); }}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-md transition-all"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            data-action
            onClick={(e) => { e.stopPropagation(); onDelete(id); }}
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-50 rounded-md transition-all"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="space-y-1 mb-4">
        <h3 className="font-bold text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors" title={job_title}>
          {job_title}
        </h3>
        <p className="text-sm font-semibold text-slate-500" title={company_name}>
          {company_name}
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
        <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 text-slate-500 rounded-md">
          <Briefcase size={12} />
          <span className="text-[10px] font-black uppercase tracking-wider">{job_type}</span>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <Calendar size={12} />
          <span className="text-[10px] font-bold">{formatDate(applied_date)}</span>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
