import { db } from "../../db"
import { tickets } from "../../db/schema"
import { eq } from "drizzle-orm";

export async function getTickets(customerId: string) {
    return await db.query.tickets.findMany({
        where: eq(tickets.customerId, customerId),
    });
}


export async function getTicketById(ticketId: number) {
    const ticket = await db.query.tickets.findFirst({
        where: eq(tickets.id, ticketId),
    });

    return ticket;
}
