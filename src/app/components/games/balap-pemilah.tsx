import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { RotateCcw, Trophy } from "lucide-react";

type Item = { id: number; emoji: string; type: "organik" | "anorganik" };

const POOL: Item[] = [
  { id: 0, emoji: "🍎", type: "organik" },
  { id: 0, emoji: "🍌", type: "organik" },
  { id: 0, emoji: "🍂", type: "organik" },
  { id: 0, emoji: "🥬", type: "organik" },
  { id: 0, emoji: "🥖", type: "organik" },
  { id: 0, emoji: "🥚", type: "organik" },
  { id: 0, emoji: "🍶", type: "anorganik" },
  { id: 0, emoji: "🥤", type: "anorganik" },
  { id: 0, emoji: "📦", type: "anorganik" },
  { id: 0, emoji: "🛍️", type: "anorganik" },
  { id: 0, emoji: "🔋", type: "anorganik" },
  { id: 0, emoji: "📰", type: "anorganik" },
];

function rand() {
  const it = POOL[Math.floor(Math.random() * POOL.length)];
  return { ...it, id: Math.random() };
}

export function BalapPemilah({ onClose }: { onClose: () => void }) {
  const { addXP, addBadge } = useStore();
  const [time, setTime] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [item, setItem] = useState<Item>(() => rand());
  const [feedback, setFeedback] = useState<{ ok: boolean; key: number } | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (time <= 0) {
      setDone(true);
      const reward = score * 5;
      addXP(reward, "Balap Pemilah");
      if (score >= 15) addBadge("🏁");
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, done, score, addXP, addBadge]);

  function answer(type: "organik" | "anorganik") {
    if (done) return;
    const ok = item.type === type;
    setFeedback({ ok, key: Date.now() });
    if (ok) {
      setScore((s) => s + 1 + Math.floor(combo / 3));
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
      setTime((t) => Math.max(0, t - 2));
    }
    setItem(rand());
  }

  function reset() {
    setTime(30);
    setScore(0);
    setCombo(0);
    setDone(false);
    setItem(rand());
  }

  const progress = useMemo(() => (time / 30) * 100, [time]);

  return (
    <div className="rounded-3xl bg-gradient-to-b from-emerald-50 to-white p-6 border border-emerald-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🏁</span>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 18, fontWeight: 700 }}>Balap Pemilah</div>
            <div className="text-emerald-700/70" style={{ fontSize: 12 }}>Pilih kategori sampah secepat mungkin!</div>
          </div>
        </div>
        <button onClick={onClose} className="text-emerald-700 bg-emerald-100 rounded-full px-3 py-1.5" style={{ fontSize: 12 }}>Tutup</button>
      </div>

      {/* HUD */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-2xl p-3 border border-emerald-100">
          <div className="text-emerald-700/70" style={{ fontSize: 11 }}>Waktu</div>
          <div className="text-emerald-900" style={{ fontSize: 22, fontWeight: 700 }}>{time}s</div>
          <div className="h-1.5 bg-emerald-100 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-emerald-100">
          <div className="text-emerald-700/70" style={{ fontSize: 11 }}>Skor</div>
          <div className="text-emerald-900" style={{ fontSize: 22, fontWeight: 700 }}>{score}</div>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-emerald-100">
          <div className="text-emerald-700/70" style={{ fontSize: 11 }}>Combo</div>
          <div className="text-amber-600" style={{ fontSize: 22, fontWeight: 700 }}>x{combo}</div>
        </div>
      </div>

      {!done ? (
        <>
          <div className="relative h-44 bg-gradient-to-b from-sky-100 to-white rounded-2xl grid place-items-center border border-sky-100 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ y: -40, opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 220 }}
                className="text-7xl"
              >
                {item.emoji}
              </motion.div>
            </AnimatePresence>
            <AnimatePresence>
              {feedback && (
                <motion.div
                  key={feedback.key}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`absolute text-5xl ${feedback.ok ? "text-emerald-500" : "text-rose-500"}`}
                >
                  {feedback.ok ? "✓" : "✗"}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => answer("organik")}
              className="bg-gradient-to-b from-emerald-400 to-emerald-600 text-white rounded-2xl py-5 shadow-[0_5px_0_rgba(0,0,0,0.15)] flex flex-col items-center gap-1"
            >
              <span className="text-3xl">🌿</span>
              <span style={{ fontSize: 14, fontWeight: 700 }}>Organik</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => answer("anorganik")}
              className="bg-gradient-to-b from-sky-400 to-sky-600 text-white rounded-2xl py-5 shadow-[0_5px_0_rgba(0,0,0,0.15)] flex flex-col items-center gap-1"
            >
              <span className="text-3xl">♻️</span>
              <span style={{ fontSize: 14, fontWeight: 700 }}>Anorganik</span>
            </motion.button>
          </div>
        </>
      ) : (
        <div className="text-center py-6">
          <div className="text-6xl mb-2">🎉</div>
          <div className="text-emerald-900" style={{ fontSize: 22, fontWeight: 700 }}>Permainan Selesai!</div>
          <div className="text-emerald-700 mt-1">Skor: <b>{score}</b> · Reward: <b>+{score * 5} XP</b></div>
          <div className="flex justify-center gap-2 mt-4">
            <button onClick={reset} className="bg-emerald-500 text-white rounded-2xl px-5 py-2.5 flex items-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.15)]">
              <RotateCcw size={14} /> Main lagi
            </button>
            <button onClick={onClose} className="bg-amber-500 text-white rounded-2xl px-5 py-2.5 flex items-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.15)]">
              <Trophy size={14} /> Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
