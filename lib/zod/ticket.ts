import { z } from "zod";

export const createTicketSchema = z.object({
    title: z.string().min(3, "Title is too short"),
    description: z.string().min(10, "Description is too short"),
    customerAddress: z.string().min(5),
    customerZip: z.string().min(3),
    customerPhone: z.string().min(6),
    customerNotes: z.string().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
});

// If you allow batch insert
export const createTicketsSchema = z.array(createTicketSchema);
