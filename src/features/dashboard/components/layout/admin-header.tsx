"use client";

import { Search, Bell } from "lucide-react";

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E5E7E0] bg-white/95 px-5 backdrop-blur md:px-8">
      <div className="hidden text-xs text-neutral-400 sm:block">
        Store <span className="mx-2">/</span>
        <span className="font-medium text-neutral-800">Overview</span>
      </div>

      <div className="flex flex-1 items-center sm:max-w-[280px]">
        <div className="flex h-10 w-full items-center gap-2 rounded-lg bg-[#F4F5F0] px-3">
          <Search size={15} className="text-neutral-400" />
          <input
            placeholder="Search anything..."
            className="w-full bg-transparent text-xs outline-none placeholder:text-neutral-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 hover:bg-neutral-100">
          <Bell size={18} strokeWidth={1.7} />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full border border-white bg-[#A3FF12]" />
        </button>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A3FF12] text-xs font-bold">
            AM
          </div>
          <div>
            <p className="text-xs font-semibold">Alex Morgan</p>
            <p className="text-[10px] text-neutral-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}