"use client";
import Image from "next/image";
import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/firebase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err:any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister() {
    if (!email || !password) return alert("Isi email & password");
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", cred.user.uid), { email, role: "karyawan", createdAt: Date.now() });
      alert("Registrasi berhasil");
    } catch (err:any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="card w-full max-w-md">
        <div className="flex items-center gap-3 mb-4">
          <Image src="/images/logo.png" alt="Logo" width={40} height={40}/>
          <div className="text-xl font-semibold">PT Asia Group</div>
        </div>
        <h1 className="text-lg font-semibold mb-2">Masuk ke Portal</h1>
        <form onSubmit={handleLogin} className="space-y-3">
          <input className="input" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary w-full" disabled={loading} type="submit">
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>
        <button className="btn w-full mt-3" onClick={handleRegister} disabled={loading}>
          Buat akun baru (sementara)
        </button>
        <p className="text-xs text-gray-500 mt-3">Gunakan Email/Password. Setelah berhasil, atur role di Firestore bila perlu.</p>
      </div>
    </div>
  );
}
