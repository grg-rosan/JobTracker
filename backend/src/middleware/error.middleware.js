import { ZodError } from "zod";
import { Prisma } from "@prisma/client";

export const errorHandler = (err, req, res, next) => {
  console.error("Error encountered:", err);

  // Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Validation Error",
      errors: err.flatten().fieldErrors,
    });
  }

  // Prisma database errors
if (err instanceof Prisma.PrismaClientKnownRequestError) {
  if (err.code === "P2025") {
    return res.status(404).json({ success: false, message: "Resource not found" });
  }
  if (err.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "A record with this value already exists",
    });
  }
  return res.status(400).json({
    success: false,
    message: "Invalid database operation",
  });
}
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  return res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};
