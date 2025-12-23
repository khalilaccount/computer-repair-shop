// app/api/tickets/route.ts
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import { createTicketSchema } from '../../../../lib/zod/ticket';
import { db } from '../../../../db/index';
import { tickets } from '../../../../db/schema';

export async function POST(req: Request) {
    const { getUser } = getKindeServerSession();
    const user = await getUser();

    if (!user) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log(user);

    const body = await req.json();
    const parsed = createTicketSchema.safeParse(body);

    if (!parsed.success) {
        return Response.json(
            { error: parsed.error.flatten() },
            { status: 400 }
        );
    }

    await db.insert(tickets).values({
        ...parsed.data,
        customerId: user.id,   // ✅ backend responsibility
    });

    return Response.json({ success: true });
}

