import { NextResponse } from "next/server";
import { getTicketById } from "../../../../../lib/queries/getTickets";

// 1. Update the type to reflect that params is a Promise
type Params = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(request: Request, { params }: Params) {
    try {
        // 2. Await the params object before accessing properties
        const { id } = await params;
        const ticketId = Number(id);

        if (isNaN(ticketId)) {
            return NextResponse.json(
                { error: "Invalid ticket id" },
                { status: 400 }
            );
        }

        const ticket = await getTicketById(ticketId);

        if (!ticket) {
            return NextResponse.json(
                { error: "Ticket not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, ticket });
    } catch (error) {
        console.error("Error fetching ticket:", error);
        return NextResponse.json(
            { error: "Failed to fetch ticket" },
            { status: 500 }
        );
    }
}