import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { businessProfiles, users } from "@/db/schema";
import { profileSchema } from "@/lib/profile-schema";
import { getSession } from "@/lib/session";

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Sign in to update your profile." }, { status: 401 });

  const payload: unknown = await request.json().catch(() => null);
  const parsed = profileSchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: "Check the highlighted profile fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });

  await db.update(users).set({
    fullName: parsed.data.fullName,
    phone: parsed.data.phone,
    state: parsed.data.state || null,
    city: parsed.data.city || null,
    avatarUrl: parsed.data.avatarUrl || null,
    updatedAt: new Date(),
  }).where(eq(users.id, session.user.id));

  if (parsed.data.isBusiness) {
    await db.insert(businessProfiles).values({
      userId: session.user.id,
      businessName: parsed.data.businessName,
      businessType: parsed.data.businessType,
      description: parsed.data.businessDescription || null,
      state: parsed.data.businessState,
      city: parsed.data.businessCity,
    }).onConflictDoUpdate({
      target: businessProfiles.userId,
      set: {
        businessName: parsed.data.businessName,
        businessType: parsed.data.businessType,
        description: parsed.data.businessDescription || null,
        state: parsed.data.businessState,
        city: parsed.data.businessCity,
        updatedAt: new Date(),
      },
    });
  } else {
    await db.delete(businessProfiles).where(eq(businessProfiles.userId, session.user.id));
  }

  return NextResponse.json({ ok: true });
}
