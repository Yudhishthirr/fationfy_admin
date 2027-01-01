
import { Suspense } from "react";

import { AdminSidebar } from "./admin-sidebar";
import { AdminHeader } from "./admin-header";

export function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F4F5F0] text-[#171717]">
      <Suspense
        fallback={
          <aside className="fixed inset-y-0 left-0 hidden w-[220px] border-r border-[#E5E7E0] bg-white lg:flex" />
        }
      >
        <AdminSidebar />
      </Suspense>

      <div className="min-h-screen lg:pl-[220px]">
        <AdminHeader />

        <main className="mx-auto max-w-[1600px] p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
