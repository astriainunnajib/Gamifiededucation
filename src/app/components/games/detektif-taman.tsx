import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { RotateCcw } from "lucide-react";

const TRASH = ["🥤", "🍌", "🛍️", "🥫", "📦", "🍂"];
const DECOYS = ["🌳", "🌷", "🍀", "🌿", "🐞", "🦋", "🌻", "🍄"];

type Spot = { id: number; x: number; y: number; emoji: string; isTrash: boolean; found: boolean };

function makeRound(round: number): Spot[] {
  const trashCount = 3 + round;
  const decoyCount = 8 + round * 2;
  const spots: Spot[] = [];
  let id = 0;
  const place = (emoji: string, isTrash: boolean) => {
    spots.push({
      id: id++,
      x: 5 + Math.random() * 88,
      y: 5 + Math.random() * 85,
      emoji,
      isTrash,
      found: false,
    });
  };
  for (let i = 0; i < trashCount; i++) place(TRASH[Math.floor(Math.random() * TRASH.length)], true);
  for (let i = 0; i < decoyCount; i++) place(DECOYS[Math.floor(Math.random() * DECOYS.length)], false);
  return spots;
}

export function DetektifTaman({ onClose }: { onClose: () => void }) {
  const { addXP, addBadge } = useStore();
  const [round, setRound] = useState(1);
  const [spots, setSpots] = useState<Spot[]>(() => makeRound(1));
  const [time, setTime] = useState(40);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);

  const remaining = spots.filter((s) => s.isTrash && !s.found).length;

  useEffect(() => {
    if (done) return;
    if (time <= 0) {
      finish();
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, done]);

  useEffect(() => {
    if (remaining === 0 && !done) {
      // next round
      if (round < 3) {
        setScore((s) => s + 5);
        setRound((r) => r + 1);
        setSpots(makeRound(round + 1));
        setTime((t) => t + 15);
      } else {
        finish();
      }
    }
  }, [remaining, done, round]);

  function finish() {
    setDone(true);
    const reward = score * 8;
    addXP(reward, "Detektif Taman");
    if (score >= 10) addBadge("🔎");
  }

  function tap(s: Spot) {
    if (done || s.found) return;
    if (s.isTrash) {
      setSpots((arr) => arr.map((x) => (x.id === s.id ? { ...x, found: true } : x)));
      setScore((sc) => sc + 1);
    } else {
      setWrong(s.id);
      setTime((t) => Math.max(0, t - 3));
      setTimeout(() => setWrong(null), 400);
    }
  }

  function reset() {
    setRound(1);
    setSpots(makeRound(1));
    setTime(40);
    setScore(0);
    setDone(false);
  }

  return (
    <div className="rounded-3xl bg-gradient-to-b from-amber-50 to-white p-6 border border-amber-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🔎</span>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 18, fontWeight: 700 }}>Detektif Taman</div>
            <div className="text-emerald-700/70" style={{ fontSize: 12 }}>Temukan semua sampah tersembunyi di taman!</div>
          </div>
        </div>
        <button onClick={onClose} className="text-emerald-700 bg-emerald-100 rounded-full px-3 py-1.5" style={{ fontSize: 12 }}>Tutup</button>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-3">
        <Stat label="Ronde" value={`${round}/3`} />
        <Stat label="Waktu" value={`${time}s`} />
        <Stat label="Sampah" value={`${remaining}`} />
        <Stat label="Skor" value={`${score}`} />
      </div>

      <div className="relative w-full aspect-[4/3] rounded-2xl bg-gradient-to-b from-emerald-200 via-lime-200 to-emerald-100 border border-emerald-200 overflow-hidden">
        {spots.map((s) =>
          s.found ? null : (
            <motion.button
              key={s.id}
              whileTap={{ scale: 0.7 }}
              onClick={() => tap(s)}
              className={`absolute text-2xl ${wrong === s.id ? "ring-4 ring-rose-400 rounded-full" : ""}`}
              style={{ left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%, -50%)" }}
            >
              {s.emoji}
            </motion.button>
          )
        )}
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-white/90 grid place-items-center"
            >
              <div className="text-center">
                <div className="text-5xl mb-2">🕵️</div>
                <div className="text-emerald-900" style={{ fontSize: 18, fontWeight: 700 }}>Misi Detektif Selesai</div>
                <div className="text-emerald-700">Skor {score} · +{score * 8} XP</div>
                <div className="flex justify-center gap-2 mt-3">
                  <button onClick={reset} className="bg-emerald-500 text-white rounded-xl px-4 py-2 flex items-center gap-1" style={{ fontSize: 12 }}>
                    <RotateCcw size={12} /> Ulangi
                  </button>
                  <button onClick={onClose} className="bg-amber-500 text-white rounded-xl px-4 py-2" style={{ fontSize: 12 }}>Selesai</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-2xl p-2 text-center border border-amber-100">
      <div className="text-emerald-700/70" style={{ fontSize: 10 }}>{label}</div>
      <div className="text-emerald-900" style={{ fontSize: 14, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
