"use server";

import { redirect } from "next/navigation";
import { getAuthCallbackUrl, safeNextPath } from "@/lib/site-url";
import { createClient } from "@/lib/supabase/server";
import {
  authCredentialsSchema,
  deletionRequestSchema,
} from "@/lib/validation";

export type AuthFormState = {
  error?: string;
  success?: string;
};

export async function signUpAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = authCredentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid details." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: getAuthCallbackUrl("/account"),
    },
  });

  if (error) {
    const message = error.message.toLowerCase();
    if (
      message.includes("confirmation email") ||
      message.includes("sending email") ||
      message.includes("error sending")
    ) {
      return {
        error:
          "We could not send the confirmation email yet. Please try Google sign-in for now, or try again after ForrHer email is connected.",
      };
    }
    return { error: error.message };
  }

  return {
    success:
      "Account created. Check your email from ForrHer to confirm, then you will return to the site.",
  };
}

export async function signInWithGoogleAction(formData: FormData) {
  const next = safeNextPath(String(formData.get("next") ?? ""), "/account");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: getAuthCallbackUrl(next),
      queryParams: {
        prompt: "select_account",
      },
    },
  });

  if (error || !data.url) {
    const q = new URLSearchParams({ error: "google" });
    if (next !== "/account") q.set("next", next);
    redirect(`/account/login?${q.toString()}`);
  }

  redirect(data.url);
}

export async function signInAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = authCredentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid details." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return { error: error.message };
  }

  redirect(safeNextPath(String(formData.get("next") ?? ""), "/account"));
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/account/login");
}

export async function requestDeletionAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = deletionRequestSchema.safeParse({
    confirm: formData.get("confirm"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Confirmation failed." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Please sign in first." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ deletion_requested_at: new Date().toISOString() })
    .eq("id", user.id);

  if (error) {
    return { error: "Could not record your deletion request." };
  }

  return {
    success:
      "Deletion request recorded. The ForrHer team will process it and confirm by email when accounts email is enabled.",
  };
}
