# FANTIONFY — E-Commerce Ecosystem

**FANTIONFY** is an e-commerce ecosystem consisting of a customer-facing mobile application and a dedicated administration dashboard.

The platform is designed to provide a seamless shopping experience for customers while giving administrators complete control over store operations.

## Project Overview

FANTIONFY consists of two interconnected applications:

| Application | Description | Technology |
|---|---|---|
| FANTIONFY Admin Panel | E-commerce management dashboard | Next.js |
| FANTIONFY Mobile App | Customer-facing shopping application | React Native Expo |

## Admin Dashboard Preview

![FANTIONFY Admin Dashboard](public/admin_ui.png)

## Applications

### 1. FANTIONFY Admin Panel

A modern, responsive administration dashboard for managing the e-commerce platform.

**Features:**

- **Dashboard** — Overview of store activity and key business statistics.
- **Product Management** — Create, view, update, and manage products.
- **Order Management** — View orders, monitor order statuses, and manage order details.
- **Customer Management** — View customer information and manage customer accounts.
- **Customer Blocking** — Block and unblock customer accounts.
- **Banner Management** — Create, edit, and manage promotional banners.
- **Authentication & Authorization** — Admin access management using Supabase.
- **Responsive Interface** — Clean dashboard experience across different screen sizes.

**Tech Stack:**

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- PostgreSQL
- Lucide React

### 2. FANTIONFY Mobile App

The customer-facing mobile application built with React Native and Expo.

The mobile application serves as the shopping interface of the FANTIONFY ecosystem.

**Repository:**

[View FANTIONFY Mobile App on GitHub](https://github.com/Yudhishthirr/fationfy)

**Technology:** React Native, Expo, TypeScript, NativeWind and Supabase.

## Tech Stack — Admin Panel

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
│   ├── hooks/
│   ├── lib/
│   └── services/
│
├── .env.local
├── package.json
└── README.md
```

*Note: Simplified project structure. Some directories may contain additional files and nested folders.*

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

## Backend Infrastructure

FANTIONFY uses **Supabase** as its backend infrastructure.

Supabase provides:

- PostgreSQL database for storing application data.
- Authentication for managing user and admin access.
- Row Level Security (RLS) for database access control.
- Database policies for managing permissions.
- Shared backend infrastructure for the mobile and admin applications.

## Deployment

The admin dashboard can be deployed using [Vercel](https://vercel.com/).

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

For more information, refer to the [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Related Repository

**FANTIONFY Mobile Application**

[GitHub — Yudhishthirr/fationfy](https://github.com/Yudhishthirr/fationfy)

## License

This project is currently maintained as a private project.

---

**FANTIONFY**

*One ecosystem. Two applications. Complete e-commerce management.*

### Developed By

**[Yudhishthir](https://github.com/Yudhishthirr)**

*Full-Stack Developer*

