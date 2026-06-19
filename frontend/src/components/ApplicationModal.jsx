import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

const getTodayDateString = () => {
  const today = new Date();
  return today.toISOString().split("T")[0];
};

const ApplicationModal = ({ isOpen, onClose, onSave, application, defaultStage, isSaving }) => {
  const [formData, setFormData] = useState(() => {
    if (application) {
      return { ...application, status: application.status || "Applied" };
    }
    return {
      company_name: "",
      job_title: "",
      job_type: "Full-time",
      status: defaultStage || "Applied",
      applied_date: getTodayDateString(),
      notes: ""
    };
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  // Re-sync form whenever the modal opens or target application changes.
  // Needed because if this component stays mounted between opens,
  // useState's initializer only runs once and would otherwise leave stale data.
  useEffect(() => {
    if (isOpen) {
      if (application) {
        setFormData({ ...application, status: application.status || "Applied" });
      } else {
        setFormData({
          company_name: "",
          job_title: "",
          job_type: "Full-time",
          status: defaultStage || "Applied",
          applied_date: getTodayDateString(),
          notes: ""
        });
      }
      setErrors({});
      setSubmitError("");
    }
  }, [isOpen, application, defaultStage]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen && !isSaving) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, isSaving]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    const newErrors = {};
    if (!formData.company_name || !formData.company_name.trim()) {
      newErrors.company_name = "Company name is required";
    } else if (formData.company_name.trim().length < 2) {
      newErrors.company_name = "Company name must be at least 2 characters";
    }

    if (!formData.job_title || !formData.job_title.trim()) {
      newErrors.job_title = "Job title is required";
    }

    if (!formData.applied_date) {
      newErrors.applied_date = "Applied date is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitError("");
    try {
      await onSave(formData);
    } catch (err) {
      setSubmitError(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && !isSaving && onClose()}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-slate-800">
            {application ? "Edit application" : "Add job application"}
          </h2>
          <button
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors disabled:opacity-50"
            onClick={onClose}
            disabled={isSaving}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="company_name" className="text-sm font-semibold text-slate-700">Company name *</label>
              <input
                type="text"
                id="company_name"
                name="company_name"
                placeholder="e.g. Stripe"
                value={formData.company_name}
                onChange={handleChange}
                disabled={isSaving}
                className={`w-full px-4 py-2 rounded-lg border outline-none transition-all ${
                  errors.company_name ? "border-red-500 focus:ring-2 focus:ring-red-200 bg-red-50" : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                }`}
              />
              {errors.company_name && <p className="text-xs font-medium text-red-500">{errors.company_name}</p>}
            </div>

            <div className="space-y-1">
              <label htmlFor="job_title" className="text-sm font-semibold text-slate-700">Job title *</label>
              <input
                type="text"
                id="job_title"
                name="job_title"
                placeholder="e.g. Frontend Engineer"
                value={formData.job_title}
                onChange={handleChange}
                disabled={isSaving}
                className={`w-full px-4 py-2 rounded-lg border outline-none transition-all ${
                  errors.job_title ? "border-red-500 focus:ring-2 focus:ring-red-200 bg-red-50" : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                }`}
              />
              {errors.job_title && <p className="text-xs font-medium text-red-500">{errors.job_title}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="job_type" className="text-sm font-semibold text-slate-700">Job type</label>
              <select
                id="job_type"
                name="job_type"
                value={formData.job_type}
                onChange={handleChange}
                disabled={isSaving}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              >
                <option value="Internship">Internship</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="status" className="text-sm font-semibold text-slate-700">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={isSaving}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="applied_date" className="text-sm font-semibold text-slate-700">Applied date *</label>
            <input
              type="date"
              id="applied_date"
              name="applied_date"
              value={formData.applied_date}
              onChange={handleChange}
              disabled={isSaving}
              className={`w-full px-4 py-2 rounded-lg border outline-none transition-all ${
                errors.applied_date ? "border-red-500 focus:ring-2 focus:ring-red-200 bg-red-50" : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              }`}
            />
            {errors.applied_date && <p className="text-xs font-medium text-red-500">{errors.applied_date}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="notes" className="text-sm font-semibold text-slate-700">Notes (optional)</label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="e.g. Next steps, salary expectations..."
              value={formData.notes || ""}
              onChange={handleChange}
              disabled={isSaving}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 resize-none"
            />
          </div>

          {submitError && (
            <p className="text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
              {submitError}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-6 py-2 text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSaving && <Loader2 size={16} className="animate-spin" />}
              {application ? "Save changes" : "Add job"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationModal;