"use server";
import { supabase } from "@/lib/supabaseClient";
import { redirect } from "next/navigation";
export async function signupAction(prevState, formData) {
  const email = formData?.get("email");
  const password = formData?.get("password");

  if (!email || !password) {
    return { error: "Email and Password are required" };
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: "http://localhost:3000/signin",
    },
  });

  if (error) {
    return { error: error.message };
  }
  redirect("/signin");
  return { success: "Check your email to confirm signup" };
}
