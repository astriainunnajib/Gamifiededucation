import { motion } from "motion/react";
import {
  BookOpen,
  Gamepad2,
  ListChecks,
  Rocket,
  Trophy,
  Sparkles,
  Smile,
  Recycle,
  Star,
  Play,
  Leaf,
  ClipboardList,
  MessageCircle,
} from "lucide-react";
import { TabId, useStore, StoreProvider } from "../store";
import { ToastViewport } from "./toast-viewport";
import { NotificationBell } from "./notification-bell";
import { OnboardingGate } from "./onboarding-gate";
import { ProfilCard } from "./profil-card";
import { ZonaBermain } from "./pages/zona-bermain";
import { MisiKuis, Asesmen } from "./pages/misi-kuis";
import { MisiProyek } from "./pages/misi-proyek";
import { PojokPintar } from "./pages/pojok-pintar";
import { PapanSkor } from "./pages/papan-skor";
import { DiBalikWebswap } from "./pages/di-balik-webswap";
import { Diskusi } from "./pages/diskusi";
import { PengenalanMaskot } from "./pages/pengenalan-maskot";

const tabs: { id: TabId; label: string; icon: any; color: string }[] = [
  { id: "pojok", label: "Pojok Lingkungan", icon: BookOpen, color: "from-emerald-400 to-emerald-600" },
  { id: "asesmen", label: "Pretest & Posttest", icon: ClipboardList, color: "from-sky-400 to-cyan-500" },
  { id: "zona", label: "Zona Bermain", icon: Gamepad2, color: "from-lime-400 to-green-600" },
  { id: "kuis", label: "Misi Kuis", icon: ListChecks, color: "from-yellow-400 to-amber-500" },
  { id: "proyek", label: "Misi Proyek", icon: Rocket, color: "from-orange-400 to-amber-500" },
  { id: "diskusi", label: "Diskusi", icon: MessageCircle, color: "from-teal-400 to-emerald-600" },
  { id: "skor", label: "Papan Skor", icon: Trophy, color: "from-rose-400 to-pink-500" },
  { id: "maskot", label: "Maskot", icon: Smile, color: "from-lime-400 to-emerald-500" },
  { id: "balik", label: "Pengembang", icon: Sparkles, color: "from-purple-400 to-indigo-500" },
];

export function WebswapDesktop() {
  return (
    <StoreProvider>
      <ToastViewport />
      <OnboardingGate>
        <WebswapDesktopInner />
      </OnboardingGate>
    </StoreProvider>
  );
}

