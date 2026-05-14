import { motion } from "motion/react";
import { Sparkles, Leaf, Recycle } from "lucide-react";

type Mascot = {
  id: string;
  name: string;
  emoji: string;
  role: string;
  slogan: string;
  narration: string;
  bg: string;
  border: string;
  badge: string;
  accent: string;
  icon: any;
};

const MASCOTS: Mascot[] = [
  {
    id: "sowie",
    name: "SOWIE",
    emoji: "🥦",
    role: "Maskot Utama WEBSWAP",
    slogan: "Sahabat Setia Penjaga Kebersihan",
    narration:
      "Halo, Teman-teman! Namaku SOWIE. Aku adalah maskot resmi WEBSWAP. Cita-citaku adalah mewujudkan lingkungan sekolah dan taman yang bersih dari tumpukan sampah. Namun, aku tidak dapat mewujudkannya sendirian. Aku membutuhkan bantuanmu bersama dua agen hebat kita untuk memilah sampah sesuai dengan jenisnya. Ayo, kita mulai petualangan seru ini bersama-sama!",
    bg: "from-emerald-100 via-lime-50 to-white",
    border: "border-emerald-200",
    badge: "bg-emerald-500",
    accent: "text-emerald-700",
    icon: Sparkles,
  },
  {
    id: "pila",
    name: "P.I.L.A",
    emoji: "🌿",
    role: "Agen Pemilah Sampah Organik",
    slogan: "Pelindung Alam dan Pengolah Kompos",
    narration:
      "Hai, aku Pila! Tugasku adalah memilah barang-barang yang berasal dari alam dan dapat membusuk secara alami untuk memberi makan cacing tanah. Jika kamu menemukan sisa buah apel, kulit pisang, atau daun kering, berikan saja kepadaku. Kita akan mengolahnya bersama-sama menjadi pupuk kompos yang sangat subur bagi tanaman!",
    bg: "from-emerald-200 via-green-50 to-white",
    border: "border-emerald-300",
    badge: "bg-emerald-600",
    accent: "text-emerald-700",
    icon: Leaf,
  },
  {
    id: "piko",
    name: "P.I.K.O",
    emoji: "♻️",
    role: "Agen Pemilah Sampah Anorganik",
    slogan: "Ahli Penyelamat Barang Daur Ulang",
    narration:
      "Halo, aku Piko! Serahkan kepadaku semua sampah kemasan plastik, kaleng, dan kaca hasil olahan pabrik yang tidak dapat membusuk. Sampah jenis ini tidak boleh dibuang sembarangan karena dapat mencemari lingkungan. Bersamaku, kita akan memilahnya agar dapat didaur ulang menjadi barang baru yang bermanfaat!",
    bg: "from-sky-100 via-amber-50 to-white",
    border: "border-sky-300",
    badge: "bg-sky-500",
    accent: "text-sky-700",
    icon: Recycle,
  },
];

const KEPANJANGAN: Record<string, string> = {
  "P.I.L.A": "Pemilah Item Lingkungan Alami",
  "P.I.K.O": "Pemilah Item Kemasan & Olahan",
};

export function PengenalanMaskot() {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl bg-white border border-emerald-100 shadow-sm p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-lime-400 to-sky-500" />
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-emerald-100/50" />
        <div className="relative flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lime-400 to-emerald-600 grid place-items-center text-white shadow shrink-0" style={{ fontSize: 28 }}>
            🥦
          </div>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>
              Kenali Pahlawan Lingkungan WEBSWAP
            </div>
            <div className="text-emerald-800/80 mt-1.5" style={{ fontSize: 13 }}>
              Mari belajar memilah sampah bersama sahabat barumu.
            </div>
          </div>
        </div>
      </div>

      {/* Kartu Maskot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {MASCOTS.map((m, i) => {
          const Icon = m.icon;
          const fullName = KEPANJANGAN[m.name];
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-3xl bg-gradient-to-br ${m.bg} border-2 ${m.border} shadow-md overflow-hidden`}
            >
              {/* Karakter */}
              <div className="relative p-5 pb-3 text-center">
                <div className={`absolute top-3 left-3 ${m.badge} text-white rounded-full px-2.5 py-1 inline-flex items-center gap-1 shadow`} style={{ fontSize: 10, fontWeight: 700 }}>
                  <Icon size={11} /> {i === 0 ? "MASKOT" : "AGEN"}
                </div>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2.4 + i * 0.3 }}
                  className="mx-auto"
                  style={{ fontSize: 90 }}
                >
                  {m.emoji}
                </motion.div>
                <div className={`mt-2 ${m.accent}`} style={{ fontSize: 22, fontWeight: 800, letterSpacing: 0.5 }}>
                  {m.name}
                </div>
                {fullName && (
                  <div className="text-emerald-700/70" style={{ fontSize: 11, fontWeight: 600 }}>
                    ({fullName})
                  </div>
                )}
              </div>

              {/* Detail */}
              <div className="bg-white/70 backdrop-blur p-5 space-y-3">
                <div>
                  <div className="text-emerald-700/80" style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.5 }}>
                    PERAN
                  </div>
                  <div className="text-emerald-900 mt-0.5" style={{ fontSize: 13, fontWeight: 700 }}>
                    {m.role}
                  </div>
                </div>

                <div>
                  <div className="text-emerald-700/80" style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.5 }}>
                    SLOGAN
                  </div>
                  <div className={`${m.accent} italic mt-0.5`} style={{ fontSize: 12, fontWeight: 600 }}>
                    “{m.slogan}”
                  </div>
                </div>

                <div className="pt-2 border-t border-emerald-100">
                  <div className="flex items-center gap-1.5 text-emerald-700/80 mb-1" style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.5 }}>
                    💬 NARASI GAME
                  </div>
                  <p className="text-emerald-900/90 text-justify leading-relaxed" style={{ fontSize: 12 }}>
                    {m.narration}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tips kategori sampah */}
      <div className="rounded-3xl bg-white border border-emerald-100 p-5">
        <div className="text-emerald-900 mb-3" style={{ fontSize: 14, fontWeight: 800 }}>
          🎯 Cara Cepat Mengenali: Mana Tugas Pila, Mana Tugas Piko?
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
            <div className="text-emerald-700 mb-1" style={{ fontSize: 12, fontWeight: 800 }}>
              🌿 Untuk Pila (Organik)
            </div>
            <div className="text-emerald-900/90" style={{ fontSize: 12 }}>
              Sisa makanan, kulit buah, daun kering, ranting — semua yang berasal dari makhluk
              hidup dan dapat membusuk secara alami.
            </div>
          </div>
          <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
            <div className="text-sky-700 mb-1" style={{ fontSize: 12, fontWeight: 800 }}>
              ♻️ Untuk Piko (Anorganik)
            </div>
            <div className="text-emerald-900/90" style={{ fontSize: 12 }}>
              Botol plastik, kaleng minuman, kemasan snack, kaca, kertas berlapis — hasil olahan
              pabrik yang sulit terurai.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
