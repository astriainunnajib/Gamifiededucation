import { useState } from "react";
import { motion } from "motion/react";
import { useStore } from "../../store";
import { Leaf, ArrowLeft, Check, Lightbulb, Quote, Music2, BookOpen } from "lucide-react";

type Category = "umum" | "kiat" | "quotes" | "pantun";

type Item = {
  id: string;
  title: string;
  emoji: string;
  body: string[];
};

const CONTENT: Record<Category, { label: string; icon: any; color: string; intro: string; items: Item[] }> = {
  umum: {
    label: "Pengetahuan Umum",
    icon: BookOpen,
    color: "from-emerald-200 to-emerald-50",
    intro: "Hal-hal penting tentang lingkungan yang perlu kamu tahu sebagai pahlawan hijau 🌱",
    items: [
      {
        id: "u1",
        title: "Mengapa Bumi Perlu Kita Jaga?",
        emoji: "🌍",
        body: [
          "Bumi adalah satu-satunya rumah bagi manusia, hewan, dan tumbuhan.",
          "Setiap sampah plastik bisa bertahan ratusan tahun dan mencemari tanah & laut.",
          "Tindakan kecilmu — mematikan keran, memungut sampah — membuat perbedaan besar bagi masa depan.",
        ],
      },
      {
        id: "u2",
        title: "Jenis Sampah di Sekitar Kita",
        emoji: "♻️",
        body: [
          "Organik: sisa makanan, daun, kulit buah — bisa jadi kompos.",
          "Anorganik: plastik, kaleng, botol — bisa didaur ulang.",
          "B3 (Berbahaya): baterai, lampu, obat — harus dipisah supaya tidak meracuni tanah & air.",
        ],
      },
      {
        id: "u3",
        title: "Air Bersih itu Berharga",
        emoji: "💧",
        body: [
          "Hanya sebagian kecil air di bumi yang bisa diminum.",
          "Mematikan keran saat menyikat gigi menghemat lebih dari 6 liter air per hari.",
          "Air kotor membuat ikan & tumbuhan air mati. Jagalah sungai & selokan tetap bersih!",
        ],
      },
      {
        id: "u4",
        title: "Pohon = Pahlawan Udara",
        emoji: "🌳",
        body: [
          "Satu pohon dewasa bisa memberi oksigen untuk 2 orang per hari.",
          "Menanam pohon = menabung udara bersih untuk masa depan.",
          "Jangan pernah merusak tanaman di sekolah, taman, atau jalan.",
        ],
      },
    ],
  },
  kiat: {
    label: "Kiat-Kiat Hijau",
    icon: Lightbulb,
    color: "from-amber-200 to-amber-50",
    intro: "Tips sederhana yang bisa kamu lakukan SETIAP HARI di rumah & sekolah ✨",
    items: [
      {
        id: "k1",
        title: "5 Kiat Hemat Energi",
        emoji: "💡",
        body: [
          "Matikan lampu kalau ruangan kosong.",
          "Cabut charger HP setelah selesai.",
          "Buka jendela siang hari, kurangi pakai AC/kipas.",
          "Pakai tangga, bukan lift, untuk lantai dekat.",
          "Tutup kulkas rapat-rapat.",
        ],
      },
      {
        id: "k2",
        title: "5 Kiat Kurangi Sampah Plastik",
        emoji: "🛍️",
        body: [
          "Bawa botol minum sendiri ke sekolah.",
          "Bawa tas kain saat belanja dengan ibu.",
          "Tolak sedotan plastik — minum langsung dari gelas.",
          "Bekal pakai kotak makan, bukan styrofoam.",
          "Pisahkan sampah plastik untuk didaur ulang.",
        ],
      },
      {
        id: "k3",
        title: "Kiat Memilah Sampah di Rumah",
        emoji: "🗑️",
        body: [
          "Sediakan 3 wadah: organik (hijau), anorganik (kuning), B3 (merah).",
          "Cuci botol/kaleng dulu sebelum dibuang ke wadah daur ulang.",
          "Sisa sayur & kulit buah → bisa dibuat kompos di pot.",
          "Baterai bekas kumpulkan di toples khusus, jangan campur.",
        ],
      },
      {
        id: "k4",
        title: "Kiat Jadi Sahabat Bumi di Sekolah",
        emoji: "🏫",
        body: [
          "Datang lebih awal, ikut piket dengan tulus.",
          "Pungut satu sampah setiap hari (tantangan #1Hari1Sampah).",
          "Ajak teman ikut bawa botol minum.",
          "Rawat tanaman di pot kelas — siram & ngobrol dengannya 🌿",
        ],
      },
    ],
  },
  quotes: {
    label: "Quotes Inspirasi",
    icon: Quote,
    color: "from-sky-200 to-sky-50",
    intro: "Kata-kata pendek dari para pahlawan lingkungan untuk membakar semangatmu 🔥",
    items: [
      {
        id: "q1",
        title: "Tindakan Kecil",
        emoji: "🌱",
        body: [
          "“Kita tidak perlu menjadi pahlawan hebat untuk menyelamatkan dunia. Cukup pungut satu sampah hari ini.” — Sowie",
        ],
      },
      {
        id: "q2",
        title: "Bumi Pinjaman",
        emoji: "🌍",
        body: [
          "“Bumi ini bukan warisan dari nenek moyang kita, melainkan pinjaman dari anak cucu kita.” — Pepatah Indian",
        ],
      },
      {
        id: "q3",
        title: "Mulai dari Diri",
        emoji: "✨",
        body: [
          "“Jadilah perubahan yang ingin kamu lihat di dunia.” — Mahatma Gandhi",
        ],
      },
      {
        id: "q4",
        title: "Tanggung Jawab",
        emoji: "💚",
        body: [
          "“Tidak ada planet B. Bumi adalah rumah satu-satunya.” — Pesan WEBSWAP untuk anak Indonesia",
        ],
      },
      {
        id: "q5",
        title: "Tanam Hari Ini",
        emoji: "🌳",
        body: [
          "“Waktu terbaik menanam pohon adalah 20 tahun lalu. Waktu terbaik kedua adalah hari ini.” — Pepatah Tiongkok",
        ],
      },
    ],
  },
  pantun: {
    label: "Pantun Lingkungan",
    icon: Music2,
    color: "from-rose-200 to-rose-50",
    intro: "Pantun ceria untuk diingat sambil bermain — biar peduli lingkungan jadi kebiasaan! 🎵",
    items: [
      {
        id: "p1",
        title: "Pantun Pilah Sampah",
        emoji: "🎶",
        body: [
          "Pergi ke pasar membeli ketan,",
          "Ketan dibungkus daun pisang.",
          "Ayo pilah sampah dengan teman,",
          "Bumi kita jadi terang benderang.",
        ],
      },
      {
        id: "p2",
        title: "Pantun Hemat Air",
        emoji: "💧",
        body: [
          "Burung kakak tua hinggap di jendela,",
          "Nenek sudah tua giginya tinggal dua.",
          "Matikan keran jangan tertawa,",
          "Hemat air pahala besarnya.",
        ],
      },
      {
        id: "p3",
        title: "Pantun Tanam Pohon",
        emoji: "🌳",
        body: [
          "Pagi hari pergi ke kebun,",
          "Sambil membawa cangkul dan ember.",
          "Mari bersama menanam pohon,",
          "Udara segar tidak akan ngambek.",
        ],
      },
      {
        id: "p4",
        title: "Pantun Anti Buang Sembarangan",
        emoji: "🚯",
        body: [
          "Anak ayam turun sepuluh,",
          "Mati satu tinggal sembilan.",
          "Sampah dibuang janganlah jauh,",
          "Tempat sampah sudah disediakan.",
        ],
      },
      {
        id: "p5",
        title: "Pantun Kelas V SDN MEKARBIRU",
        emoji: "🏫",
        body: [
          "Buah mangga dijual di pasar,",
          "Pasar ramai pagi dan sore.",
          "Anak Mekarbiru rajin belajar,",
          "Peduli bumi sampai tua nanti.",
        ],
      },
    ],
  },
};

