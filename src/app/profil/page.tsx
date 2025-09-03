
"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import Card from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dept, setDept] = useState("");

  async function loadProfile() {
    if (!auth.currentUser) return;
    const ref = doc(db, "users", auth.currentUser.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const d = snap.data();
      setName(d.name || "");
      setPhone(d.phone || "");
      setDept(d.dept || "");
    }
  }

  async function saveProfile(e: any) {
    e.preventDefault();
    if (!auth.currentUser) return alert("Harus login");
    try {
      const ref = doc(db, "users", auth.currentUser.uid);
      await setDoc(ref, {
        email: auth.currentUser.email,
        name,
        phone,
        dept,
      }, { merge: true }); // ✅ sudah dibetulkan
      alert("Tersimpan");
    } catch (e: any) {
      alert(e.message);
    }
  }

  return (
    <Card>
      <h1 className="text-xl font-bold">Profil Karyawan</h1>
      <form onSubmit={saveProfile} className="space-y-3 mt-3">
        <Field label="Nama">
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field label="Telepon">
          <input
            className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </Field>
        <Field label="Departemen">
          <input
            className="input"
            value={dept}
            onChange={(e) => setDept(e.target.value)}
          />
        </Field>
        <button className="btn btn-primary w-full">Simpan</button>
      </form>

      <button
        className="btn btn-secondary mt-4"
        onClick={loadProfile}
        type="button"
      >
        Muat Data Profil
      </button>
    </Card>
  );
}
