import { db } from "../drizzle";
import { tickets } from "../../db/schemaTickets"

await db.insert(tickets).values([
    {
        title: "Laptop won't turn on",
        description: "The customer reports the laptop does not power up at all.",
        customerId: "kinde-id-of-customer",
        customerAddress: "123 Main St",
        customerZip: "10001",
        customerPhone: "+1234567890",
        customerNotes: "Customer prefers morning appointments",
        priority: "HIGH",
    },
    {
        title: "Phone screen cracked",
        description: "Customer accidentally dropped the phone and the screen cracked.",
        customerId: "kinde-id-of-customer",
        customerAddress: "123 Main St",
        customerZip: "10001",
        customerPhone: "+1234567890",
        customerNotes: "Urgent repair",
        priority: "MEDIUM",
    },
]);