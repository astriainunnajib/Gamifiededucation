import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore, QuizType, MOODS, Mood } from "../../store";
import { Check, X, RotateCcw, Star, User, Trophy, GraduationCap, ClipboardCheck } from "lucide-react";
import { QUIZ_QUESTIONS } from "../../data/quiz-questions";

const TOTAL = QUIZ_QUESTIONS.length;

const META: Record<QuizType, { title: string; subtitle: string; emoji: string; gradient: string; icon: any; saveLabel: string }> = {
  pretest: {
    title: "Pretest · 20 Soal",
    subtitle: "Cek pengetahuan awalmu sebelum belajar. Jawab sebisamu, ya!",
    emoji: "📝",
    gradient: "from-sky-100 via-emerald-50 to-white",
    icon: GraduationCap,
    saveLabel: "Pretest",
  },
  kuis: {
    title: "Misi Kuis · 20 Soal",
    subtitle: "1 jawaban benar = ⭐ 1 bintang. Tidak bisa diperbaiki — hati-hati!",
    emoji: "❓",
    gradient: "from-amber-50 via-emerald-50 to-white",
    icon: Trophy,
    saveLabel: "Misi Kuis",
  },
  posttest: {
    title: "Posttest · 20 Soal",
    subtitle: "Uji kembali pemahamanmu setelah belajar & main game!",
    emoji: "🎓",
    gradient: "from-fuchsia-50 via-emerald-50 to-white",
    icon: ClipboardCheck,
    saveLabel: "Posttest",
  },
};

