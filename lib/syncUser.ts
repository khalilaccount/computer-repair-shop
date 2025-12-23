// lib/syncUser.ts
"use server";

import { db } from "./drizzle";
import { users } from "../db/schema";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { eq } from "drizzle-orm";

export async function syncUser() {
    const { getUser } = getKindeServerSession();
    const kindeUser = await getUser();

    if (!kindeUser || !kindeUser.email) return null;

    // 1️⃣ Find user by kindeId (NOT users.id)
    const existingUsers = await db
        .select()
        .from(users)
        .where(eq(users.kindeId, kindeUser.id));

    // 2️⃣ If user exists → return it
    if (existingUsers.length > 0) {
        return existingUsers[0];
    }

    // 3️⃣ Otherwise create user
    const [newUser] = await db
        .insert(users)
        .values({
            kindeId: kindeUser.id,
            email: kindeUser.email,
            name: kindeUser.given_name ?? "",
            role: "CUSTOMER",
        })
        .returning();

    return newUser;
}
