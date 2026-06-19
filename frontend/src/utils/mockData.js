export const INITIAL_APPLICATIONS = [
  {
    id: "app-1",
    company: "Figma",
    role: "Design Engineer",
    type: "Full-time",
    stage: "Applied",
    date: "2026-06-17",
    notes: "Figma is a collaborative web application for interface design."
  },
  {
    id: "app-2",
    company: "Raycast",
    role: "Full-stack Developer",
    type: "Full-time",
    stage: "Applied",
    date: "2026-06-16",
    notes: "Raycast is a super fast, extensible launcher."
  },
  {
    id: "app-3",
    company: "Vercel",
    role: "Frontend Engineer",
    type: "Full-time",
    stage: "Interviewing",
    date: "2026-06-15",
    notes: "Deployments and Next.js platform."
  },
  {
    id: "app-4",
    company: "Retool",
    role: "Frontend Engineer",
    type: "Full-time",
    stage: "Applied",
    date: "2026-06-13",
    notes: "Platform for building internal tools."
  },
  {
    id: "app-5",
    company: "Linear",
    role: "Product Engineer",
    type: "Full-time",
    stage: "Interviewing",
    date: "2026-06-12",
    notes: "Linear is a issue tracking tool."
  },
  {
    id: "app-6",
    company: "Stripe",
    role: "Frontend Engineer",
    type: "Full-time",
    stage: "Offer",
    date: "2026-06-10",
    notes: "Payments infrastructure."
  },
  {
    id: "app-7",
    company: "Airbnb",
    role: "Software Engineer",
    type: "Full-time",
    stage: "Rejected",
    date: "2026-06-08",
    notes: "Vacation rental marketplace."
  },
  {
    id: "app-8",
    company: "Google",
    role: "Software Engineer Internship",
    type: "Internship",
    stage: "Applied",
    date: "2026-06-18",
    notes: "Search and cloud services."
  }
];

export const getStoredApplications = () => {
  const stored = localStorage.getItem("job_applications");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Error parsing stored applications", e);
    }
  }
  
  // Seed initial applications if none are stored
  localStorage.setItem("job_applications", JSON.stringify(INITIAL_APPLICATIONS));
  return INITIAL_APPLICATIONS;
};

export const saveStoredApplications = (apps) => {
  localStorage.setItem("job_applications", JSON.stringify(apps));
};

