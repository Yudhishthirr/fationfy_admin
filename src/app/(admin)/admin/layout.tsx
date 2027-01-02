import { Suspense } from "react";
import { connection } from "next/server";

import { AdminShell } from "@/features/dashboard/components/layout/admin-shell";
import { getAdmin } from "@/lib/auth/get-admin";

async function ProtectedAdmin({
    children,
}: {
    children: React.ReactNode;
}) {
    await connection();
    await getAdmin();

    return <AdminShell>{children}</AdminShell>;
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#FAFAF7]" />}>
            <ProtectedAdmin>{children}</ProtectedAdmin>
        </Suspense>
    );
}