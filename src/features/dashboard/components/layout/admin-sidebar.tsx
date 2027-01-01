"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  ChartNoAxesCombined,
  Percent,
  PanelsTopLeft,
  Settings,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
      { name: "Orders", href: "/admin/orders", icon: ShoppingBag, count: "24" },
      { name: "Products", href: "/admin/products", icon: Package },
      { name: "Customers", href: "/admin/customers", icon: Users },
      // { name: "Analytics", href: "/admin/analytics", icon: ChartNoAxesCombined },
    ],
  },
  {
    label: "COMMERCE",
    items: [
      { name: "Discounts", href: "/admin/marketing/coupons", icon: Percent },
      // { name: "Content", href: "/admin/marketing/banners", icon: PanelsTopLeft },
      // { name: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[220px] border-r border-[#E5E7E0] bg-white lg:flex lg:flex-col">
      <div className="flex h-[76px] items-center justify-between border-b border-[#E5E7E0] px-6">
        <div>
          <h1 className="text-xl font-black tracking-tight text-[#171717]">
            FANTIONFY
          </h1>
          <p className="mt-0.5 text-[9px] font-semibold tracking-[0.18em] text-neutral-400">
            FASHION COMMERCE
          </p>
        </div>
        <span className="h-2 w-2 rounded-full bg-[#A3FF12]" />
      </div>

      <nav className="flex-1 space-y-8 overflow-y-auto px-3 py-7">
        {navigation.map((section) => (
          <div key={section.label}>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-wider text-neutral-400">
              {section.label}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/admin/dashboard" &&
                    pathname.startsWith(item.href + "/"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-[#A3FF12]/20 text-[#171717]"
                        : "text-neutral-600 hover:bg-neutral-50"
                    }`}
                  >
                    <Icon size={16} strokeWidth={1.8} />
                    <span className="flex-1">{item.name}</span>

                    {item.count && (
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px]">
                        {item.count}
                      </span>
                    )}

                    {active && (
                      <span className="h-4 w-0.5 rounded-full bg-[#A3FF12]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#E5E7E0] p-3">
        <div className="flex items-center gap-3 rounded-lg bg-[#F4F5F0] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A3FF12] text-xs font-bold">
            AM
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold">Alex Morgan</p>
            <p className="text-[10px] text-neutral-500">Store administrator</p>
          </div>
          <ChevronRight size={14} className="text-neutral-400" />
        </div>
      </div>
    </aside>
  );
}