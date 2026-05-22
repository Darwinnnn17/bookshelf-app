import { redirect } from "next/navigation";
import { BookOpen, FileText, ShieldCheck, Users } from "lucide-react";

import { auth } from "@/lib/auth";
import { getAdminOverview } from "@/services/admin-service";
import { formatDate } from "@/lib/utils";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const overview = await getAdminOverview();

  return (
    <main className="min-h-screen px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">Admin Panel</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Kelola Platform
          </h1>
          <p className="mt-2 text-slate-600">
            Halaman khusus admin untuk melihat ringkasan user, buku, dan catatan.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <AdminStatCard
            title="Total User"
            value={overview.totalUsers}
            description="Semua akun terdaftar"
            icon={<Users className="h-6 w-6" />}
          />

          <AdminStatCard
            title="Total Buku"
            value={overview.totalBooks}
            description="Semua buku user"
            icon={<BookOpen className="h-6 w-6" />}
          />

          <AdminStatCard
            title="Total Catatan"
            value={overview.totalNotes}
            description="Semua catatan buku"
            icon={<FileText className="h-6 w-6" />}
          />

          <AdminStatCard
            title="Admin"
            value={overview.totalAdmins}
            description="User dengan role admin"
            icon={<ShieldCheck className="h-6 w-6" />}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">User Terbaru</h2>
            <p className="mt-1 text-sm text-slate-500">
              Lima user terbaru yang terdaftar.
            </p>

            <div className="mt-5 space-y-3">
              {overview.latestUsers.length === 0 ? (
                <EmptyState text="Belum ada user." />
              ) : (
                overview.latestUsers.map((user) => (
                  <div
                    key={user.id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {user.name ?? "Tanpa Nama"}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {user.email}
                        </p>
                      </div>

                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                        {user.role}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                      Bergabung: {formatDate(user.createdAt)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Buku Terbaru</h2>
            <p className="mt-1 text-sm text-slate-500">
              Lima buku terbaru dari semua user.
            </p>

            <div className="mt-5 space-y-3">
              {overview.latestBooks.length === 0 ? (
                <EmptyState text="Belum ada buku." />
              ) : (
                overview.latestBooks.map((book) => (
                  <div
                    key={book.id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {book.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {book.author}
                        </p>
                      </div>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                        {book.status}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                      Owner: {book.user?.name ?? book.user?.email ?? "Tidak ada"}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function AdminStatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        {icon}
      </div>

      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
      {text}
    </div>
  );
}