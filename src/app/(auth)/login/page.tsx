
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">
            Nova Admin
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Sign in to access your administration panel.
          </p>
        </div>

        <LoginForm />

        <p className="mt-6 text-center text-xs text-neutral-400">
          Authorized administrators only.
        </p>
      </div>
    </main>
  );
}
