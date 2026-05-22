import Link from "next/link";
import { BookOpen, BarChart3, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-3xl border bg-white p-10 shadow-sm">
          <p className="text-sm font-semibold text-blue-600">Bookshelf App</p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
            Kelola koleksi buku dan progres bacaanmu.
          </h1>

          <p className="mt-5 max-w-2xl text-slate-600">
            Simpan buku, pantau status membaca, lihat statistik, dan bangun
            kebiasaan membaca yang lebih konsisten.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/books"
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Mulai Kelola Buku
            </Link>

            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Lihat Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <FeatureCard
            title="CRUD Buku"
            description="Tambah, lihat, filter, ubah status, dan hapus buku."
            icon={<BookOpen className="h-6 w-6" />}
          />
          <FeatureCard
            title="Progress Membaca"
            description="Pantau halaman saat ini dan persentase progres baca."
            icon={<CheckCircle2 className="h-6 w-6" />}
          />
          <FeatureCard
            title="Statistik"
            description="Lihat total buku berdasarkan status membaca."
            icon={<BarChart3 className="h-6 w-6" />}
          />
        </div>
      </section>
    </main>
  );
}

function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        {icon}
      </div>
      <h2 className="font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}