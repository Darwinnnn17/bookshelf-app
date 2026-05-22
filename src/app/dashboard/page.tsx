import { BookOpen, CheckCircle2, Clock, Library, XCircle } from "lucide-react";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { getReadingStats } from "@/services/stats-service";

export default async function DashboardPage() {
  const stats = await getReadingStats();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Statistik Membaca
          </h1>
          <p className="mt-2 text-slate-600">
            Ringkasan koleksi buku dan progres membaca berdasarkan data dari
            database.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          <DashboardCard
            title="Total Buku"
            value={stats.total}
            description="Semua buku tersimpan"
            icon={<Library className="h-6 w-6" />}
          />

          <DashboardCard
            title="Sedang Dibaca"
            value={stats.reading}
            description="Buku aktif dibaca"
            icon={<BookOpen className="h-6 w-6" />}
          />

          <DashboardCard
            title="Selesai"
            value={stats.completed}
            description="Buku selesai dibaca"
            icon={<CheckCircle2 className="h-6 w-6" />}
          />

          <DashboardCard
            title="Ingin Dibaca"
            value={stats.wantToRead}
            description="Wishlist bacaan"
            icon={<Clock className="h-6 w-6" />}
          />

          <DashboardCard
            title="Berhenti"
            value={stats.dropped}
            description="Buku dihentikan"
            icon={<XCircle className="h-6 w-6" />}
          />
        </div>

        <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Insight Awal</h2>
          <p className="mt-2 text-sm text-slate-500">
            Dashboard ini akan kita kembangkan menjadi grafik progres membaca,
            target tahunan, genre paling sering dibaca, dan buku terbaru.
          </p>
        </div>
      </section>
    </main>
  );
}