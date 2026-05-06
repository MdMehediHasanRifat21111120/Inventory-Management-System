import { supabase } from "@/lib/supabaseClient";

export async function signoutAction() {
  const { error } = await supabase.auth.signOut();
  if (error) return { error: error.message };
  return { success: "Signout Successfull." };
}
