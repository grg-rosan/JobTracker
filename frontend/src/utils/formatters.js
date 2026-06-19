/**
 * Shared formatting utilities for job application display.
 */

/**
 * Formats a YYYY-MM-DD date string to "Mon DD" without timezone issues.
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    const year = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1; // 0-indexed
    const day = parseInt(parts[2]);
    const dateObj = new Date(year, month, day);
    if (!isNaN(dateObj.getTime())) {
      return dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
  }
  return dateStr;
};

/**
 * Returns consistent pastel HSL background/text/border styles
 * derived by hashing the company name character codes.
 */
export const getLogoStyles = (name) => {
  let hash = 0;
  const str = name || "Company";
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return {
    backgroundColor: `hsl(${hue}, 75%, 93%)`,
    color: `hsl(${hue}, 75%, 35%)`,
    border: `1px solid hsl(${hue}, 75%, 85%)`,
  };
};

/** Capitalises first letter. */
export const capitalise = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
