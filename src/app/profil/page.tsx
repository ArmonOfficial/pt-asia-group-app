"use client";
import Navbar from "@/components/Navbar";
import AuthGate from "@/components/AuthGate";
import { auth, db } from "@/firebase/client";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

export default function ProfilPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dept, setDept] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!auth.currentUser) return;
      const ref = doc(db, "users", auth.currentUser.uid);
      const snap = await getDoc(ref);
      const data = snap.data() || {};
      setName((data as any).name || "");
      setPhone((data as any).phone || "");
      setDept((data as any).dept || "");
      setLoading(false);
    }
    load();
  }, []);

  async function save() {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      await setDoc(doc(db, "users", auth.currentUser.uid), {
        email: auth.currentUser.email,
        name, phone, dept
      }, { merge: True as any });
      alert("Tersimpan");
    } catch (e:any) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthGate>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">
        <h1 className="text-2xl font-semibold">Profil</h1>
        <div className="card space-y-3">
          {loading ? <div>Memuat...</div> : (
            <>
              <input className="input" placeholder="Nama lengkap" value={name} onChange={e=>setName(e.target.value)} />
              <input className="input" placeholder="Nomor HP" value={phone} onChange={e=>setPhone(e.target.value)} />
              <input className="input" placeholder="Departemen" value={dept} onChange={e=>setDept(e.target.value)} />
              <button className="btn btn-primary w-full" onClick={save}>Simpan</button>
            </>
          )}
        </div>
      </main>
    </AuthGate>
  );
}