const CATEGORIES: Category[] = ["umum", "kiat", "quotes", "pantun"];

export function PojokPintar() {
  const { addXP } = useStore();
  const [cat, setCat] = useState<Category>("umum");
  const [open, setOpen] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<string[]>([]);

  const data = CONTENT[cat];
  const CatIcon = data.icon;

  function markRead(id: string) {
    if (readIds.includes(id)) return;
    setReadIds((r) => [...r, id]);
    addXP(10, "Selesai membaca");
  }

  if (open) {
    const item = data.items.find((x) => x.id === open);
    if (!item) {
      setOpen(null);
      return null;
    }
    const isRead = readIds.includes(item.id);
    return (
      <div className="rounded-3xl bg-white border border-emerald-100 p-6 shadow-sm">
        <button onClick={() => setOpen(null)} className="flex items-center gap-1 text-emerald-700 mb-3" style={{ fontSize: 13 }}>
          <ArrowLeft size={14} /> Kembali ke {data.label}
        </button>
        <div className={`rounded-2xl bg-gradient-to-br ${data.color} p-5 mb-4 flex items-center gap-3`}>
          <span className="text-5xl">{item.emoji}</span>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 20, fontWeight: 700 }}>{item.title}</div>
            <div className="text-emerald-800/70" style={{ fontSize: 12 }}>{data.label}</div>
          </div>
        </div>
        <div className="space-y-3">
          {item.body.map((p, i) => (
            <p key={i} className="text-emerald-900 leading-relaxed" style={{ fontSize: 14 }}>
              <span className="text-emerald-500 mr-2">●</span>{p}
            </p>
          ))}
        </div>
        <button
          onClick={() => markRead(item.id)}
          disabled={isRead}
          className={`mt-5 w-full rounded-2xl py-3 flex items-center justify-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.15)] ${
            isRead ? "bg-emerald-100 text-emerald-700" : "bg-emerald-500 text-white"
          }`}
          style={{ fontSize: 14, fontWeight: 600 }}
        >
          {isRead ? <><Check size={16} /> Sudah dibaca</> : "Tandai selesai (+10 XP)"}
        </button>
      </div>
    );
  }

  const totalItems = CATEGORIES.reduce((n, c) => n + CONTENT[c].items.length, 0);

  return (
    <div className="rounded-3xl bg-white p-6 border border-emerald-100 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <div className="text-emerald-900 flex items-center gap-2" style={{ fontSize: 20, fontWeight: 700 }}>
          <Leaf size={20} /> Pojok Lingkungan
        </div>
        <span className="bg-emerald-100 text-emerald-700 rounded-full px-3 py-1" style={{ fontSize: 12 }}>{readIds.length}/{totalItems} dibaca</span>
      </div>
      <div className="text-emerald-700/70" style={{ fontSize: 13 }}>
        Pengetahuan, kiat, quotes & pantun untuk membangun <b>karakter peduli lingkungan</b> 🌿
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {CATEGORIES.map((c) => {
          const Icon = CONTENT[c].icon;
          const active = cat === c;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-3 py-1.5 border flex items-center gap-1.5 ${
                active ? "bg-emerald-500 text-white border-emerald-600" : "bg-white text-emerald-700 border-emerald-200"
              }`}
              style={{ fontSize: 12, fontWeight: 600 }}
            >
              <Icon size={13} /> {CONTENT[c].label}
            </button>
          );
        })}
      </div>

      <div className={`rounded-2xl bg-gradient-to-br ${data.color} p-4 mt-4 flex items-center gap-3 border border-white`}>
        <CatIcon className="text-emerald-700 shrink-0" size={20} />
        <div className="text-emerald-800" style={{ fontSize: 12 }}>{data.intro}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {data.items.map((a) => (
          <motion.button
            key={a.id}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setOpen(a.id)}
            className={`text-left rounded-2xl bg-gradient-to-br ${data.color} p-5 border border-white shadow-sm relative`}
          >
            {readIds.includes(a.id) && (
              <span className="absolute top-3 right-3 bg-emerald-500 text-white rounded-full w-6 h-6 grid place-items-center">
                <Check size={14} />
              </span>
            )}
            <div className="text-4xl">{a.emoji}</div>
            <div className="text-emerald-900 mt-2" style={{ fontSize: 15, fontWeight: 700 }}>{a.title}</div>
            <div className="text-emerald-800/70 mt-1 line-clamp-2" style={{ fontSize: 12 }}>{a.body[0]}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
