
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Box,
  CheckCircle2,
  ChevronRight,
  LayoutDashboard,
  Package,
  ShieldCheck,
  ShoppingBag,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Package,
    title: "Product Management",
    description:
      "Manage your product catalog, pricing, inventory and product information from one place.",
  },
  {
    icon: ShoppingBag,
    title: "Order Management",
    description:
      "Track orders, monitor payment statuses and manage the complete order lifecycle.",
  },
  {
    icon: Users,
    title: "Customer Management",
    description:
      "Access customer information and manage customer accounts with complete control.",
  },
  {
    icon: BarChart3,
    title: "Store Overview",
    description:
      "Get a clear overview of your store operations and important business information.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAFAF8] text-[#171717]">
      {/* Navbar */}
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A3FF12]">
            <Box size={21} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-black tracking-tight">
            FANTIONFY<span className="text-[#86C900]">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium text-neutral-500 md:flex">
          <a href="#features" className="transition hover:text-black">
            Features
          </a>
          <a href="#overview" className="transition hover:text-black">
            Overview
          </a>
          <a href="#about" className="transition hover:text-black">
            About
          </a>
        </div>

        <Link
          href="/login"
          className="group flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333]"
        >
          Open Dashboard
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-20 lg:px-10 lg:pb-28 lg:pt-28">
        <div className="absolute -right-40 -top-20 -z-0 h-[500px] w-[500px] rounded-full bg-[#A3FF12]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#91D900]" />
            YOUR STORE. YOUR CONTROL.
            <ChevronRight size={14} />
          </div>

          <h1 className="text-5xl font-bold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[82px]">
            Everything your
            <br />
            store needs,{" "}
            <span className="relative inline-block">
              <span className="relative z-10">in control.</span>
              <span className="absolute bottom-1 left-0 -z-0 h-3 w-full bg-[#A3FF12] sm:h-5" />
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-500 sm:text-lg">
            Meet your new command center. Manage products, orders, customers
            and store operations with one beautifully designed dashboard.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/login"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#A3FF12] px-8 py-4 text-sm font-bold text-black shadow-lg shadow-[#A3FF12]/20 transition hover:-translate-y-1 hover:bg-[#91E600] sm:w-auto"
            >
              Explore Dashboard
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#overview"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-8 py-4 text-sm font-semibold transition hover:border-neutral-400 sm:w-auto"
            >
              Discover More
              <ChevronRight size={17} />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium text-neutral-400">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#79B900]" />
              Clean Interface
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#79B900]" />
              Easy Management
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#79B900]" />
              Built for Growth
            </span>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section id="overview" className="relative mx-auto max-w-7xl px-5 pb-28 lg:px-10">
        <div className="absolute left-1/2 top-1/2 -z-0 h-[450px] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A3FF12]/10 blur-[100px]" />

        <div className="relative z-10 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_30px_100px_-35px_rgba(0,0,0,0.2)] sm:rounded-3xl sm:p-3">
          <div className="flex h-11 items-center justify-between border-b border-neutral-100 px-3 sm:px-5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>

            <div className="rounded-md bg-neutral-50 px-4 py-1.5 text-[10px] font-medium text-neutral-400 sm:text-xs">
              fantionfy-admin.vercel.app
            </div>

            <div className="w-10" />
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-b-xl bg-neutral-100 sm:rounded-b-2xl">
            <Image
              src="/admin_ui.png"
              alt="FANTIONFY Admin Dashboard Preview"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-contain object-top"
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-neutral-400">
          <LayoutDashboard size={14} />
          A closer look at your store command center
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-neutral-200 bg-white py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#75B900]">
                Everything in one place
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Made to manage.
                <br />
                Built to simplify.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-neutral-500">
              All the essential tools you need to keep your e-commerce
              operations organized, efficient and under control.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A3FF12] hover:bg-white hover:shadow-xl hover:shadow-black/[0.03]"
                >
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#A3FF12]/20 transition group-hover:bg-[#A3FF12]">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-semibold text-neutral-400">
                    0{index + 1}
                  </span>

                  <h3 className="mt-3 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-neutral-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="bg-[#171717] py-24 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 px-6 md:flex-row md:items-center lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A3FF12]">
              <Zap size={15} />
              Take control
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Your business deserves
              <br />
              a better dashboard.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-400">
              Spend less time navigating and more time growing. Everything
              important is just a click away.
            </p>
          </div>

          <Link
            href="/login"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-[#A3FF12] px-8 py-4 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-[#91E600]"
          >
            Go to Admin Panel
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171717]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-white/10 px-6 py-8 sm:flex-row lg:px-10">
          <Link href="/" className="text-lg font-black tracking-tight">
            FANTIONFY<span className="text-[#A3FF12]">.</span>
          </Link>

          <p className="text-center text-xs text-neutral-500">
          © 2027 FANTIONFY. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <ShieldCheck size={15} className="text-[#A3FF12]" />
            Admin Management Platform
          </div>
        </div>
      </footer>
    </main>
  );
}