export function QuizRunner({ quizType }: { quizType: QuizType }) {
  const meta = META[quizType];
  const Icon = meta.icon;
  const { submitQuizScore, setEntryMood, addXP, addBadge, classLeaderboard, clearClassLeaderboard, student } = useStore();
  const [stage, setStage] = useState<"name" | "playing" | "mood" | "done">("name");
  const [name, setName] = useState(student?.fullName ?? "");
  const [idx, setIdx] = useState(0);
  const [stars, setStars] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [entryId, setEntryId] = useState<string | null>(null);
  const [chosenMood, setChosenMood] = useState<Mood | null>(null);

  const q = QUIZ_QUESTIONS[idx];
  const progress = useMemo(() => ((idx + (picked !== null ? 1 : 0)) / TOTAL) * 100, [idx, picked]);

  useEffect(() => {
    if (picked === null) return;
    const t = setTimeout(() => {
      if (idx < TOTAL - 1) {
        setIdx((i) => i + 1);
        setPicked(null);
      } else {
        finish();
      }
    }, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked]);

  function start() {
    if (!name.trim()) return;
    setIdx(0);
    setStars(0);
    setPicked(null);
    setEntryId(null);
    setChosenMood(null);
    setStage("playing");
  }

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setStars((s) => s + 1);
  }

  function finish() {
    const id = submitQuizScore({ name, quizType, stars, total: TOTAL });
    setEntryId(id);
    addXP(stars * 15, meta.saveLabel);
    if (stars === TOTAL) addBadge("🏆");
    else if (stars >= 15) addBadge("⭐");
    setStage("mood");
  }

  function chooseMood(m: Mood) {
    setChosenMood(m);
    if (entryId) setEntryMood(entryId, m);
    setStage("done");
  }

  function backToNameGate() {
    setName("");
    setStage("name");
  }

  // ——— NAME GATE
  if (stage === "name") {
    const sorted = [...classLeaderboard]
      .filter((e) => e.quizType === quizType)
      .sort((a, b) => b.stars - a.stars)
      .slice(0, 5);
    const totalAttempts = classLeaderboard.filter((e) => e.quizType === quizType).length;
    return (
      <div className={`rounded-3xl bg-gradient-to-br ${meta.gradient} p-6 border border-emerald-100 shadow-sm`}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 grid place-items-center text-white shadow">
            <Icon size={22} />
          </div>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 20, fontWeight: 700 }}>{meta.emoji} {meta.title}</div>
            <div className="text-emerald-700/80" style={{ fontSize: 13 }}>{meta.subtitle}</div>
            {student && (
              <div className="text-emerald-700 mt-1" style={{ fontSize: 12, fontWeight: 600 }}>
                Halo, <b>{student.nickname}</b> dari Kelas {student.kelas}! 🌱
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-emerald-100 p-4 mt-4">
          <label className="text-emerald-900 flex items-center gap-2" style={{ fontSize: 13, fontWeight: 600 }}>
            <User size={14} /> Tulis nama lengkapmu
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && start()}
            placeholder="contoh: Aira Putri"
            className="mt-2 w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-4 py-3 outline-none focus:border-emerald-400"
            style={{ fontSize: 14 }}
            maxLength={30}
          />
          <div className="text-emerald-700/70 mt-2" style={{ fontSize: 11 }}>
            Skormu otomatis tersimpan ke <b>Leaderboard Kelas V SDN MEKARBIRU</b>. Tidak bisa memperbaiki jawaban — pilih dengan teliti!
          </div>
          <button
            onClick={start}
            disabled={!name.trim()}
            className="mt-3 w-full bg-emerald-500 disabled:bg-slate-300 text-white rounded-2xl py-3 shadow-[0_4px_0_rgba(0,0,0,0.15)]"
            style={{ fontSize: 14, fontWeight: 700 }}
          >
            Mulai {meta.saveLabel} →
          </button>
        </div>

        <div className="mt-5 bg-white rounded-2xl border border-emerald-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-emerald-900 flex items-center gap-2" style={{ fontSize: 13, fontWeight: 700 }}>
              <Trophy size={14} className="text-amber-500" /> Top 5 {meta.saveLabel} (lifetime)
            </div>
            <span className="text-emerald-700/60" style={{ fontSize: 11 }}>{totalAttempts} pengerjaan</span>
          </div>
          {sorted.length === 0 ? (
            <div className="text-center py-4 text-emerald-700/60" style={{ fontSize: 12 }}>Belum ada skor untuk {meta.saveLabel}.</div>
          ) : (
            <div className="space-y-1.5">
              {sorted.map((e, i) => {
                const moodObj = MOODS.find((m) => m.id === e.mood);
                return (
                  <div key={e.id} className="flex items-center gap-2 bg-emerald-50/60 rounded-xl px-3 py-2">
                    <span className="text-amber-500" style={{ fontSize: 14, fontWeight: 700 }}>#{i + 1}</span>
                    <span className="flex-1 text-emerald-900" style={{ fontSize: 12 }}>{e.name}</span>
                    {moodObj && <span title={moodObj.label} className="text-lg">{moodObj.emoji}</span>}
                    <span className="flex items-center gap-1 text-amber-500" style={{ fontSize: 12, fontWeight: 700 }}>
                      <Star size={12} className="fill-amber-400 text-amber-400" /> {e.stars}/{e.total}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          <button onClick={clearClassLeaderboard} className="text-rose-500 mt-3" style={{ fontSize: 11 }}>Reset semua leaderboard</button>
        </div>
      </div>
    );
  }

  // ——— MOOD PICKER
  if (stage === "mood") {
    return (
      <div className="rounded-3xl bg-white p-6 border border-emerald-100 shadow-sm text-center">
        <div className="text-5xl mb-2">💭</div>
        <div className="text-emerald-900" style={{ fontSize: 20, fontWeight: 700 }}>Bagaimana perasaanmu, {name}?</div>
        <div className="text-emerald-700/70 mt-1" style={{ fontSize: 13 }}>
          Pilih ekspresi yang paling pas setelah mengerjakan {meta.saveLabel}. Pak/Bu Guru bisa lihat ini di Papan Skor.
        </div>

        <div className="grid grid-cols-5 gap-3 mt-5">
          {MOODS.map((m) => (
            <motion.button
              key={m.id}
              whileHover={{ y: -4, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => chooseMood(m.id)}
              className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-1 ${m.color}`}
            >
              <span className="text-4xl">{m.emoji}</span>
              <span style={{ fontSize: 11, fontWeight: 700 }}>{m.label}</span>
            </motion.button>
          ))}
        </div>

        <button onClick={() => chooseMood("clueless")} className="mt-5 text-emerald-700/60" style={{ fontSize: 11 }}>
          Lewati →
        </button>
      </div>
    );
  }

  // ——— DONE
  if (stage === "done") {
    const moodObj = chosenMood ? MOODS.find((m) => m.id === chosenMood) : null;
    return (
      <div className="rounded-3xl bg-gradient-to-b from-amber-50 to-white p-8 border border-amber-100 text-center">
        <div className="text-6xl mb-2">🏆</div>
        <div className="text-emerald-900" style={{ fontSize: 22, fontWeight: 700 }}>{meta.saveLabel} Selesai!</div>
        <div className="text-emerald-800 mt-1" style={{ fontSize: 14 }}>Hebat, <b>{name}</b>!</div>

        <div className="mt-4 inline-flex items-center gap-1 bg-white rounded-2xl px-5 py-3 border border-amber-200 shadow-sm">
          <Star size={22} className="fill-amber-400 text-amber-400" />
          <span className="text-amber-600" style={{ fontSize: 28, fontWeight: 800 }}>{stars}</span>
          <span className="text-emerald-700/70" style={{ fontSize: 14 }}>/ {TOTAL} bintang</span>
        </div>

        {moodObj && (
          <div className={`mt-3 inline-flex items-center gap-2 rounded-full px-4 py-2 border ${moodObj.color}`} style={{ fontSize: 13, fontWeight: 600 }}>
            <span className="text-xl">{moodObj.emoji}</span> Perasaan: {moodObj.label}
          </div>
        )}

        <div className="text-emerald-700 mt-3" style={{ fontSize: 13 }}>
          Skor & ekspresi tersimpan di <b>Leaderboard Kelas V SDN MEKARBIRU</b>.
        </div>

        <button onClick={backToNameGate} className="mt-5 bg-emerald-500 text-white rounded-2xl px-5 py-2.5 inline-flex items-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.15)]" style={{ fontSize: 13 }}>
          <RotateCcw size={14} /> Tulis nama & ulangi
        </button>

        <div className="text-emerald-700/60 mt-4" style={{ fontSize: 11 }}>
          Catatan: data sebelumnya tetap tersimpan. Setiap percobaan menjadi entri baru.
        </div>
      </div>
    );
  }

  // ——— PLAYING
  return (
    <div className="rounded-3xl bg-white p-6 border border-emerald-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="text-emerald-900 flex items-center gap-2" style={{ fontSize: 18, fontWeight: 700 }}>
          <Icon size={18} /> {meta.emoji} {meta.saveLabel}
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 bg-amber-50 text-amber-700 rounded-full px-2.5 py-1 border border-amber-200" style={{ fontSize: 12, fontWeight: 700 }}>
            <Star size={12} className="fill-amber-400 text-amber-400" /> {stars}
          </span>
          <span className="text-emerald-700/70" style={{ fontSize: 12 }}>Soal {idx + 1} / {TOTAL}</span>
        </div>
      </div>
      <div className="text-emerald-700/70 mb-2" style={{ fontSize: 11 }}>👤 {name}</div>

      <div className="h-2 bg-emerald-100 rounded-full overflow-hidden mb-5">
        <div className="h-full bg-gradient-to-r from-emerald-400 to-lime-500 transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div className="rounded-2xl bg-emerald-50 p-5 border border-emerald-100 mb-4">
        <div className="text-emerald-900" style={{ fontSize: 16, fontWeight: 600 }}>{q.q}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, i) => {
          const isPicked = picked === i;
          const isCorrect = picked !== null && i === q.answer;
          const isWrong = isPicked && i !== q.answer;
          return (
            <motion.button
              key={i}
              whileTap={{ scale: 0.97 }}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={`text-left rounded-2xl p-4 border transition-all flex items-center gap-3 ${
                isCorrect
                  ? "bg-emerald-100 border-emerald-400 text-emerald-800"
                  : isWrong
                  ? "bg-rose-100 border-rose-400 text-rose-800"
                  : picked !== null
                  ? "bg-white border-slate-200 text-slate-500"
                  : "bg-white border-emerald-100 hover:border-emerald-300 text-emerald-900"
              }`}
              style={{ fontSize: 14 }}
            >
              <span className="w-7 h-7 rounded-lg bg-emerald-50 grid place-items-center" style={{ fontSize: 12, fontWeight: 700 }}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{opt}</span>
              {isCorrect && <Check size={18} />}
              {isWrong && <X size={18} />}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {picked !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 rounded-2xl p-3 text-center ${picked === q.answer ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-rose-50 text-rose-700 border border-rose-200"}`}
            style={{ fontSize: 13, fontWeight: 600 }}
          >
            {picked === q.answer ? "Benar! ⭐ Lanjut soal berikutnya..." : "Belum tepat. Tetap semangat, lanjut soal berikutnya!"}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 text-emerald-700/60 text-center" style={{ fontSize: 11 }}>
        ⚠️ Setiap soal hanya bisa dijawab sekali.
      </div>
    </div>
  );
}
