

"use client";
import { Users, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CustomersHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Customers
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your customers and monitor their activity.
        </p>
      </div>

      <Button className="bg-[#A3FF12] text-black hover:bg-[#91e600]">
        <UserPlus className="mr-2 h-4 w-4" />
        Add Customer
      </Button>
    </div>
  );
}
