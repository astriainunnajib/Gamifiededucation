import { useState } from "react";
import { Crown, Medal, Star, Trash2, Trophy } from "lucide-react";
import { useStore, MOODS, Mood, QuizType, QuizEntry } from "../../store";

const TYPE_TABS: { id: "all" | QuizType; label: string; emoji: string }[] = [
  { id: "all", label: "Semua", emoji: "🏆" },
  { id: "pretest", label: "Pretest", emoji: "📝" },
  { id: "kuis", label: "Misi Kuis", emoji: "❓" },
  { id: "posttest", label: "Posttest", emoji: "🎓" },
];

function moodObj(m?: Mood) {
  return m ? MOODS.find((x) => x.id === m) : undefined;
}

export function PapanSkor({ compact = false }: { compact?: boolean }) {
  const { classLeaderboard, clearClassLeaderboard } = useStore();
  const [filter, setFilter] = useState<"all" | QuizType>("all");

  // ——— HERO LINGKUNGAN: gabungan skor terbaik per anak dari semua misi
  type HeroRow = {
    name: string;
    nickname?: string;
    kelas?: string;
    perType: Record<QuizType, { stars: number; total: number; mood?: Mood } | undefined>;
    totalStars: number;
    totalPossible: number;
    completedMissions: number;
    latestMood?: Mood;
  };
  const heroMap = new Map<string, HeroRow>();
  const sortedByDate = [...classLeaderboard].sort((a, b) => +new Date(a.date) - +new Date(b.date));
  for (const e of sortedByDate) {
    const key = e.name.toLowerCase().trim();
    if (!heroMap.has(key)) {
      heroMap.set(key, {
        name: e.name,
        nickname: e.nickname,
        kelas: e.kelas,
        perType: { pretest: undefined, kuis: undefined, posttest: undefined },
        totalStars: 0,
        totalPossible: 0,
        completedMissions: 0,
        latestMood: undefined,
      });
    }
    const row = heroMap.get(key)!;
    if (e.nickname) row.nickname = e.nickname;
    if (e.kelas) row.kelas = e.kelas;
    const cur = row.perType[e.quizType];
    if (!cur || e.stars > cur.stars) {
      row.perType[e.quizType] = { stars: e.stars, total: e.total, mood: e.mood };
    }
    if (e.mood) row.latestMood = e.mood;
  }
  for (const row of heroMap.values()) {
    let s = 0, p = 0, c = 0;
    (Object.keys(row.perType) as QuizType[]).forEach((t) => {
      const v = row.perType[t];
      if (v) { s += v.stars; p += v.total; c += 1; }
    });
    row.totalStars = s;
    row.totalPossible = p;
    row.completedMissions = c;
  }
  const heroes = Array.from(heroMap.values()).sort((a, b) => {
    if (b.totalStars !== a.totalStars) return b.totalStars - a.totalStars;
    return b.completedMissions - a.completedMissions;
  });
  const topHeroes = compact ? heroes.slice(0, 3) : heroes.slice(0, 10);

  const filtered: QuizEntry[] = filter === "all" ? classLeaderboard : classLeaderboard.filter((e) => e.quizType === filter);

  // Lifetime: best score per name (within filter)
  const bestByName = new Map<string, { name: string; nickname?: string; kelas?: string; stars: number; total: number; attempts: number; latest: string; mood?: Mood; quizType: QuizType }>();
  for (const e of filtered) {
    const key = e.name.toLowerCase().trim();
    const cur = bestByName.get(key);
    if (!cur || e.stars > cur.stars) {
      bestByName.set(key, {
        name: e.name,
        nickname: e.nickname ?? cur?.nickname,
        kelas: e.kelas ?? cur?.kelas,
        stars: e.stars,
        total: e.total,
        attempts: (cur?.attempts ?? 0) + 1,
        latest: e.date,
        mood: e.mood,
        quizType: e.quizType,
      });
    } else {
      bestByName.set(key, { ...cur, attempts: cur.attempts + 1, nickname: e.nickname ?? cur.nickname, kelas: e.kelas ?? cur.kelas });
    }
  }
  const board = Array.from(bestByName.values()).sort((a, b) => b.stars - a.stars);
  const top = compact ? board.slice(0, 3) : board;

  // Mood summary across filtered entries (latest mood per name)
  const latestMoodByName = new Map<string, Mood>();
  for (const e of [...filtered].sort((a, b) => +new Date(a.date) - +new Date(b.date))) {
    if (e.mood) latestMoodByName.set(e.name.toLowerCase().trim(), e.mood);
  }
  const moodCounts: Record<Mood, number> = { senang: 0, sedih: 0, marah: 0, bingung: 0, clueless: 0 };
  latestMoodByName.forEach((m) => {
    moodCounts[m]++;
  });
  const totalMoods = Object.values(moodCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-4">
      {/* HERO LINGKUNGAN — gabungan semua misi */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-500 via-green-500 to-lime-500 p-5 text-white shadow-xl shadow-emerald-300/40 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/15" />
        <div className="absolute bottom-3 right-4 text-7xl opacity-20">🌱</div>
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-2xl bg-white/25 grid place-items-center backdrop-blur">
                <Crown size={22} className="text-yellow-200 fill-yellow-300" />
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>🏆 Hero Lingkungan</div>
                <div className="text-white/85" style={{ fontSize: 11 }}>
                  Pemenang keseluruhan — gabungan skor terbaik Pretest + Misi Kuis + Posttest
                </div>
              </div>
            </div>
            <span className="bg-white/25 rounded-full px-3 py-1 backdrop-blur" style={{ fontSize: 10, fontWeight: 700 }}>
              {heroes.length} peserta
            </span>
          </div>

          {topHeroes.length === 0 ? (
            <div className="text-center py-6 text-white/85" style={{ fontSize: 13 }}>
              Belum ada Hero Lingkungan. Yuk kerjakan misinya!
            </div>
          ) : (
            <div className="space-y-2">
              {topHeroes.map((h, i) => {
                const rank = i + 1;
                const m = moodObj(h.latestMood);
                const pct = h.totalPossible ? (h.totalStars / h.totalPossible) * 100 : 0;
                const rankStyle =
                  rank === 1 ? "bg-yellow-300 text-amber-900" :
                  rank === 2 ? "bg-slate-200 text-slate-800" :
                  rank === 3 ? "bg-orange-300 text-orange-900" :
                  "bg-white/30 text-white";
                return (
                  <div key={h.name} className={`rounded-2xl p-3 backdrop-blur ${rank === 1 ? "bg-white/30 border-2 border-yellow-200" : "bg-white/15"}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl grid place-items-center shadow ${rankStyle}`} style={{ fontSize: 14, fontWeight: 800 }}>
                        {rank === 1 ? <Crown size={18} /> : `#${rank}`}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div className="truncate" style={{ fontSize: 15, fontWeight: 800 }}>{h.name}</div>
                          {rank === 1 && (
                            <span className="bg-yellow-300 text-amber-900 rounded-full px-2 py-0.5" style={{ fontSize: 9, fontWeight: 800 }}>
                              👑 HERO LINGKUNGAN
                            </span>
                          )}
                        </div>
                        {h.nickname && (
                          <div className="text-white/85 italic truncate" style={{ fontSize: 11 }}>
                            “{h.nickname}”{h.kelas ? ` · Kelas ${h.kelas}` : ""}
                          </div>
                        )}
                        <div className="flex items-center gap-1.5 mt-1">
                          <div className="h-1.5 flex-1 bg-white/25 rounded-full overflow-hidden">
                            <div className="h-full bg-yellow-300 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-white/85" style={{ fontSize: 10 }}>{Math.round(pct)}%</span>
                        </div>
                        {!compact && (
                          <div className="flex items-center gap-2 mt-1.5 text-white/85" style={{ fontSize: 10 }}>
                            <span>📝 {h.perType.pretest ? `${h.perType.pretest.stars}/${h.perType.pretest.total}` : "—"}</span>
                            <span>·</span>
                            <span>❓ {h.perType.kuis ? `${h.perType.kuis.stars}/${h.perType.kuis.total}` : "—"}</span>
                            <span>·</span>
                            <span>🎓 {h.perType.posttest ? `${h.perType.posttest.stars}/${h.perType.posttest.total}` : "—"}</span>
                            <span>·</span>
                            <span>{h.completedMissions}/3 misi</span>
                          </div>
                        )}
                      </div>
                      {m && (
                        <div className="w-9 h-9 rounded-xl bg-white/25 grid place-items-center" title={`Perasaan: ${m.label}`}>
                          <span className="text-xl">{m.emoji}</span>
                        </div>
                      )}
                      <div className="bg-white/25 rounded-xl px-3 py-2 text-center backdrop-blur">
                        <div className="flex items-center gap-0.5 justify-center" style={{ fontSize: 18, fontWeight: 800 }}>
                          <Star size={14} className="fill-yellow-300 text-yellow-300" />
                          {h.totalStars}
                        </div>
                        <div className="text-white/80" style={{ fontSize: 9 }}>/ {h.totalPossible || 60}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Papan Skor per misi */}
      <div className="rounded-3xl bg-white p-6 border border-emerald-100 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 grid place-items-center">
            <Trophy size={18} className="text-white" />
          </div>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 16, fontWeight: 700 }}>Papan Skor Per Misi</div>
            <div className="text-emerald-700/70" style={{ fontSize: 11 }}>Leaderboard Kelas V SDN MEKARBIRU · lifetime</div>
          </div>
        </div>
        {!compact && classLeaderboard.length > 0 && (
          <button onClick={clearClassLeaderboard} className="text-rose-500 flex items-center gap-1 bg-rose-50 rounded-full px-2.5 py-1 border border-rose-200" style={{ fontSize: 11 }}>
            <Trash2 size={12} /> Reset
          </button>
        )}
      </div>

      {!compact && (
        <div className="flex gap-1 mb-3 mt-3 bg-emerald-50/60 rounded-2xl p-1 border border-emerald-100">
          {TYPE_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`flex-1 rounded-xl py-1.5 transition-all ${filter === t.id ? "bg-white text-emerald-700 shadow border border-emerald-200" : "text-emerald-700/60"}`}
              style={{ fontSize: 12, fontWeight: 600 }}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>
      )}

      {!compact && totalMoods > 0 && (
        <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-amber-50 border border-emerald-100 p-3 mb-3">
          <div className="text-emerald-900 mb-2" style={{ fontSize: 12, fontWeight: 700 }}>💭 Suasana Hati Siswa (untuk Pak/Bu Guru)</div>
          <div className="grid grid-cols-5 gap-2">
            {MOODS.map((m) => {
              const c = moodCounts[m.id];
              const pct = totalMoods ? (c / totalMoods) * 100 : 0;
              return (
                <div key={m.id} className={`rounded-xl border p-2 text-center ${m.color}`}>
                  <div className="text-2xl">{m.emoji}</div>
                  <div style={{ fontSize: 11, fontWeight: 700 }}>{c}</div>
                  <div style={{ fontSize: 9 }}>{m.label} · {Math.round(pct)}%</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {board.length === 0 ? (
        <div className="text-center py-10 text-emerald-700/70" style={{ fontSize: 13 }}>
          <div className="text-5xl mb-2">📋</div>
          Belum ada skor. Yuk kerjakan {filter === "all" ? "Pretest / Kuis / Posttest" : "kuis"} dulu!
        </div>
      ) : (
        <div className="space-y-2">
          {top.map((p, i) => {
            const rank = i + 1;
            const Icon = rank === 1 ? Crown : Medal;
            const colors = ["from-yellow-300 to-amber-500", "from-slate-200 to-slate-400", "from-orange-300 to-orange-500"];
            const pct = (p.stars / p.total) * 100;
            const m = moodObj(p.mood);
            return (
              <div key={p.name} className="flex items-center gap-3 rounded-2xl p-3 border bg-white border-emerald-100">
                <div className={`w-9 h-9 rounded-xl grid place-items-center text-white shadow ${rank <= 3 ? `bg-gradient-to-br ${colors[rank - 1]}` : "bg-emerald-100 text-emerald-700"}`}>
                  {rank <= 3 ? <Icon size={16} /> : <span style={{ fontSize: 12, fontWeight: 700 }}>#{rank}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-emerald-900 truncate" style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</div>
                  {p.nickname && (
                    <div className="text-emerald-600/80 italic truncate" style={{ fontSize: 11 }}>
                      “{p.nickname}”{p.kelas ? ` · Kelas ${p.kelas}` : ""}
                    </div>
                  )}
                  <div className="flex items-center gap-1 mt-0.5">
                    <div className="h-1.5 flex-1 bg-emerald-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-emerald-700/70" style={{ fontSize: 10 }}>{p.attempts}× · {p.quizType}</span>
                  </div>
                </div>
                {m ? (
                  <div title={`Perasaan: ${m.label}`} className={`w-9 h-9 rounded-xl grid place-items-center border ${m.color}`}>
                    <span className="text-xl">{m.emoji}</span>
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-xl grid place-items-center border border-slate-200 bg-slate-50 text-slate-400" title="Belum memilih ekspresi">
                    <span className="text-lg">—</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-amber-500" style={{ fontSize: 15, fontWeight: 700 }}>
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {p.stars}<span className="text-emerald-700/60" style={{ fontSize: 11 }}>/{p.total}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!compact && filtered.length > 0 && (
        <div className="mt-6">
          <div className="text-emerald-900 mb-2" style={{ fontSize: 13, fontWeight: 700 }}>📜 Riwayat Pengerjaan</div>
          <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
            {[...filtered].reverse().map((e) => {
              const m = moodObj(e.mood);
              return (
                <div key={e.id} className="flex items-center gap-2 bg-emerald-50/60 rounded-xl px-3 py-2">
                  <span className="bg-white rounded-full px-2 py-0.5 border border-emerald-200 text-emerald-700" style={{ fontSize: 9, fontWeight: 700 }}>
                    {e.quizType.toUpperCase()}
                  </span>
                  <span className="flex-1 text-emerald-900 truncate" style={{ fontSize: 12 }}>{e.name}</span>
                  {m && <span title={m.label}>{m.emoji}</span>}
                  <span className="text-emerald-700/70" style={{ fontSize: 10 }}>
                    {new Date(e.date).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                  </span>
                  <span className="flex items-center gap-0.5 text-amber-600" style={{ fontSize: 12, fontWeight: 700 }}>
                    <Star size={11} className="fill-amber-400 text-amber-400" /> {e.stars}/{e.total}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
