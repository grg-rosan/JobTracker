import React, { useState, useEffect, useRef } from "react";
import { useApplications } from "./hooks/useApplications";

// Layout components
import Header        from "./components/Header";
import SummaryCards  from "./components/SummaryCards";
import ViewToolbar   from "./components/ViewToolbar";

// View components
import KanbanBoard   from "./components/KanbanBoard";
import JobListPage   from "./components/JobListPage";

// Dialog / panel components
import ApplicationModal       from "./components/ApplicationModal";
import ConfirmDialog          from "./components/ConfirmDialog";
import ApplicationDetailPanel from "./components/ApplicationDetailPanel";

/**
 * App — thin orchestration layer.
 * All state logic lives in useApplications; each UI section is its own component.
 */
function App() {
  // ─── Application data & CRUD ──────────────────────────────────────────────
  const {
    applications,
    filteredApplications,
    isLoading,
    isFilterLoading,
    isError,
    isSaving,
    totalCount,
    interviewingCount,
    offersCount,
    rejectedCount,
    getFiltered,
    refetchWithFilters,
    getApplicationById,
    isFetchingDetail,
    detailError,
    addApplication,
    updateApplication,
    deleteApplication,
    moveStage,
    retry,
  } = useApplications();

  // ─── UI state ─────────────────────────────────────────────────────────────
  const [viewMode,     setViewMode]     = useState("board"); // "board" | "list"
  const [stageFilter,  setStageFilter]  = useState("all");
  const [searchQuery,  setSearchQuery]  = useState("");

  // Add / Edit modal
  const [isModalOpen,           setIsModalOpen]           = useState(false);
  const [editingApplication,    setEditingApplication]    = useState(null);
  const [modalPreselectedStage, setModalPreselectedStage] = useState(null);

  // Delete confirm dialog
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  // ─── Detail panel state ───────────────────────────────────────────────────
  const [isDetailOpen, setIsDetailOpen]   = useState(false);
  const [detailApp,    setDetailApp]      = useState(null);  // locally cached app
  const [freshApp,     setFreshApp]       = useState(null);  // server-fetched copy

  // ─── Server-side filter effect ────────────────────────────────────────────
  // Status changes fire immediately; search is debounced inside refetchWithFilters.
  const isFirstRender = useRef(true);
  useEffect(() => {
    // Skip on the very first render — the mount fetch already loads all apps.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    refetchWithFilters({ search: searchQuery, status: stageFilter }, { immediate: stageFilter !== "all" && searchQuery === "" });
  }, [searchQuery, stageFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Derived data ─────────────────────────────────────────────────────────
  // filteredApplications comes from the server; getFiltered is used only for
  // client-side sort stability (server already orders by applied_date DESC).
  const displayApps = getFiltered(searchQuery, stageFilter);

  const pendingApp = pendingDeleteId
    ? applications.find((a) => a.id === pendingDeleteId)
    : null;

  // ─── Handlers: modal ──────────────────────────────────────────────────────
  const handleAddClick = (stageId = null) => {
    setEditingApplication(null);
    setModalPreselectedStage(stageId);
    setIsModalOpen(true);
  };

  const handleEditClick = (app) => {
    setEditingApplication(app);
    setModalPreselectedStage(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingApplication(null);
    setModalPreselectedStage(null);
  };

  const handleSaveApplication = async (appData) => {
    let updated;
    if (editingApplication) {
      updated = await updateApplication(appData);
    } else {
      await addApplication(appData);
    }
    handleCloseModal();
    // If detail panel is open for this app, close it (the list/board reflects
    // the locally patched data already; no extra refetch needed).
    if (detailApp?.id === appData.id) {
      setIsDetailOpen(false);
      setDetailApp(null);
      setFreshApp(null);
    }
  };

  // ─── Handlers: delete via ConfirmDialog ───────────────────────────────────
  const handleRequestDelete = (id) => setPendingDeleteId(id);

  const handleConfirmDelete = async () => {
    if (pendingDeleteId) await deleteApplication(pendingDeleteId);
    // Close detail panel if the deleted app was being viewed
    if (detailApp?.id === pendingDeleteId) {
      setIsDetailOpen(false);
      setDetailApp(null);
      setFreshApp(null);
    }
    setPendingDeleteId(null);
  };

  const handleCancelDelete = () => setPendingDeleteId(null);

  // ─── Handlers: detail panel ───────────────────────────────────────────────
  const handleViewDetail = async (app) => {
    // Show local data immediately
    setDetailApp(app);
    setFreshApp(null);
    setIsDetailOpen(true);
    // Fetch fresh copy from server in the background
    const fresh = await getApplicationById(app.id);
    if (fresh) setFreshApp(fresh);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setDetailApp(null);
    setFreshApp(null);
  };

  const handleDetailEdit = (app) => {
    // Close detail panel, open edit modal
    handleCloseDetail();
    handleEditClick(app);
  };

  const handleDetailRetry = () => {
    if (detailApp) handleViewDetail(detailApp);
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  if (isError) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200 border border-slate-100 max-w-sm w-full text-center space-y-6">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-800">Something went wrong</h2>
            <p className="text-slate-500 text-sm">We couldn't load your applications. Please check your connection and try again.</p>
          </div>
          <button
            onClick={retry}
            className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 active:scale-95"
          >
            Retry Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddClick={handleAddClick}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <SummaryCards
          total={totalCount}
          interviewing={interviewingCount}
          offers={offersCount}
          rejected={rejectedCount}
        />

        <ViewToolbar
          viewMode={viewMode}
          onViewChange={setViewMode}
          stageFilter={stageFilter}
          onStageFilterChange={setStageFilter}
        />

        <div className="flex-1 overflow-auto bg-white/50">
          {viewMode === "board" ? (
            <KanbanBoard
              applications={displayApps}
              onEdit={handleEditClick}
              onDelete={handleRequestDelete}
              onMove={moveStage}
              onAddClick={handleAddClick}
              onViewDetail={handleViewDetail}
              isLoading={isLoading || isFilterLoading}
              stageFilter={stageFilter}
            />
          ) : (
            <JobListPage
              applications={displayApps}
              onEdit={handleEditClick}
              onDelete={handleRequestDelete}
              onViewDetail={handleViewDetail}
              isLoading={isLoading || isFilterLoading}
            />
          )}
        </div>
      </main>

      <ApplicationModal
        key={editingApplication?.id || modalPreselectedStage || "new"}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveApplication}
        application={editingApplication}
        defaultStage={modalPreselectedStage}
        isSaving={isSaving}
      />

      <ConfirmDialog
        isOpen={pendingDeleteId !== null}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Delete application?"
        message={`Are you sure you want to remove the application for ${pendingApp?.job_title} at ${pendingApp?.company_name}? This cannot be undone.`}
        isSaving={isSaving}
      />

      <ApplicationDetailPanel
        isOpen={isDetailOpen}
        app={detailApp}
        freshApp={freshApp}
        isFetchingDetail={isFetchingDetail}
        detailError={detailError}
        onClose={handleCloseDetail}
        onEdit={handleDetailEdit}
        onRetry={handleDetailRetry}
      />
    </div>
  );
}

export default App;
