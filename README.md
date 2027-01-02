# FANTIONFY — Admin Panel

A modern, responsive e-commerce administration dashboard built with **Next.js**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **Supabase**.

FANTIONFY Admin Panel provides a centralized interface for managing an e-commerce platform, including products, orders, customers, and marketing banners.

## Dashboard Preview

![FANTIONFY Admin Dashboard](public/admin_ui.png)

## Overview

FANTIONFY is an e-commerce administration platform designed to simplify store management through a clean, intuitive, and responsive user interface.

The dashboard provides administrators with the tools to manage essential store operations, monitor business activity, and maintain product and customer information.

## Features

- **Dashboard** — Overview of store activity and key business statistics.
- **Product Management** — Create, view, update, and manage products.
- **Order Management** — View orders, monitor order statuses, and manage order details.
- **Customer Management** — View customer information and manage customer accounts.
- **Customer Blocking** — Block and unblock customer accounts.
- **Banner Management** — Create, edit, and manage promotional banners.
- **Responsive Interface** — Clean dashboard experience across different screen sizes.
- **Authentication & Authorization** — Admin access management using Supabase.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Supabase | Backend, database & authentication |
| PostgreSQL | Relational database |
| Lucide React | Icons |

## Project Structure

```text
fantionfy-admin/
│
├── public/
│   └── admin_ui.png
│
├── src/
│   ├── app/
│   │   └── admin/
│   │       ├── products/
│   │       ├── orders/
│   │       ├── customers/
│   │       └── marketing/
│   │           └── banners/
│   │
│   ├── components/
│   │   └── ui/
│   │
│   ├── features/
│   │
│   ├── hooks/
│   │
│   ├── lib/
│   │
│   └── services/
│
├── .env.local
├── package.json
└── README.md
```

*Note: This is a simplified overview of the project structure.*

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (18.18 or later)
- npm, yarn, pnpm, or bun
- A Supabase project

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project

```bash
cd fantionfy-admin
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the placeholder values with your Supabase project credentials.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the production application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Backend

FANTIONFY uses **Supabase** as its backend infrastructure.

Supabase provides:

- PostgreSQL database for storing application data.
- Authentication for managing admin access.
- Row Level Security (RLS) for database access control.
- Database policies for managing permissions.

## Deployment

The application can be deployed using [Vercel](https://vercel.com/).

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

For more information, refer to the [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## License

This project is currently maintained as a private project.

---

**FANTIONFY Admin Panel**

*Built with Next.js, TypeScript, and Supabase.*