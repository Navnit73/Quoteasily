"use client";
import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AuthState } from "./actions";

type Props = { mode: "login" | "signup"; action: (s: AuthState, f: FormData) => Promise<AuthState>; googleAction?: () => Promise<void>; next?: string; defaultEmail?: string };

export function AuthForm({ mode, action, googleAction, next, defaultEmail }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const signup = mode === "signup";
  return (
    <>
      <h1 className="text-2xl font-medium">{signup ? "Create your account" : "Log in to QuoteEasily"}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{signup ? "Free plan, no credit card. Send your first quote in minutes." : "Welcome back. Your quotes, customers and price book are where you left them."}</p>
      {googleAction && (
        <form action={googleAction} className="mt-6">
          <Button type="submit" variant="outline" className="w-full">Continue with Google</Button>
        </form>
      )}
      <form action={formAction} className="mt-6 space-y-4" noValidate>
        {next && <input type="hidden" name="next" value={next} />}
        {signup && (
          <div className="space-y-1.5">
            <Label htmlFor="name">Your name</Label>
            <Input id="name" name="name" autoComplete="name" required aria-invalid={!!state?.fields?.name} />
            {state?.fields?.name && <p className="text-sm text-destructive">{state.fields.name}</p>}
          </div>
        )}
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={defaultEmail} autoComplete="email" inputMode="email" required aria-invalid={!!state?.fields?.email} />
          {state?.fields?.email && <p className="text-sm text-destructive">{state.fields.email}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} required minLength={signup ? 8 : 1} aria-invalid={!!state?.fields?.password} />
          {state?.fields?.password && <p className="text-sm text-destructive">{state.fields.password}</p>}
        </div>
        {state?.error && !state.fields && <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{state.error}</p>}
        <Button type="submit" className="w-full" pending={pending}>{signup ? "Create account" : "Log in"}</Button>
      </form>
      {signup && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          By creating an account you agree to the <a href="https://quoteasily.com/terms" className="underline underline-offset-2" target="_blank" rel="noopener">Terms</a> and <a href="https://quoteasily.com/privacy-policy" className="underline underline-offset-2" target="_blank" rel="noopener">Privacy Policy</a>.
        </p>
      )}
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {signup ? <>Have an account? <Link href="/login" className="font-medium text-primary">Log in</Link></> : <>New here? <Link href="/signup" className="font-medium text-primary">Create an account</Link></>}
      </p>
    </>
  );
}
