// KanbanBoard.jsx

import React, { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import JobCard from "./JobCard";

const STAGES = [
  { id: "Applied",      title: "Applied",      color: "bg-blue-500"    },
  { id: "Interviewing", title: "Interviewing", color: "bg-amber-500"   },
  { id: "Offer",        title: "Offer",        color: "bg-emerald-500" },
  { id: "Rejected",     title: "Rejected",     color: "bg-rose-500"    },
];

const KanbanBoard = ({
  applications,
  onEdit,
  onDelete,
  onMove,
  onAddClick,
  onViewDetail,
  isLoading,
  stageFilter = "all",
}) => {
  const [dragOverStage, setDragOverStage] = useState(null);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center p-20">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          <p className="text-slate-500 font-bold animate-pulse">Loading Pipeline...</p>
        </div>
      </div>
    );
  }

  const getAppsForStage = (stageId) =>
    applications.filter((a) => a.status === stageId);

  const handleDragOver = (e) => e.preventDefault();

  const handleDragEnter = (e, stageId) => {
    e.preventDefault();
    setDragOverStage(stageId);
  };

  const handleDragLeave = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    setDragOverStage(null);
  };

  const handleDrop = (e, stageId) => {
    e.preventDefault();
    setDragOverStage(null);
    const appId = e.dataTransfer.getData("text/plain");
    const app = applications.find((a) => a.id === appId);
    if (appId && app?.status !== stageId) onMove(appId, stageId);
  };

  return (
    <div className="h-full flex gap-6 p-6 overflow-x-auto min-h-[calc(100vh-280px)]">
      {STAGES.map((stage) => {
        const apps = getAppsForStage(stage.id);
        const isDragOver = dragOverStage === stage.id;
        const isHiddenOnMobile =
          stageFilter !== "all" &&
          stageFilter.toLowerCase() !== stage.id.toLowerCase();

        return (
          <div
            key={stage.id}
            className={`flex-shrink-0 w-80 flex-col rounded-2xl transition-all duration-200 ${
              isDragOver
                ? "bg-slate-200/50 ring-2 ring-indigo-400 ring-dashed"
                : "bg-slate-100/40"
            } ${isHiddenOnMobile ? "hidden md:flex" : "flex"}`}
            onDragOver={handleDragOver}
            onDragEnter={(e) => handleDragEnter(e, stage.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, stage.id)}
            onDragEnd={() => setDragOverStage(null)}
          >
            {/* Column header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${stage.color} shadow-sm shadow-black/10`} />
                <h2 className="text-sm font-extrabold text-slate-700 uppercase tracking-widest italic">
                  {stage.title}
                </h2>
                <span className="px-2 py-0.5 bg-white text-slate-500 text-[10px] font-black rounded-lg border border-slate-200 shadow-sm">
                  {apps.length}
                </span>
              </div>
              <button
                className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-all shadow-sm"
                onClick={() => onAddClick?.(stage.id)}
                title={`Add to ${stage.title}`}
              >
                <Plus size={16} strokeWidth={3} />
              </button>
            </div>

            {/* Cards */}
            <div className="flex-1 p-3 space-y-4 overflow-y-auto no-scrollbar min-h-[150px]">
              {apps.length > 0 ? (
                apps.map((app) => (
                  <JobCard
                    key={app.id}
                    application={app}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onViewDetail={onViewDetail}
                  />
                ))
              ) : (
                <div className="h-24 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-xs font-bold text-center p-4">
                  Drag jobs here or click + to add
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
