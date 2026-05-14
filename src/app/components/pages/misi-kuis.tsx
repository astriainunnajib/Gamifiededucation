import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, ClipboardCheck, ArrowLeft } from "lucide-react";
import { QuizRunner } from "./quiz-runner";

export function MisiKuis() {
  return <QuizRunner quizType="kuis" />;
}

type Mode = "pretest" | "posttest" | null;

export function Asesmen() {
  const [mode, setMode] = useState<Mode>(null);

  if (mode === "pretest") {
    return (
      <div>
        <button onClick={() => setMode(null)} className="flex items-center gap-1 text-emerald-700 mb-3" style={{ fontSize: 13 }}>
          <ArrowLeft size={14} /> Kembali ke pilihan asesmen
        </button>
        <QuizRunner quizType="pretest" />
      </div>
    );
  }
  if (mode === "posttest") {
    return (
      <div>
        <button onClick={() => setMode(null)} className="flex items-center gap-1 text-emerald-700 mb-3" style={{ fontSize: 13 }}>
          <ArrowLeft size={14} /> Kembali ke pilihan asesmen
        </button>
        <QuizRunner quizType="posttest" />
      </div>
    );
  }

  const cards: { id: Exclude<Mode, null>; title: string; desc: string; emoji: string; bg: string; icon: any }[] = [
    {
      id: "pretest",
      title: "Pretest",
      desc: "Kerjakan SEBELUM belajar materi & main game. 20 soal sikap & analisis karakter peduli lingkungan.",
      emoji: "📝",
      bg: "from-sky-200 to-sky-50",
      icon: GraduationCap,
    },
    {
      id: "posttest",
      title: "Posttest",
      desc: "Kerjakan SESUDAH belajar & main. Soalnya SAMA dengan pretest — supaya guru bisa melihat perkembangan karaktermu.",
      emoji: "🎓",
      bg: "from-fuchsia-200 to-fuchsia-50",
      icon: ClipboardCheck,
    },
  ];

  return (
    <div className="rounded-3xl bg-white p-6 border border-emerald-100 shadow-sm">
      <div className="text-emerald-900 flex items-center gap-2" style={{ fontSize: 20, fontWeight: 700 }}>
        🧭 Asesmen Karakter Peduli Lingkungan
      </div>
      <div className="text-emerald-700/80 mt-1" style={{ fontSize: 13 }}>
        Pilih satu: <b>Pretest</b> (sebelum belajar) atau <b>Posttest</b> (setelah belajar). Soalnya identik supaya guru bisa membandingkan perubahan sikap & karaktermu.
      </div>

      <div className="bg-emerald-50 rounded-2xl p-4 mt-4 border border-emerald-100" style={{ fontSize: 12 }}>
        <div className="text-emerald-900" style={{ fontWeight: 700 }}>📌 Tentang asesmen ini</div>
        <ul className="text-emerald-800/90 mt-1.5 space-y-1 list-disc pl-5">
          <li>20 soal: gabungan <b>sikap sehari-hari</b> + <b>HOTS analisis</b> untuk kelas 5 SD.</li>
          <li>Mengukur <b>karakter peduli lingkungan</b> (bukan sekadar pengetahuan).</li>
          <li>1 jawaban tepat = ⭐ 1 bintang. Tidak bisa diperbaiki.</li>
          <li>Skor & ekspresi tersimpan otomatis ke <b>Leaderboard Kelas V SDN MEKARBIRU</b>.</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <motion.button
              key={c.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode(c.id)}
              className={`text-left rounded-2xl bg-gradient-to-br ${c.bg} p-5 border border-white shadow-sm`}
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-white grid place-items-center text-emerald-700 shadow-sm">
                  <Icon size={20} />
                </div>
                <span className="text-3xl">{c.emoji}</span>
              </div>
              <div className="text-emerald-900 mt-3" style={{ fontSize: 16, fontWeight: 700 }}>{c.title}</div>
              <div className="text-emerald-800/80 mt-1" style={{ fontSize: 12 }}>{c.desc}</div>
              <div className="mt-3 inline-block bg-emerald-500 text-white rounded-xl px-4 py-2 shadow-[0_3px_0_rgba(0,0,0,0.15)]" style={{ fontSize: 12, fontWeight: 600 }}>
                Mulai {c.title} →
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
