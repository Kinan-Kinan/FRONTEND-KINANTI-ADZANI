import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ALAMAT_LOGIN } from "../alamat.js";
import { useAuth } from "../AuthContext.jsx";

export default function HalamanMasuk() {
  const [emailInput, setEmailInput] = useState("");
  const [password, setPassword] = useState("");
  const [pesanError, setPesanError] = useState("");
  const [memproses, setMemproses] = useState(false);

  const { masuk } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setPesanError("");
    setMemproses(true);

    try {
      // POST dipakai agar kata sandi terkirim di body permintaan, bukan di URL atau riwayat browser.
      const respon = await fetch(ALAMAT_LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput, password }),
      });

      const data = await respon.json();

      if (!respon.ok) {
        if (respon.status === 400) {
          setPesanError("Email atau kata sandi salah.");
        } else {
          setPesanError(typeof data === "string" ? data : "Gagal masuk.");
        }
        return;
      }

      masuk(data.accessToken, data.user?.email || emailInput);
      navigate("/admin");
    } catch {
      setPesanError("Tidak dapat terhubung ke server.");
    } finally {
      setMemproses(false);
    }
  }

  return (
    <div className="max-w-md mx-auto my-10 p-6 border rounded-lg bg-white">
      <h1 className="text-2xl font-bold mb-4">Masuk</h1>

      {pesanError && (
        <p className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm">
          {pesanError}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            required
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Kata Sandi</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={memproses}
          className="w-full py-2 rounded bg-emerald-700 text-white font-medium disabled:opacity-60"
        >
          {memproses ? "Memproses..." : "Masuk"}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        Belum punya akun?{" "}
        <Link to="/daftar" className="text-emerald-700 underline">
          Daftar di sini
        </Link>
      </p>
    </div>
  );
}