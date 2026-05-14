import { useState } from "react";
import { motion } from "motion/react";
import { Play, ChevronRight } from "lucide-react";
import { BalapPemilah } from "../games/balap-pemilah";
import { HujanSampah } from "../games/hujan-sampah";
import { DetektifTaman } from "../games/detektif-taman";

const games = [
  { id: "balap", title: "Balap Pemilah", desc: "Adu cepat memilah sampah!", emoji: "🏁", bg: "from-emerald-200 via-emerald-100 to-white", accent: "bg-emerald-500", level: "Lv. 1-5" },
  { id: "hujan", title: "Hujan Sampah", desc: "Tangkap sampah ke tempat benar!", emoji: "🌧️", bg: "from-sky-200 via-sky-100 to-white", accent: "bg-sky-500", level: "Lv. 1-8" },
  { id: "detektif", title: "Detektif Taman", desc: "Selidiki sampah di taman!", emoji: "🔎", bg: "from-amber-200 via-amber-100 to-white", accent: "bg-amber-500", level: "Lv. 1-6" },
];

export function ZonaBermain({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<string | null>(null);

  if (active === "balap") return <BalapPemilah onClose={() => setActive(null)} />;
  if (active === "hujan") return <HujanSampah onClose={() => setActive(null)} />;
  if (active === "detektif") return <DetektifTaman onClose={() => setActive(null)} />;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-emerald-900" style={{ fontSize: 20, fontWeight: 700 }}>🎮 Zona Bermain</div>
          <div className="text-emerald-700/70" style={{ fontSize: 13 }}>Pilih game seru dan kumpulkan poin Sowie!</div>
        </div>
      </div>

      <div className={compact ? "grid grid-cols-1 gap-4" : "grid grid-cols-3 gap-5"}>
        {games.map((g) => (
          <motion.button
            key={g.id}
            onClick={() => setActive(g.id)}
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`text-left rounded-3xl p-5 bg-gradient-to-b ${g.bg} border border-white shadow-[0_8px_0_rgba(16,124,16,0.12)] cursor-pointer relative overflow-hidden`}
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/40" />
            <div className="text-5xl mb-3 relative">{g.emoji}</div>
            <div className="text-emerald-900 relative" style={{ fontSize: 17, fontWeight: 700 }}>{g.title}</div>
            <div className="text-emerald-800/70 mt-1 relative" style={{ fontSize: 12 }}>{g.desc}</div>
            <div className="mt-4 flex items-center justify-between relative">
              <span className="bg-white/70 text-emerald-700 rounded-full px-2.5 py-1" style={{ fontSize: 11 }}>{g.level}</span>
              <div className={`${g.accent} text-white w-10 h-10 rounded-2xl grid place-items-center shadow-[0_4px_0_rgba(0,0,0,0.2)]`}>
                <Play size={16} />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export function ZonaBermainCarouselMobile() {
  const [active, setActive] = useState<string | null>(null);
  if (active === "balap") return <BalapPemilah onClose={() => setActive(null)} />;
  if (active === "hujan") return <HujanSampah onClose={() => setActive(null)} />;
  if (active === "detektif") return <DetektifTaman onClose={() => setActive(null)} />;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="text-emerald-900" style={{ fontSize: 15, fontWeight: 700 }}>🎮 Zona Bermain</div>
        <span className="text-emerald-700" style={{ fontSize: 11 }}>Geser →</span>
      </div>
      <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-2 snap-x snap-mandatory">
        {games.map((g) => (
          <motion.button
            key={g.id}
            onClick={() => setActive(g.id)}
            whileTap={{ scale: 0.96 }}
            className={`min-w-[200px] snap-start rounded-3xl bg-gradient-to-br ${g.bg} p-4 text-left shadow-[0_6px_0_rgba(0,0,0,0.12)] relative overflow-hidden border border-white`}
          >
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/40" />
            <div className="text-4xl">{g.emoji}</div>
            <div className="mt-2 text-emerald-900" style={{ fontSize: 15, fontWeight: 700 }}>{g.title}</div>
            <div className="flex items-center justify-between mt-3">
              <span className="bg-white/80 text-emerald-700 rounded-full px-2 py-0.5" style={{ fontSize: 10 }}>{g.level}</span>
              <div className={`${g.accent} text-white w-9 h-9 rounded-xl grid place-items-center shadow-[0_3px_0_rgba(0,0,0,0.15)]`}>
                <ChevronRight size={14} />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
