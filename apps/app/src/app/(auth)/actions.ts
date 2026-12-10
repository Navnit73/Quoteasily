"use server";
import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { connectDb } from "@/lib/db";
import { rateLimit, RateLimitError } from "@/lib/rate-limit";
import { loginSchema, signupSchema } from "@/lib/validators";
import { User } from "@/models/User";

export type AuthState = { error?: string; fields?: Record<string, string> } | undefined;

const clientIp = async () => (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

export async function loginAction(_: AuthState, form: FormData): Promise<AuthState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  try {
    await rateLimit(`login:${await clientIp()}:${parsed.data.email}`, 8, 60);
    await signIn("credentials", { ...parsed.data, redirectTo: String(form.get("next") || "/dashboard") });
  } catch (e) {
    if (e instanceof RateLimitError) return { error: e.message };
    if (e instanceof AuthError) return { error: "Email or password is incorrect." };
    throw e; // redirect on success
  }
}

export async function signupAction(_: AuthState, form: FormData): Promise<AuthState> {
  const parsed = signupSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message, fields: Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])) };
  try {
    await rateLimit(`signup:${await clientIp()}`, 5, 60);
  } catch (e) {
    return { error: (e as Error).message };
  }
  await connectDb();
  if (await User.exists({ email: parsed.data.email })) return { error: "An account with this email already exists. Log in instead." };
  await User.create({ name: parsed.data.name, email: parsed.data.email, passwordHash: await bcrypt.hash(parsed.data.password, 11) });
  await signIn("credentials", { email: parsed.data.email, password: parsed.data.password, redirectTo: "/onboarding" });
}

export async function googleAction() {
  await signIn("google", { redirectTo: "/dashboard" });
}
