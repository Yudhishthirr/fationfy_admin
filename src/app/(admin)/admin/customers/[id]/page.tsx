
import { Suspense } from "react";
import CustomerDetailsClient from "./customer-details-client";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function CustomerDetailsPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border bg-card p-10 text-center text-sm text-muted-foreground">
          Loading customer details...
        </div>
      }
    >
      <CustomerDetails params={params} />
    </Suspense>
  );
}

// Resolve params INSIDE the Suspense boundary
async function CustomerDetails({
  params,
}: Props) {
  const { id } = await params;

  return <CustomerDetailsClient id={id} />;
}
