import React from "react";
import { MapPin, DollarSign, Pencil, Trash2, Inbox } from "lucide-react";

const ListView = ({ applications, onEdit, onDelete }) => {
  // Safe timezone-independent date formatter
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]) - 1;
      const day = parseInt(parts[2]);
      const dateObj = new Date(year, month, day);
      if (!isNaN(dateObj.getTime())) {
        return dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      }
    }
    return dateStr;
  };

  const getLogoStyles = (name) => {
    let hash = 0;
    const str = name || "Company";
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return {
      backgroundColor: `hsl(${hue}, 75%, 93%)`,
      color: `hsl(${hue}, 75%, 35%)`,
      border: `1px solid hsl(${hue}, 75%, 85%)`
    };
  };

  if (applications.length === 0) {
    return (
      <div className="list-view-container">
        <div className="no-data-state">
          <Inbox className="no-data-icon" />
          <h3>No applications found</h3>
          <p>Try refining your search or add a new job application to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-view-container">
      <div className="list-table-wrapper">
        <table className="list-table">
          <thead>
            <tr>
              <th>Role / Company</th>
              <th>Location</th>
              <th>Salary</th>
              <th>Stage</th>
              <th>Priority</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>
                  <div className="list-role-info">
                    <div className="logo-circle" style={getLogoStyles(app.company)}>
                      {app.company ? app.company.charAt(0) : "?"}
                    </div>
                    <div>
                      <div className="role-title" style={{ fontSize: "14px", fontWeight: "600" }}>
                        {app.role}
                      </div>
                      <div className="company-name" style={{ margin: 0, fontSize: "12px" }}>
                        {app.company}
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  {app.location ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <MapPin size={14} style={{ color: "var(--text-muted)" }} />
                      <span>{app.location}</span>
                    </div>
                  ) : (
                    <span style={{ color: "var(--text-muted)", fontSize: "13px" }}>—</span>
                  )}
                </td>
                <td>
                  {app.salary ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <DollarSign size={14} style={{ color: "var(--text-muted)" }} />
                      <span>{app.salary}</span>
                    </div>
                  ) : (
                    <span style={{ color: "var(--text-muted)", fontSize: "13px" }}>—</span>
                  )}
                </td>
                <td>
                  <span className={`stage-pill ${app.stage?.toLowerCase()}`}>
                    <span
                      className={`column-dot ${app.stage?.toLowerCase()}`}
                      style={{ margin: 0 }}
                    ></span>
                    <span style={{ textTransform: "capitalize" }}>{app.stage}</span>
                  </span>
                </td>
                <td>
                  <span className={`badge ${app.priority?.toLowerCase() || "medium"}`}>
                    {app.priority}
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: "13px", fontWeight: "500", color: "var(--text-secondary)" }}>
                    {formatDate(app.date)}
                  </span>
                </td>
                <td>
                  <div className="list-actions">
                    <button
                      className="card-action-btn"
                      onClick={() => onEdit(app)}
                      title="Edit Application"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      className="card-action-btn delete"
                      onClick={() => onDelete(app.id)}
                      title="Delete Application"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListView;
