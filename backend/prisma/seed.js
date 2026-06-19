import "dotenv/config";
import { PrismaClient, JobType, ApplicationStatus } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const initialApplications = [
  {
    company_name: "Figma",
    job_title: "Design Engineer",
    job_type: JobType.Full_time,
    status: ApplicationStatus.Applied,
    applied_date: new Date("2026-06-17"),
    notes: "Figma is a collaborative web application for interface design."
  },
  {
    company_name: "Raycast",
    job_title: "Full-stack Developer",
    job_type: JobType.Full_time,
    status: ApplicationStatus.Applied,
    applied_date: new Date("2026-06-16"),
    notes: "Raycast is a super fast, extensible launcher."
  },
  {
    company_name: "Vercel",
    job_title: "Frontend Engineer",
    job_type: JobType.Full_time,
    status: ApplicationStatus.Interviewing,
    applied_date: new Date("2026-06-15"),
    notes: "Deployments and Next.js platform."
  },
  {
    company_name: "Retool",
    job_title: "Frontend Engineer",
    job_type: JobType.Full_time,
    status: ApplicationStatus.Applied,
    applied_date: new Date("2026-06-13"),
    notes: "Platform for building internal tools."
  },
  {
    company_name: "Linear",
    job_title: "Product Engineer",
    job_type: JobType.Full_time,
    status: ApplicationStatus.Interviewing,
    applied_date: new Date("2026-06-12"),
    notes: "Linear is a issue tracking tool."
  },
  {
    company_name: "Stripe",
    job_title: "Frontend Engineer",
    job_type: JobType.Full_time,
    status: ApplicationStatus.Offer,
    applied_date: new Date("2026-06-10"),
    notes: "Payments infrastructure."
  },
  {
    company_name: "Airbnb",
    job_title: "Software Engineer",
    job_type: JobType.Full_time,
    status: ApplicationStatus.Rejected,
    applied_date: new Date("2026-06-08"),
    notes: "Vacation rental marketplace."
  },
  {
    company_name: "Google",
    job_title: "Software Engineer Internship",
    job_type: JobType.Internship,
    status: ApplicationStatus.Applied,
    applied_date: new Date("2026-06-18"),
    notes: "Search and cloud services."
  }
];

async function main() {
  console.log("Seeding database...");
  
  // Clear existing applications to ensure seed data is loaded fresh
  await prisma.application.deleteMany();
  
  for (const app of initialApplications) {
    await prisma.application.create({ data: app });
  }
  console.log(`Successfully seeded ${initialApplications.length} applications.`);
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });