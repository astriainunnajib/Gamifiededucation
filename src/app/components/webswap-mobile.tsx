import { motion } from "motion/react";
import {
  BookOpen,
  Gamepad2,
  ListChecks,
  Trophy,
  Recycle,
  Star,
  ChevronRight,
  Sparkles,
  ClipboardList,
  MessageCircle,
} from "lucide-react";
import { TabId, useStore, StoreProvider } from "../store";
import { ToastViewport } from "./toast-viewport";
import { NotificationBell } from "./notification-bell";
import { OnboardingGate } from "./onboarding-gate";
import { ProfilCard } from "./profil-card";
import { ZonaBermainCarouselMobile } from "./pages/zona-bermain";
import { MisiKuis, Asesmen } from "./pages/misi-kuis";
import { MisiProyek } from "./pages/misi-proyek";
import { PojokPintar } from "./pages/pojok-pintar";
import { PapanSkor } from "./pages/papan-skor";
import { DiBalikWebswap } from "./pages/di-balik-webswap";
import { Diskusi } from "./pages/diskusi";
import { PengenalanMaskot } from "./pages/pengenalan-maskot";

const navTabs: { id: TabId; label: string; icon: any; primary?: boolean }[] = [
  { id: "pojok", label: "Pojok", icon: BookOpen },
  { id: "asesmen", label: "Asesmen", icon: ClipboardList },
  { id: "zona", label: "Main", icon: Gamepad2, primary: true },
  { id: "kuis", label: "Kuis", icon: ListChecks },
  { id: "skor", label: "Skor", icon: Trophy },
];

export function WebswapMobile() {
  return (
    <StoreProvider>
      <ToastViewport />
      <OnboardingGate>
        <WebswapMobileInner />
      </OnboardingGate>
    </StoreProvider>
  );
}

