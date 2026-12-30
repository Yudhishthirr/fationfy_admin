
import { createClient } from "@/lib/supabase/client";

export async function loginAdmin(email: string, password: string) {
  const supabase = createClient();

  // Authenticate user
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  // Verify admin role
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", data.user.id)
    .single();

  if (profileError || profile?.role !== "admin") {
    await supabase.auth.signOut();

    return {
      success: false,
      message: "You are not authorized to access the admin panel.",
    };
  }

  return {
    success: true,
    message: "Login successful",
  };
}

export async function logoutAdmin() {
  const supabase = createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}
