import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export default async function SettingsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/login");
  }

  return (
    <main className="min-h-screen px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-blue-600">Settings</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Pengaturan Akun
          </h1>
          <p className="mt-2 text-slate-600">
            Kelola informasi akun dan preferensi aplikasi kamu.
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Nama</p>
            <p className="mt-1 font-semibold text-slate-900">
              {session.user.name ?? "Belum ada nama"}
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Email</p>
            <p className="mt-1 font-semibold text-slate-900">
              {session.user.email}
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Role</p>
            <p className="mt-1 font-semibold text-blue-600">
              {session.user.role}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}