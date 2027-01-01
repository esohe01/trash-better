import { NextResponse } from "next/server";
import { signUpFormSchema } from "@/lib/auth-schemas";

export async function POST(request: Request) {
  const input: unknown = await request.json().catch(() => null);
  const parsed = signUpFormSchema.safeParse(input);
  if (!parsed.success) {
    return NextResponse.json({ fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
