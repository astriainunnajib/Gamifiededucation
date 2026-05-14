import { useEffect, useRef, useState } from "react";
import { useStore } from "../../store";
import { RotateCcw } from "lucide-react";

type Drop = { id: number; x: number; y: number; emoji: string; type: "organik" | "anorganik"; speed: number };

const ITEMS: { emoji: string; type: "organik" | "anorganik" }[] = [
  { emoji: "🍎", type: "organik" },
  { emoji: "🍌", type: "organik" },
  { emoji: "🥬", type: "organik" },
  { emoji: "🍂", type: "organik" },
  { emoji: "🥤", type: "anorganik" },
  { emoji: "🛍️", type: "anorganik" },
  { emoji: "📦", type: "anorganik" },
  { emoji: "🔋", type: "anorganik" },
];

const W = 360;
const H = 360;
const BIN_W = 90;

export function HujanSampah({ onClose }: { onClose: () => void }) {
  const { addXP, addBadge } = useStore();
  const [drops, setDrops] = useState<Drop[]>([]);
  const [binX, setBinX] = useState(W / 2 - BIN_W / 2);
  const [bin, setBin] = useState<"organik" | "anorganik">("organik");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [time, setTime] = useState(45);
  const [done, setDone] = useState(false);
  const idRef = useRef(0);
  const arenaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) return;
    const spawn = setInterval(() => {
      const it = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      idRef.current++;
      setDrops((d) => [
        ...d,
        { id: idRef.current, x: Math.random() * (W - 36), y: -30, emoji: it.emoji, type: it.type, speed: 1.6 + Math.random() * 1.6 },
      ]);
    }, 800);
    return () => clearInterval(spawn);
  }, [done]);

  useEffect(() => {
    if (done) return;
    const tick = setInterval(() => {
      setDrops((cur) => {
        const next: Drop[] = [];
        let scoreDelta = 0;
        let lifeDelta = 0;
        for (const d of cur) {
          const ny = d.y + d.speed * 4;
          if (ny >= H - 50) {
            const inBin = d.x + 18 >= binX && d.x + 18 <= binX + BIN_W;
            if (inBin) {
              if (d.type === bin) scoreDelta += 1;
              else lifeDelta -= 1;
            } else {
              if (d.type === bin) lifeDelta -= 1;
            }
            continue;
          }
          next.push({ ...d, y: ny });
        }
        if (scoreDelta) setScore((s) => s + scoreDelta);
        if (lifeDelta) setLives((l) => l + lifeDelta);
        return next;
      });
    }, 40);
    return () => clearInterval(tick);
  }, [done, binX, bin]);

  useEffect(() => {
    if (done) return;
    if (time <= 0 || lives <= 0) {
      setDone(true);
      const reward = score * 6;
      addXP(reward, "Hujan Sampah");
      if (score >= 10) addBadge("🌧️");
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, lives, done, score, addXP, addBadge]);

  function move(e: React.PointerEvent) {
    if (!arenaRef.current) return;
    const r = arenaRef.current.getBoundingClientRect();
    const x = e.clientX - r.left - BIN_W / 2;
    setBinX(Math.max(0, Math.min(W - BIN_W, x)));
  }

  function reset() {
    setDrops([]);
    setScore(0);
    setLives(3);
    setTime(45);
    setDone(false);
    setBinX(W / 2 - BIN_W / 2);
  }

  return (
    <div className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-6 border border-sky-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🌧️</span>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 18, fontWeight: 700 }}>Hujan Sampah</div>
            <div className="text-emerald-700/70" style={{ fontSize: 12 }}>Geser tempat sampah & tangkap yang sesuai!</div>
          </div>
        </div>
        <button onClick={onClose} className="text-emerald-700 bg-emerald-100 rounded-full px-3 py-1.5" style={{ fontSize: 12 }}>Tutup</button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-3">
        <Stat label="Waktu" value={`${time}s`} />
        <Stat label="Skor" value={`${score}`} />
        <Stat label="Nyawa" value={"❤️".repeat(Math.max(0, lives))} />
      </div>

      <div className="flex justify-center gap-2 mb-3">
        <button
          onClick={() => setBin("organik")}
          className={`px-3 py-1.5 rounded-full ${bin === "organik" ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-700"}`}
          style={{ fontSize: 12 }}
        >
          🌿 Mode Organik
        </button>
        <button
          onClick={() => setBin("anorganik")}
          className={`px-3 py-1.5 rounded-full ${bin === "anorganik" ? "bg-sky-500 text-white" : "bg-sky-100 text-sky-700"}`}
          style={{ fontSize: 12 }}
        >
          ♻️ Mode Anorganik
        </button>
      </div>

      <div
        ref={arenaRef}
        onPointerMove={move}
        className="relative mx-auto bg-gradient-to-b from-sky-200 to-sky-50 rounded-2xl border border-sky-200 overflow-hidden touch-none cursor-none"
        style={{ width: W, height: H }}
      >
        {drops.map((d) => (
          <div
            key={d.id}
            className="absolute text-3xl select-none"
            style={{ left: d.x, top: d.y, transition: "top 40ms linear" }}
          >
            {d.emoji}
          </div>
        ))}
        {/* Bin */}
        <div
          className={`absolute bottom-2 grid place-items-center rounded-2xl text-white shadow-[0_4px_0_rgba(0,0,0,0.2)] ${
            bin === "organik" ? "bg-emerald-500" : "bg-sky-500"
          }`}
          style={{ left: binX, width: BIN_W, height: 44 }}
        >
          <span style={{ fontSize: 12, fontWeight: 700 }}>{bin === "organik" ? "🌿 Organik" : "♻️ Anorganik"}</span>
        </div>

        {done && (
          <div className="absolute inset-0 bg-white/90 grid place-items-center">
            <div className="text-center">
              <div className="text-5xl mb-2">🏆</div>
              <div className="text-emerald-900" style={{ fontSize: 18, fontWeight: 700 }}>Selesai!</div>
              <div className="text-emerald-700">Skor {score} · +{score * 6} XP</div>
              <div className="flex justify-center gap-2 mt-3">
                <button onClick={reset} className="bg-emerald-500 text-white rounded-xl px-4 py-2 flex items-center gap-1" style={{ fontSize: 12 }}>
                  <RotateCcw size={12} /> Ulangi
                </button>
                <button onClick={onClose} className="bg-amber-500 text-white rounded-xl px-4 py-2" style={{ fontSize: 12 }}>Selesai</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-2xl p-3 border border-sky-100">
      <div className="text-emerald-700/70" style={{ fontSize: 11 }}>{label}</div>
      <div className="text-emerald-900" style={{ fontSize: 18, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
