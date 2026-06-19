import prisma from "../prisma.js";
import { createApplicationSchema, updateApplicationSchema } from "../validation/application.validation.js";

// Map job_type from frontend ("Full-time") to Prisma ("Full_time")
const mapJobTypeToPrisma = (jobType) => {
  if (jobType === "Full-time") return "Full_time";
  if (jobType === "Part-time") return "Part_time";
  return jobType;
};

// Map job_type from Prisma ("Full_time") to frontend ("Full-time")
const mapJobTypeToFrontend = (jobType) => {
  if (jobType === "Full_time") return "Full-time";
  if (jobType === "Part_time") return "Part-time"; 
  return jobType;
};

// Format application response to match frontend expectations
const formatApplicationResponse = (app) => {
  if (!app) return app;
  return {
    ...app,
    job_type: mapJobTypeToFrontend(app.job_type),
  };
};

// Get all applications (supporting status and search filters)
export const getApplications = async (req, res, next) => {
  try {
    const { status, search } = req.query;

    const where = {};

    // Filter by status if provided
    if (status && typeof status === "string" && status.trim() !== "") {
      const upperStatus = status.trim();
      
      // Map case-insensitively to matching enums
      const validStatuses = ["Applied", "Interviewing", "Offer", "Rejected"];
      const matchedStatus = validStatuses.find(
        (s) => s.toLowerCase() === upperStatus.toLowerCase()
      );

      if (matchedStatus) {
        where.status = matchedStatus;
      }
    }

    // Filter by search query (company_name or job_title)
    if (search && typeof search === "string" && search.trim() !== "") {
      const queryStr = search.trim();
      where.OR = [
        { company_name: { contains: queryStr, mode: "insensitive" } },
        { job_title: { contains: queryStr, mode: "insensitive" } },
      ];
    }

    const applications = await prisma.application.findMany({
      where,
      orderBy: {
        applied_date: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications.map(formatApplicationResponse),
    });
  } catch (error) {
    next(error);
  }
};

// Get a single application by ID
export const getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const application = await prisma.application.findUnique({
      where: { id },
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: `Application with ID ${id} not found`,
      });
    }

    return res.status(200).json({
      success: true,
      data: formatApplicationResponse(application),
    });
  } catch (error) {
    next(error);
  }
};

// Create a new application
export const createApplication = async (req, res, next) => {
  try {
    // Validate request body
    const validatedData = createApplicationSchema.parse(req.body);

    const application = await prisma.application.create({
      data: {
        company_name: validatedData.company_name,
        job_title: validatedData.job_title,
        job_type: mapJobTypeToPrisma(validatedData.job_type),
        status: validatedData.status,
        applied_date: new Date(validatedData.applied_date),
        notes: validatedData.notes,
      },
    });

    return res.status(201).json({
      success: true,
      data: formatApplicationResponse(application),
    });
  } catch (error) {
    next(error);
  }
};

// Update an application partially
export const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate request update body
    const validatedData = updateApplicationSchema.parse(req.body);

    const updateData = { ...validatedData };

    if (validatedData.job_type) {
      updateData.job_type = mapJobTypeToPrisma(validatedData.job_type);
    }
    // Format applied_date to Date object if provided
    if (validatedData.applied_date) {
      updateData.applied_date = new Date(validatedData.applied_date);
    }

    const application = await prisma.application.update({
      where: { id },
      data: updateData,
    });

    return res.status(200).json({
      success: true,
      data: formatApplicationResponse(application),
    });
  } catch (error) {
    next(error);
  }
};

// Delete an application
export const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.application.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
