"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/client";

export default function Navbar({ company = "PT Asia Group" }: { company?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  async function handleLogout() {
    await signOut(auth);
    router.push("/login");
  }
  const tabs = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/absensi", label: "Absensi" },
    { href: "/profil", label: "Profil" },
  ];
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-3">
        <Image src="/images/logo.png" alt="Logo" width={36} height={36} />
        <div className="font-semibold"> {company} </div>
        <nav className="ml-auto flex items-center gap-2 text-sm">
          {tabs.map(t => (
            <Link key={t.href} href={t.href} className={`px-3 py-1.5 rounded-lg hover:bg-gray-100 ${pathname===t.href?'bg-gray-100 font-medium':''}`}>
              {t.label}
            </Link>
          ))}
          {pathname !== "/login" && (
            <button className="btn btn-danger ml-2" onClick={handleLogout}>Logout</button>
          )}
        </nav>
      </div>
    </header>
  );
}
