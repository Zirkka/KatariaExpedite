import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const validationResult = insertContactInquirySchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const validationError = fromError(validationResult.error);
        return res.status(400).json({ 
          error: "Validation failed", 
          message: validationError.toString() 
        });
      }

      // Create the contact inquiry
      const inquiry = await storage.createContactInquiry(validationResult.data);

      // In a real application, you would send an email notification here
      // For now, we'll just log it to the console
      console.log("New contact inquiry received:", {
        id: inquiry.id,
        name: inquiry.name,
        email: inquiry.email,
        projectType: inquiry.projectType,
        createdAt: inquiry.createdAt,
      });

      return res.status(201).json({
        success: true,
        message: "Contact inquiry submitted successfully",
        id: inquiry.id,
      });
    } catch (error) {
      console.error("Error submitting contact inquiry:", error);
      return res.status(500).json({ 
        error: "Internal server error",
        message: "Failed to submit contact inquiry. Please try again later." 
      });
    }
  });

  // Get all contact inquiries (for admin purposes - optional)
  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      return res.json(inquiries);
    } catch (error) {
      console.error("Error fetching contact inquiries:", error);
      return res.status(500).json({ 
        error: "Internal server error",
        message: "Failed to fetch contact inquiries." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
