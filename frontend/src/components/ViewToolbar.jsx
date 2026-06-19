import React from "react";
import { LayoutGrid, List } from "lucide-react";

const FILTER_STAGES = [
  { id: "all", label: "All" },
  { id: "Applied", label: "Applied" },
  { id: "Interviewing", label: "Interviewing" },
  { id: "Offer", label: "Offer" },
  { id: "Rejected", label: "Rejected" },
];

/**
 * ViewToolbar — board / list toggle on the left, stage filter pills on the right.
 * Both views (Board + List) share the same stageFilter state from App.
 */
const ViewToolbar = ({ viewMode, onViewChange, stageFilter, onStageFilterChange }) => (
  <section className="bg-slate-50/50 px-4 md:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200">
    {/* View toggle */}
    <div className="flex bg-slate-200/50 p-1 rounded-xl w-fit self-start">
      <button
        id="btn-board-view"
        className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
          viewMode === "board" 
            ? "bg-white text-indigo-600 shadow-sm" 
            : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
        }`}
        onClick={() => onViewChange("board")}
        aria-label="Switch to Kanban Board view"
      >
        <LayoutGrid size={16} />
        <span>Board</span>
      </button>
      <button
        id="btn-list-view"
        className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
          viewMode === "list" 
            ? "bg-white text-indigo-600 shadow-sm" 
            : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
        }`}
        onClick={() => onViewChange("list")}
        aria-label="Switch to List view"
      >
        <List size={16} />
        <span>List</span>
      </button>
    </div>

    {/* Stage filter pills — shared by both Board and List */}
    <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar" role="group" aria-label="Filter by stage">
      {FILTER_STAGES.map((stage) => (
        <button
          key={stage.id}
          id={`filter-${stage.id}`}
          className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
            stageFilter === stage.id 
              ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" 
              : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"
          }`}
          onClick={() => onStageFilterChange(stage.id)}
          aria-pressed={stageFilter === stage.id}
        >
          {stage.label}
        </button>
      ))}
    </div>
  </section>
);

export default ViewToolbar;

