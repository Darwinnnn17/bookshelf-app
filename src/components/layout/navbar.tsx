import Link from "next/link";
import { BookOpen } from "lucide-react";
import type { ReactNode } from "react";

import { auth } from "@/lib/auth";
import { LogoutButton } from "./logout-button";

export async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-200">
            <BookOpen className="h-5 w-5" />
          </span>

          <div>
            <span className="block text-base font-bold leading-none text-slate-900">
              Bookshelf App
            </span>
            <span className="mt-1 block text-xs font-medium text-slate-500">
              Reading tracker
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-2xl bg-slate-100 p-1">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/books">Books</NavLink>
            <NavLink href="/dashboard">Dashboard</NavLink>
            {session?.user?.role === "ADMIN" ? (
            <NavLink href="/admin">Admin</NavLink>
          ) : null}
          </div>

          {session?.user ? (
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-900">
                  {session.user.name ?? session.user.email}
                </p>
                <p className="text-xs font-medium text-blue-600">
                  {session.user.role}
                </p>
              </div>

              <LogoutButton />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/auth/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                href="/auth/register"
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-blue-700 hover:shadow-sm"
    >
      {children}
    </Link>
  );
}