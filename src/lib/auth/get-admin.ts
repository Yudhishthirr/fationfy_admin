import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function getAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", user.id)
    .single();

  if (error || profile?.role !== "admin") {
    redirect("/unauthorized");
  }

  return { user, profile };
}