"use client";
import Navbar from "@/components/Navbar";
import AuthGate from "@/components/AuthGate";
import { auth, db } from "@/firebase/client";
import { addDoc, collection, doc, getDocs, orderBy, query, serverTimestamp, where } from "firebase/firestore";
import { useEffect, useState } from "react";

type Rec = { id: string; type: "in"|"out"; createdAt: any; note?: string };

export default function AbsensiPage() {
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<Rec[]>([]);
  const user = auth.currentUser;

  async function refresh() {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      const q = query(
        collection(db, "absensi"),
        where("uid", "==", auth.currentUser.uid),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      const list: Rec[] = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
      setRows(list);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  async function punch(type: "in"|"out") {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      await addDoc(collection(db, "absensi"), {
        uid: auth.currentUser.uid,
        type,
        createdAt: serverTimestamp(),
      });
      await refresh();
    } catch (e:any) {
      alert(e.message);
    } finally { setLoading(false); }
  }

  return (
    <AuthGate>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">
        <h1 className="text-2xl font-semibold">Absensi</h1>
        <div className="flex gap-2">
          <button className="btn btn-primary" disabled={loading} onClick={()=>punch("in")}>Hadir</button>
          <button className="btn" disabled={loading} onClick={()=>punch("out")}>Pulang</button>
        </div>
        <div className="card">
          <div className="font-medium mb-2">Riwayat</div>
          {loading && <div>Memuat...</div>}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th className="p-2">Waktu</th>
                  <th className="p-2">Tipe</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.id} className="border-t">
                    <td className="p-2">{(r as any).createdAt?.toDate ? (r as any).createdAt.toDate().toLocaleString() : "—"}</td>
                    <td className="p-2 uppercase">{r.type}</td>
                  </tr>
                ))}
                {rows.length===0 && !loading && <tr><td className="p-2" colSpan={2}>Belum ada data.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </AuthGate>
  );
}