function WebswapDesktopInner() {
  const { tab, setTab, user, pushToast, student } = useStore();
  const greetName = student?.nickname || user.name;

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#eaf6e6] via-[#f3faf0] to-white">
      {/* Header */}
      <header className="max-w-[1440px] mx-auto px-10 pt-6 pb-4 flex items-center justify-between">
        <button onClick={() => setTab("zona")} className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 grid place-items-center shadow-lg shadow-emerald-300/50">
            <Recycle className="text-white" size={26} />
          </div>
          <div className="text-left">
            <div className="tracking-tight" style={{ fontWeight: 800, fontSize: 26, color: "#1f5132" }}>
              WEB<span className="text-emerald-500">SWAP</span>
            </div>
            <div className="text-emerald-700/70" style={{ fontSize: 12 }}>Belajar Sambil Bermain 🌱</div>
          </div>
        </button>

        {/* Tab Bar */}
        <nav className="flex items-center gap-1 bg-white/70 backdrop-blur rounded-3xl p-1.5 shadow-md shadow-emerald-200/40 border border-emerald-100 overflow-x-auto max-w-[820px]">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = tab === t.id;
            return (
              <motion.button
                key={t.id}
                onClick={() => setTab(t.id)}
                whileHover={{ y: -3 }}
                whileTap={{ y: 1 }}
                className={`relative px-2.5 py-2.5 rounded-2xl flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  isActive ? `bg-gradient-to-b ${t.color} text-white shadow-[0_5px_0_rgba(0,0,0,0.12)]` : "text-emerald-900/70 hover:bg-emerald-50"
                }`}
                style={{ fontSize: 12 }}
              >
                <Icon size={16} />
                <span>{t.label}</span>
              </motion.button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <NotificationBell size="md" />
          <button onClick={() => pushToast(`Lv. ${user.level} · ${user.xp.toLocaleString()} XP`, "info")} className="flex items-center gap-3 bg-white pl-2 pr-4 py-1.5 rounded-2xl shadow-sm border border-emerald-100">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-300 to-orange-400 grid place-items-center" style={{ fontSize: 20 }}>
              {user.avatar}
            </div>
            <div className="text-left max-w-[180px]">
              <div className="text-emerald-900 truncate" style={{ fontSize: 13, fontWeight: 700 }}>Halo, {greetName}!</div>
              <div className="text-emerald-600/70" style={{ fontSize: 11 }}>
                {student ? `Kelas ${student.kelas} · ` : ""}Lv. {user.level} ✦ {user.xp.toLocaleString()} XP
              </div>
            </div>
          </button>
        </div>
      </header>

      {/* Hero / Welcome banner */}
      <section className="max-w-[1440px] mx-auto px-10 mt-2">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 p-6 flex items-center justify-between text-white shadow-xl shadow-emerald-300/40 overflow-hidden relative">
          <div className="relative z-10">
            <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 w-fit mb-3" style={{ fontSize: 12 }}>
              <Sparkles size={14} /> Misi Hari Ini
            </div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>Halo, {greetName}! 🌍</div>
            <div className="text-white/90 mt-1" style={{ fontSize: 14 }}>
              {student ? `Selamat datang kembali, ${student.nickname}! ` : ""}Selesaikan 3 misi pemilahan sampah & dapatkan lencana baru!
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button onClick={() => setTab("zona")} className="bg-white text-emerald-700 rounded-2xl px-5 py-2.5 flex items-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.1)]">
                <Play size={16} /> Mulai Petualangan
              </button>
              <div className="flex items-center gap-2 text-white/90" style={{ fontSize: 13 }}>
                <Star size={16} className="fill-yellow-300 text-yellow-300" /> +150 XP hadiah
              </div>
            </div>
          </div>
          <div className="relative z-10 flex items-center gap-4">
            <div className="text-7xl">🌱</div>
            <div className="bg-white/20 rounded-2xl px-4 py-3 backdrop-blur">
              <div style={{ fontSize: 11 }}>Progress Misi</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-40 h-2 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-300 rounded-full transition-all" style={{ width: `${Math.min(100, (user.xp % 350) / 350 * 100)}%` }} />
                </div>
                <span style={{ fontSize: 12 }}>{Math.round((user.xp % 350) / 350 * 100)}%</span>
              </div>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-white/10" />
          <div className="absolute right-32 top-4 w-20 h-20 rounded-full bg-white/10" />
        </div>
      </section>

      {/* Main grid */}
      <main className="max-w-[1440px] mx-auto px-10 mt-8 grid grid-cols-12 gap-6 pb-16">
        <section className="col-span-7">
          {tab === "zona" && (
            <>
              {/* Quick row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { id: "asesmen" as TabId, label: "Pretest & Posttest", desc: "Asesmen karakter peduli lingkungan", emoji: "🧭", bg: "from-sky-200 to-sky-100" },
                  { id: "diskusi" as TabId, label: "Diskusi Kelas", desc: "Forum tanya jawab", emoji: "💬", bg: "from-teal-200 to-teal-100" },
                  { id: "pojok" as TabId, label: "Pojok Lingkungan", desc: "Bacaan, kiat, quotes & pantun", emoji: "🌿", bg: "from-emerald-200 to-emerald-100" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setTab(s.id)}
                    className={`text-left rounded-2xl bg-gradient-to-br ${s.bg} border border-white p-4 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3`}
                  >
                    <div className="text-3xl">{s.emoji}</div>
                    <div>
                      <div className="text-emerald-900" style={{ fontSize: 14, fontWeight: 700 }}>{s.label}</div>
                      <div className="text-emerald-700/70" style={{ fontSize: 11 }}>{s.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
              <ZonaBermain />
              <div className="mt-8">
                <MisiProyek />
              </div>
            </>
          )}
          {tab === "asesmen" && <Asesmen />}
          {tab === "kuis" && <MisiKuis />}
          {tab === "proyek" && <MisiProyek />}
          {tab === "pojok" && <PojokPintar />}
          {tab === "diskusi" && <Diskusi />}
          {tab === "skor" && <PapanSkor />}
          {tab === "maskot" && <PengenalanMaskot />}
          {tab === "balik" && <DiBalikWebswap />}
        </section>

        {/* Right rail — always shows leaderboard + sowie + stats */}
        <aside className="col-span-5 space-y-6">
          <ProfilCard />
          <PapanSkor compact />

          <div className="rounded-3xl bg-gradient-to-br from-lime-200 via-emerald-100 to-white p-6 border border-emerald-100 shadow-md relative overflow-hidden">
            <div className="absolute top-3 right-3 bg-white/70 rounded-full px-2.5 py-1 flex items-center gap-1" style={{ fontSize: 11 }}>
              <Leaf size={12} className="text-emerald-600" /> Maskot Sowie
            </div>
            <div className="flex items-center gap-4">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-7xl">🥦</motion.div>
              <div>
                <div className="text-emerald-900" style={{ fontSize: 16, fontWeight: 700 }}>Hai, kawan hijau! 👋</div>
                <div className="text-emerald-800/80 mt-1" style={{ fontSize: 13 }}>
                  Yuk kerjakan kuis hari ini supaya XP-mu naik!
                </div>
                <button onClick={() => setTab("kuis")} className="mt-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl px-4 py-2 shadow-[0_4px_0_rgba(0,0,0,0.15)]" style={{ fontSize: 13 }}>
                  Main Kuis Sekarang
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { l: "Lencana", v: `${user.badges.length}`, e: "🏅", c: "bg-amber-50" },
              { l: "Streak", v: `${user.streak} hari`, e: "🔥", c: "bg-rose-50" },
              { l: "Sampah", v: `${user.trash} kg`, e: "♻️", c: "bg-emerald-50" },
            ].map((s) => (
              <button key={s.l} onClick={() => pushToast(`${s.l}: ${s.v}`, "info")} className={`${s.c} rounded-2xl p-3 text-center border border-white shadow-sm`}>
                <div className="text-2xl">{s.e}</div>
                <div className="text-emerald-900 mt-1" style={{ fontSize: 14, fontWeight: 700 }}>{s.v}</div>
                <div className="text-emerald-700/70" style={{ fontSize: 11 }}>{s.l}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-emerald-100 p-4">
            <div className="text-emerald-900 mb-2" style={{ fontSize: 13, fontWeight: 700 }}>Lencana Kamu</div>
            <div className="flex flex-wrap gap-2">
              {user.badges.map((b, i) => (
                <span key={i} className="w-10 h-10 rounded-xl bg-amber-100 grid place-items-center text-2xl border border-amber-200">{b}</span>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="max-w-[1440px] mx-auto px-10 py-6 border-t border-emerald-100 flex items-center justify-between">
        <div className="text-emerald-700/70" style={{ fontSize: 12 }}>© 2026 WEBSWAP — Belajar pilah sampah jadi seru!</div>
        <button onClick={() => setTab("balik")} className="flex items-center gap-2 text-emerald-700 bg-emerald-50 rounded-full px-3 py-1.5 border border-emerald-100" style={{ fontSize: 12 }}>
          <Sparkles size={13} /> Tim Pengembang & Pembimbing WEBSWAP
        </button>
      </footer>
    </div>
  );
}
