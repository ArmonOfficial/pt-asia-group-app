"use client";
import Navbar from "@/components/Navbar";
import AuthGate from "@/components/AuthGate";
import Link from "next/link";

export default function Dashboard() {
  const cards = [
    { title: "Profil", desc: "Lihat & perbarui data diri", href: "/profil" },
    { title: "Absensi", desc: "Catat hadir/pulang & riwayat", href: "/absensi" },
  ];
  return (
    <AuthGate>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h1 className="text-2xl font-semibold mb-4">Halo, selamat datang 👋</h1>
        <div className="grid-cards">
          {cards.map(c => (
            <Link key={c.href} href={c.href} className="card hover:shadow-md transition">
              <h2 className="text-lg font-semibold">{c.title}</h2>
              <p className="text-sm text-gray-600">{c.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </AuthGate>
  );
}