function WebswapMobileInner() {
  const { tab, setTab, user, pushToast } = useStore();

  return (
    <div className="w-[393px] h-[820px] bg-gradient-to-b from-[#eaf6e6] via-[#f3faf0] to-white rounded-[40px] overflow-hidden border-[8px] border-emerald-900/10 shadow-2xl relative">
      <div className="px-6 pt-3 pb-1 flex items-center justify-between text-emerald-900/70" style={{ fontSize: 11 }}>
        <span>9:41</span>
        <span>●●●● 100%</span>
      </div>

      <header className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button onClick={() => setTab("zona")} className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 grid place-items-center shadow-md shadow-emerald-300/50">
            <Recycle className="text-white" size={18} />
          </div>
          <div style={{ fontWeight: 800, fontSize: 18, color: "#1f5132" }}>
            WEB<span className="text-emerald-500">SWAP</span>
          </div>
        </button>
        <div className="flex items-center gap-2">
          <NotificationBell size="sm" />
          <button onClick={() => pushToast(`${user.name} · Lv. ${user.level}`, "info")} className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-300 to-orange-400 grid place-items-center" style={{ fontSize: 18 }}>
            {user.avatar}
          </button>
        </div>
      </header>

      {/* Scroll body */}
      <div className="h-[calc(100%-170px)] overflow-y-auto px-5 pb-6 space-y-4">
        {tab === "zona" && (
          <>
            <ProfilCard compact />
            <WelcomeBanner />
            <FeatureList />
            <ZonaBermainCarouselMobile />
            <ProjectMini />
            <PapanSkor compact />
          </>
        )}
        {tab === "pojok" && <PojokPintar />}
        {tab === "asesmen" && <Asesmen />}
        {tab === "kuis" && <MisiKuis />}
        {tab === "proyek" && <MisiProyek compact />}
        {tab === "diskusi" && <Diskusi />}
        {tab === "skor" && <PapanSkor />}
        {tab === "maskot" && <PengenalanMaskot />}
        {tab === "balik" && <DiBalikWebswap />}

        <button onClick={() => setTab("balik")} className="w-full text-emerald-700 bg-emerald-50 rounded-full px-3 py-2 border border-emerald-100 flex items-center justify-center gap-1" style={{ fontSize: 11 }}>
          <Sparkles size={12} /> © 2026 WEBSWAP · Tim Pengembang & Pembimbing
        </button>
      </div>

      {/* Bottom nav — 5 inti, fitur lain (Diskusi, Proyek, Balik) ada di daftar fitur di home */}
      <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-2">
        <div className="bg-white rounded-3xl shadow-[0_-6px_20px_rgba(16,124,16,0.12)] border border-emerald-100 px-2 py-2 flex items-end justify-around relative">
          {navTabs.map((t) => {
            const Icon = t.icon;
            const isActive = tab === t.id;
            const onClick = () => setTab(t.id);
            if (t.primary) {
              return (
                <button key={t.id} onClick={onClick} className="flex flex-col items-center -mt-7">
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-600 grid place-items-center text-white shadow-[0_6px_0_rgba(0,0,0,0.15)] border-4 ${isActive ? "border-emerald-200" : "border-white"}`}
                  >
                    <Icon size={26} />
                  </motion.div>
                  <span className="text-emerald-700 mt-1" style={{ fontSize: 10, fontWeight: 600 }}>{t.label}</span>
                </button>
              );
            }
            return (
              <button key={t.id} onClick={onClick} className="flex flex-col items-center gap-1 px-1.5 py-1.5 min-w-[52px]">
                <div className={`w-10 h-10 rounded-2xl grid place-items-center transition-all ${isActive ? "bg-emerald-100 text-emerald-700 shadow-[0_3px_0_rgba(16,124,16,0.2)]" : "text-emerald-700/60"}`}>
                  <Icon size={18} />
                </div>
                <span className={isActive ? "text-emerald-700" : "text-emerald-700/60"} style={{ fontSize: 10, fontWeight: 600 }}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function WelcomeBanner() {
  const { user, student } = useStore();
  const greet = student?.nickname || user.name;
  return (
    <div className="rounded-3xl bg-gradient-to-br from-emerald-500 to-lime-500 p-4 text-white relative overflow-hidden shadow-lg shadow-emerald-300/40">
      <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/15" />
      <div className="flex items-start gap-3 relative">
        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-5xl">🥦</motion.div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Selamat datang kembali, {greet}! 👋</div>
          <div className="text-white/90 mt-0.5" style={{ fontSize: 12 }}>Yuk lanjutkan misimu menjaga bumi hari ini!</div>
          <div className="mt-2 flex items-center gap-1.5 bg-white/25 rounded-full px-2.5 py-1 w-fit" style={{ fontSize: 11 }}>
            <Star size={11} className="fill-yellow-300 text-yellow-300" /> {user.xp.toLocaleString()} XP ✦ Lv. {user.level}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureList() {
  const { setTab } = useStore();
  // Daftar fitur ditampilkan satu per satu agar mudah dibaca anak SD.
  const items: { tab: TabId; t: string; d: string; e: string; bg: string; btn: string }[] = [
    { tab: "pojok", t: "Pojok Lingkungan", d: "Pengetahuan, kiat, quotes & pantun untuk peduli bumi", e: "🌿", bg: "bg-emerald-100", btn: "bg-emerald-500" },
    { tab: "asesmen", t: "Pretest & Posttest", d: "Asesmen karakter peduli lingkungan (20 soal sama)", e: "🧭", bg: "bg-sky-100", btn: "bg-sky-500" },
    { tab: "kuis", t: "Misi Kuis", d: "20 soal seru, dapatkan ⭐ dan XP!", e: "❓", bg: "bg-amber-100", btn: "bg-amber-500" },
    { tab: "diskusi", t: "Diskusi Kelas", d: "Forum tanya & berbagi ide bersama teman", e: "💬", bg: "bg-teal-100", btn: "bg-teal-500" },
    { tab: "proyek", t: "Misi Proyek Kelompok", d: "Bikin poster lingkungan tema sampah", e: "🎨", bg: "bg-orange-100", btn: "bg-orange-500" },
    { tab: "skor", t: "Papan Skor", d: "Lihat Hero Lingkungan & ekspresi teman-teman", e: "🏆", bg: "bg-rose-100", btn: "bg-rose-500" },
    { tab: "maskot", t: "Pengenalan Maskot", d: "Kenali Sowie, Pila & Piko sang pahlawan lingkungan", e: "🥦", bg: "bg-lime-100", btn: "bg-lime-500" },
    { tab: "balik", t: "Tim Pengembang & Pembimbing", d: "Profil Dosen Pembimbing & Peneliti WEBSWAP", e: "🎓", bg: "bg-purple-100", btn: "bg-purple-500" },
  ];
  return (
    <div className="space-y-3">
      <div className="text-emerald-900 px-1" style={{ fontSize: 13, fontWeight: 700 }}>📋 Fitur WEBSWAP</div>
      {items.map((c) => (
        <button key={c.t} onClick={() => setTab(c.tab)} className={`${c.bg} w-full rounded-2xl p-4 flex items-center gap-3 text-left border border-white shadow-sm active:scale-[0.98] transition-transform`}>
          <div className="text-3xl">{c.e}</div>
          <div className="flex-1">
            <div className="text-emerald-900" style={{ fontSize: 14, fontWeight: 700 }}>{c.t}</div>
            <div className="text-emerald-800/70" style={{ fontSize: 11 }}>{c.d}</div>
          </div>
          <div className={`${c.btn} text-white w-9 h-9 rounded-xl grid place-items-center shadow-[0_3px_0_rgba(0,0,0,0.15)]`}>
            <ChevronRight size={16} />
          </div>
        </button>
      ))}
    </div>
  );
}

function ProjectMini() {
  const { setTab, projectSteps, projectMembers } = useStore();
  const done = projectSteps.filter((s) => s.done).length;
  const progress = (done / projectSteps.length) * 100;
  return (
    <div className="rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-50 p-4 border border-white shadow-sm relative overflow-hidden">
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-amber-200/50" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 grid place-items-center text-white shadow" style={{ fontSize: 18 }}>🎨</div>
          <div className="flex-1">
            <div className="text-emerald-900" style={{ fontSize: 13, fontWeight: 700 }}>Poster Lingkungan</div>
            <div className="text-emerald-700/70" style={{ fontSize: 10 }}>Tema: Sampah · Tim Hijau ({projectMembers.length} anggota)</div>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-3">
          {projectMembers.map((m, i) => (
            <div key={i} className="w-8 h-8 rounded-xl bg-white grid place-items-center border-2 border-white shadow -ml-1 first:ml-0" style={{ fontSize: 16 }}>{m.avatar}</div>
          ))}
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-emerald-700" style={{ fontSize: 10, fontWeight: 600 }}>Progress {done}/{projectSteps.length} langkah</span>
            <span className="text-emerald-700" style={{ fontSize: 10, fontWeight: 700 }}>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-white rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-400 to-lime-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button onClick={() => setTab("proyek")} className="mt-3 w-full bg-amber-500 text-white rounded-xl py-2 shadow-[0_3px_0_rgba(0,0,0,0.15)] flex items-center justify-center gap-1" style={{ fontSize: 12, fontWeight: 600 }}>
          Buka Proyek <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
