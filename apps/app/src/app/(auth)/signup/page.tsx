import type { Metadata } from "next";
import { isGoogleEnabled } from "@/auth";
import { AuthForm } from "../AuthForm";
import { googleAction, signupAction } from "../actions";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return <AuthForm mode="signup" action={signupAction} googleAction={isGoogleEnabled ? googleAction : undefined} />;
}
