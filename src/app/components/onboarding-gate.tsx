import { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, Recycle, ArrowLeft } from "lucide-react";
import { useStore } from "../store";

const KELAS_OPTIONS = ["3 SD", "4 SD", "5 SD", "6 SD"];

const NICK_PRESETS = [
  "Pila Manager Piket",
  "Piko Ahli Kebersihan",
  "Sowie Sobat Lingkungan",
  "Kapten Hijau",
  "Putri Daur Ulang",
  "Pangeran Kompos",
  "Si Pemilah Sampah",
];

export function OnboardingGate({ children }: { children: ReactNode }) {
  const { student, registerStudent } = useStore();
  const [step, setStep] = useState(0);
  const [fullName, setFullName] = useState("");
  const [kelas, setKelas] = useState("");
  const [nickname, setNickname] = useState("");

  if (student) return <>{children}</>;

  function next() {
    if (step === 0 && !fullName.trim()) return;
    if (step === 1 && !kelas.trim()) return;
    if (step === 2 && !nickname.trim()) return;
    if (step === 2) {
      registerStudent({ fullName, kelas, nickname });
      return;
    }
    setStep((s) => s + 1);
  }

  const questions = [
    {
      q: "Siapa nama lengkapmu, sobat lingkungan?",
      hint: "Tulis nama lengkap seperti yang ada di buku rapor ya 📖",
      input: (
        <input
          autoFocus
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && next()}
          placeholder="contoh: Aira Putri Maharani"
          className="w-full rounded-2xl border-2 border-emerald-200 bg-white px-5 py-4 outline-none focus:border-emerald-400"
          style={{ fontSize: 16, fontWeight: 600 }}
          maxLength={50}
        />
      ),
      ready: !!fullName.trim(),
    },
    {
      q: "Kamu sekarang kelas berapa?",
      hint: "Pilih kelasmu biar Pak/Bu Guru tahu kamu siswa siapa 🏫",
      input: (
        <div className="grid grid-cols-2 gap-3">
          {KELAS_OPTIONS.map((k) => (
            <button
              key={k}
              onClick={() => setKelas(k)}
              className={`rounded-2xl border-2 py-4 transition-all ${
                kelas === k
                  ? "bg-emerald-500 text-white border-emerald-600 shadow-[0_4px_0_rgba(0,0,0,0.15)]"
                  : "bg-white text-emerald-700 border-emerald-200"
              }`}
              style={{ fontSize: 15, fontWeight: 700 }}
            >
              Kelas {k}
            </button>
          ))}
        </div>
      ),
      ready: !!kelas.trim(),
    },
    {
      q: "Di sini, kamu ingin dipanggil apa?",
      hint: "Pilih gelar keren atau buat nama panggilanmu sendiri ✨",
      input: (
        <div className="space-y-3">
          <input
            autoFocus
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && next()}
            placeholder="contoh: Aira Sang Penyelamat Bumi"
            className="w-full rounded-2xl border-2 border-emerald-200 bg-white px-5 py-4 outline-none focus:border-emerald-400"
            style={{ fontSize: 16, fontWeight: 600 }}
            maxLength={40}
          />
          <div>
            <div className="text-emerald-700/80 mb-2" style={{ fontSize: 12, fontWeight: 600 }}>
              💡 Atau pilih gelar siap pakai:
            </div>
            <div className="flex flex-wrap gap-2">
              {NICK_PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => setNickname(p)}
                  className={`rounded-full px-3 py-1.5 border ${
                    nickname === p
                      ? "bg-emerald-500 text-white border-emerald-600"
                      : "bg-white text-emerald-700 border-emerald-200"
                  }`}
                  style={{ fontSize: 11, fontWeight: 600 }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
      ready: !!nickname.trim(),
    },
  ];

  const cur = questions[step];

  return (
    <div className="fixed inset-0 z-[200] bg-gradient-to-b from-[#eaf6e6] via-[#f3faf0] to-white overflow-y-auto">
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-[520px]">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 grid place-items-center shadow-lg shadow-emerald-300/50">
              <Recycle className="text-white" size={24} />
            </div>
            <div style={{ fontWeight: 800, fontSize: 26, color: "#1f5132" }}>
              WEB<span className="text-emerald-500">SWAP</span>
            </div>
          </div>

          {/* Welcome card */}
          <div className="rounded-3xl bg-white border border-emerald-100 shadow-xl shadow-emerald-200/40 p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-emerald-100/50" />
            <div className="absolute bottom-0 right-4 text-7xl opacity-15">🌱</div>

            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-full px-3 py-1 border border-emerald-200" style={{ fontSize: 11, fontWeight: 600 }}>
                  <Sparkles size={12} /> Sambutan Hangat · {step + 1}/3
                </div>
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className={`h-1.5 w-6 rounded-full transition-all ${i <= step ? "bg-emerald-500" : "bg-emerald-100"}`} />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-emerald-900 mb-1" style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.25 }}>
                    {cur.q}
                  </div>
                  <div className="text-emerald-700/80 mb-5" style={{ fontSize: 13 }}>
                    {cur.hint}
                  </div>

                  {cur.input}

                  {/* Live preview saat di langkah 3 */}
                  {step === 2 && nickname.trim() && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-lime-500 text-white p-4 flex items-center gap-3 shadow-md"
                    >
                      <span className="text-3xl">🥦</span>
                      <div>
                        <div style={{ fontSize: 11 }}>Sapaan kamu nanti:</div>
                        <div style={{ fontSize: 15, fontWeight: 800 }}>
                          “Halo, {nickname}! Yuk mulai petualangan memilah sampahnya hari ini!”
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-center gap-3">
                {step > 0 && (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    className="rounded-2xl border-2 border-emerald-200 text-emerald-700 px-4 py-3 flex items-center gap-1"
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    <ArrowLeft size={14} /> Kembali
                  </button>
                )}
                <button
                  onClick={next}
                  disabled={!cur.ready}
                  className="flex-1 bg-emerald-500 disabled:bg-slate-300 text-white rounded-2xl py-3 flex items-center justify-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.18)]"
                  style={{ fontSize: 15, fontWeight: 700 }}
                >
                  {step < 2 ? "Lanjut" : "🎉 Mulai Petualangan"} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="text-center text-emerald-700/70 mt-4" style={{ fontSize: 11 }}>
            🔒 Datamu tersimpan aman di perangkat ini sebagai profil permanen WEBSWAP.
          </div>
        </div>
      </div>
    </div>
  );
}
