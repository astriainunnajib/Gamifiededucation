import { useState } from "react";
import { useStore } from "../store";
import { Star, GraduationCap, Trophy, Lock, Pencil, Check } from "lucide-react";

const AVATAR_OPTIONS = ["🐰","🦊","🐼","🐸","🐧","🐯","🦄","🐻","🐨","🦁","🐶","🐱","🐹","🦝","🐵","🦉","🐢","🐝","🦋","🌱"];

export function ProfilCard({ compact = false }: { compact?: boolean }) {
  const { student, user, setAvatar, classLeaderboard, pushToast } = useStore();
  const [picking, setPicking] = useState(false);
  if (!student) return null;

  const myEntries = classLeaderboard.filter((e) => e.name.toLowerCase().trim() === student.fullName.toLowerCase().trim());
  const bestStars = myEntries.reduce((acc, e) => Math.max(acc, e.stars), 0);

  return (
    <div className={`rounded-3xl bg-gradient-to-br from-emerald-500 via-green-500 to-lime-500 text-white relative overflow-hidden shadow-lg shadow-emerald-300/40 ${compact ? "p-4" : "p-5"}`}>
      <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/15" />
      <div className="absolute bottom-2 right-3 text-6xl opacity-15">🌱</div>

      <div className="relative flex items-start gap-4">
        <button
          onClick={() => setPicking((v) => !v)}
          className={`relative rounded-2xl bg-white grid place-items-center shadow hover:scale-105 transition-transform ${compact ? "w-14 h-14" : "w-16 h-16"}`}
          style={{ fontSize: compact ? 30 : 36 }}
          title="Ganti avatar"
        >
          {user.avatar}
          <span className="absolute -bottom-1 -right-1 bg-emerald-700 text-white rounded-full w-5 h-5 grid place-items-center shadow border-2 border-white">
            <Pencil size={10} />
          </span>
        </button>
        <div className="flex-1 min-w-0">
          <div className="bg-white/25 rounded-full px-2 py-0.5 inline-flex items-center gap-1 backdrop-blur" style={{ fontSize: 10, fontWeight: 700 }}>
            <GraduationCap size={11} /> Kelas {student.kelas}
          </div>
          <div className="mt-1.5 truncate" style={{ fontSize: compact ? 18 : 22, fontWeight: 800, lineHeight: 1.15 }}>
            {student.nickname}
          </div>
          <div className="text-white/90 truncate flex items-center gap-1" style={{ fontSize: 11 }}>
            <Lock size={10} /> {student.fullName}
          </div>
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <span className="bg-white/25 rounded-full px-2.5 py-1 inline-flex items-center gap-1 backdrop-blur" style={{ fontSize: 11, fontWeight: 700 }}>
              <Star size={11} className="fill-yellow-300 text-yellow-300" /> {user.xp.toLocaleString()} XP · Lv.{user.level}
            </span>
            <span className="bg-white/25 rounded-full px-2.5 py-1 inline-flex items-center gap-1 backdrop-blur" style={{ fontSize: 11, fontWeight: 700 }}>
              <Trophy size={11} className="text-yellow-200" /> Skor terbaik: {bestStars}⭐
            </span>
          </div>
        </div>
      </div>

      {picking && (
        <div className="relative mt-3 bg-white/95 text-emerald-900 rounded-2xl p-3 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <div style={{ fontSize: 12, fontWeight: 700 }}>Pilih avatar barumu</div>
            <button onClick={() => setPicking(false)} className="text-emerald-700 bg-emerald-100 rounded-full px-2 py-0.5 inline-flex items-center gap-1" style={{ fontSize: 10, fontWeight: 700 }}>
              <Check size={11} /> Selesai
            </button>
          </div>
          <div className="grid grid-cols-10 gap-1.5">
            {AVATAR_OPTIONS.map((e) => (
              <button
                key={e}
                onClick={() => { setAvatar(e); pushToast(`Avatar diubah jadi ${e}`, "success"); }}
                className={`aspect-square rounded-lg grid place-items-center transition-all ${user.avatar === e ? "bg-emerald-500 ring-2 ring-emerald-700" : "bg-emerald-50 hover:bg-emerald-100"}`}
                style={{ fontSize: 20 }}
              >
                {e}
              </button>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1 text-emerald-700/80" style={{ fontSize: 10 }}>
            <Lock size={10} /> Nama & kelas tercatat permanen oleh sistem dan tidak bisa diubah.
          </div>
        </div>
      )}
    </div>
  );
}
