import { getAdmin } from "@/lib/auth/get-admin";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await getAdmin();

  return (
    <>
      {/* Keep your existing sidebar and header here */}
      <div>
        {children}
      </div>
    </>
  );
}