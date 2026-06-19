//useApplications.js

import { useState, useEffect, useCallback, useRef } from "react";

const API_BASE_URL = "/applications";

// Small wrapper so every call doesn't repeat headers + error parsing
const request = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Request failed");
  }

  return response.json();
};

// Build query string from a params object, omitting empty/falsy values
const buildQueryString = (params = {}) => {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value && value !== "all") qs.set(key, value);
  });
  const str = qs.toString();
  return str ? `?${str}` : "";
};

export const useApplications = () => {
  // Full unfiltered list — source of truth for summary counts
  const [applications, setApplications] = useState([]);
  // Server-filtered list — used by board/list views
  const [filteredApplications, setFilteredApplications] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isFilterLoading, setIsFilterLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  // Detail-view state
  const [isFetchingDetail, setIsFetchingDetail] = useState(false);
  const [detailError, setDetailError] = useState(null);

  // Ref for debounce timer
  const debounceTimer = useRef(null);

  // ─── Fetch ALL applications (no filter) — runs once on mount ──────────────
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const result = await request(API_BASE_URL);
      const data = result.data || [];
      setApplications(data);
      setFilteredApplications(data); // initialise filtered = full list
    } catch (err) {
      console.error("Fetch data error:", err);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ─── Fetch with server-side filters (called when search/status changes) ───
  const fetchFiltered = useCallback(async ({ search = "", status = "all" } = {}) => {
    setIsFilterLoading(true);
    try {
      const qs = buildQueryString({ search, status });
      const result = await request(`${API_BASE_URL}${qs}`);
      setFilteredApplications(result.data || []);
    } catch (err) {
      console.error("Fetch filtered error:", err);
      // On failure, silently fall back — don't wipe the existing list
    } finally {
      setIsFilterLoading(false);
    }
  }, []);

  // ─── Debounced wrapper exposed to App.jsx ─────────────────────────────────
  // status changes fire immediately; search is debounced 350ms.
  const refetchWithFilters = useCallback(
    ({ search = "", status = "all" } = {}, { immediate = false } = {}) => {
      clearTimeout(debounceTimer.current);
      if (immediate) {
        fetchFiltered({ search, status });
      } else {
        debounceTimer.current = setTimeout(() => {
          fetchFiltered({ search, status });
        }, 350);
      }
    },
    [fetchFiltered]
  );

  // ─── Fetch single application by ID (for detail panel) ───────────────────
  const getApplicationById = useCallback(async (id) => {
    setIsFetchingDetail(true);
    setDetailError(null);
    try {
      const result = await request(`${API_BASE_URL}/${id}`);
      return result.data;
    } catch (err) {
      console.error("Get application by id error:", err);
      setDetailError(err.message || "Failed to load application details");
      return null;
    } finally {
      setIsFetchingDetail(false);
    }
  }, []);

  // ─── Derived counts — always from the UNFILTERED list ─────────────────────
  const totalCount = applications.length;
  const interviewingCount = applications.filter(
    (a) => a.status?.toLowerCase() === "interviewing"
  ).length;
  const offersCount = applications.filter(
    (a) => a.status?.toLowerCase() === "offer"
  ).length;
  const rejectedCount = applications.filter(
    (a) => a.status?.toLowerCase() === "rejected"
  ).length;

  // ─── Add new application ──────────────────────────────────────────────────
  const addApplication = async (appData) => {
    setIsSaving(true);
    setError(null);
    try {
      const result = await request(API_BASE_URL, {
        method: "POST",
        body: JSON.stringify({
          company_name: appData.company_name,
          job_title: appData.job_title,
          job_type: appData.job_type,
          status: appData.status,
          applied_date: appData.applied_date,
          notes: appData.notes,
        }),
      });
      const newApp = result.data;
      setApplications((prev) => [newApp, ...prev]);
      setFilteredApplications((prev) => [newApp, ...prev]);
    } catch (err) {
      console.error("Create application error:", err);
      setError(err.message || "Failed to add application");
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  // ─── Update application (completely or partially) ─────────────────────────
  const updateApplication = async (appData) => {
    setIsSaving(true);
    setError(null);
    try {
      const result = await request(`${API_BASE_URL}/${appData.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          company_name: appData.company_name,
          job_title: appData.job_title,
          job_type: appData.job_type,
          status: appData.status,
          applied_date: appData.applied_date,
          notes: appData.notes,
        }),
      });
      const updated = result.data;
      setApplications((prev) =>
        prev.map((a) => (a.id === appData.id ? updated : a))
      );
      setFilteredApplications((prev) =>
        prev.map((a) => (a.id === appData.id ? updated : a))
      );
      return updated;
    } catch (err) {
      console.error("Update application error:", err);
      setError(err.message || "Failed to update application");
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  // ─── Delete application ───────────────────────────────────────────────────
  const deleteApplication = async (id) => {
    setIsSaving(true);
    setError(null);
    try {
      await request(`${API_BASE_URL}/${id}`, { method: "DELETE" });
      setApplications((prev) => prev.filter((a) => a.id !== id));
      setFilteredApplications((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      console.error("Delete application error:", err);
      setError(err.message || "Failed to delete application");
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  // ─── Drag and drop status update shortcut (optimistic, with rollback) ─────
  const moveStage = async (id, newStage) => {
    const prevApps = applications;
    const prevFiltered = filteredApplications;
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStage } : a))
    );
    setFilteredApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStage } : a))
    );
    setError(null);
    try {
      const result = await request(`${API_BASE_URL}/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStage }),
      });
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? result.data : a))
      );
      setFilteredApplications((prev) =>
        prev.map((a) => (a.id === id ? result.data : a))
      );
    } catch (err) {
      console.error("Move stage error:", err);
      setApplications(prevApps); // rollback optimistic update
      setFilteredApplications(prevFiltered);
      setError("Failed to update status. Please try again.");
    }
  };

  // ─── Client-side filter (kept for sorting; server already orders by date) ─
  // Callers can still use this if they want an instant local filter pass,
  // but the primary filtered dataset now comes from the server via fetchFiltered.
  const getFiltered = (searchQuery = "", stageFilter = "all") =>
    filteredApplications
      .filter((app) => {
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          q === "" ||
          app.company_name?.toLowerCase().includes(q) ||
          app.job_title?.toLowerCase().includes(q);

        const matchesStage =
          stageFilter.toLowerCase() === "all" ||
          app.status?.toLowerCase() === stageFilter.toLowerCase();

        return matchesSearch && matchesStage;
      })
      .sort((a, b) => new Date(b.applied_date) - new Date(a.applied_date));

  return {
    applications,
    filteredApplications,
    isLoading,
    isFilterLoading,
    isError,
    isSaving,
    error,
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
    retry: fetchData,
  };
};