
"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  Ban,
  CheckCircle2,
  Eye,
} from "lucide-react";
import Link from "next/link";

import type { Customer } from "../types/customer.types";
import { useUpdateCustomerBlockStatus } from "../hooks/use-customers";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

interface Props {
  customers: Customer[];
}

export function CustomersTable({ customers }: Props) {
  const updateBlockStatus = useUpdateCustomerBlockStatus();

  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);

  const isBlocking = selectedCustomer
    ? !selectedCustomer.is_blocked
    : false;

  const handleBlockToggle = () => {
    if (!selectedCustomer) return;

    updateBlockStatus.mutate(
      {
        customerId: selectedCustomer.id,
        isBlocked: !selectedCustomer.is_blocked,
      },
      {
        onSuccess: () => {
          setDialogOpen(false);
          setSelectedCustomer(null);
        },
      }
    );
  };

  return (
    <>
      <div className="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Joined Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {customers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-32 text-center text-muted-foreground"
                >
                  No customers found.
                </TableCell>
              </TableRow>
            ) : (
              customers.map((customer) => {
                const name =
                  customer.full_name?.trim() ||
                  customer.username ||
                  "Unnamed Customer";

                const initials = name
                  .split(/\s+/)
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase();

                const location = [
                  customer.city,
                  customer.state,
                  customer.pincode,
                ]
                  .filter(Boolean)
                  .join(", ");

                const isUpdating =
                  updateBlockStatus.isPending &&
                  updateBlockStatus.variables?.customerId === customer.id;

                return (
                  <TableRow key={customer.id}>
                    {/* Customer */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#A3FF12]/15 text-sm font-semibold">
                          {customer.avatar_url ? (
                            <img
                              src={customer.avatar_url}
                              alt={name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            initials
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="font-medium">{name}</p>

                          <p className="text-xs text-muted-foreground">
                            @{customer.username || "no-username"}
                          </p>

                          <p className="max-w-[180px] truncate text-xs text-muted-foreground">
                            {customer.id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Phone */}
                    <TableCell className="whitespace-nowrap">
                      {customer.phone || customer.phonenumber || "—"}
                    </TableCell>

                    {/* Location */}
                    <TableCell>
                      {location || "—"}
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      {customer.is_blocked ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
                          <Ban className="h-3 w-3" />
                          Blocked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Active
                        </span>
                      )}
                    </TableCell>

                    {/* Joined Date */}
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {customer.created_at
                        ? new Date(customer.created_at).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "—"}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Customer actions"
                            />
                          }
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => {
                              window.location.href = `/admin/customers/${customer.id}`;
                            }}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Customer
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            disabled={isUpdating}
                            onClick={() => {
                              setSelectedCustomer(customer);
                              setDialogOpen(true);
                            }}
                            className={
                              customer.is_blocked
                                ? "text-green-600 focus:text-green-600"
                                : "text-red-600 focus:text-red-600"
                            }
                          >
                            {customer.is_blocked ? (
                              <>
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Unblock Customer
                              </>
                            ) : (
                              <>
                                <Ban className="mr-2 h-4 w-4" />
                                Block Customer
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!updateBlockStatus.isPending) {
            setDialogOpen(open);
            if (!open) setSelectedCustomer(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isBlocking ? "Block Customer?" : "Unblock Customer?"}
            </AlertDialogTitle>

            <AlertDialogDescription>
              {isBlocking
                ? `Are you sure you want to block ${
                    selectedCustomer?.full_name ||
                    selectedCustomer?.username ||
                    "this customer"
                  }?`
                : `Are you sure you want to unblock ${
                    selectedCustomer?.full_name ||
                    selectedCustomer?.username ||
                    "this customer"
                  }?`}
              <br />
              {isBlocking
                ? "This customer will be marked as blocked."
                : "This customer will become active again."}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={updateBlockStatus.isPending}>
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={updateBlockStatus.isPending}
              onClick={handleBlockToggle}
              className={
                isBlocking
                  ? "bg-destructive text-white hover:bg-destructive/90"
                  : ""
              }
            >
              {updateBlockStatus.isPending
                ? "Updating..."
                : isBlocking
                  ? "Yes, Block Customer"
                  : "Yes, Unblock Customer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
