import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";

export type TabId =
  | "pojok"
  | "asesmen"
  | "zona"
  | "kuis"
  | "proyek"
  | "diskusi"
  | "skor"
  | "maskot"
  | "balik";

export type QuizType = "pretest" | "kuis" | "posttest";

export type Mood = "senang" | "sedih" | "marah" | "bingung" | "clueless";

export const MOODS: { id: Mood; emoji: string; label: string; color: string }[] = [
  { id: "senang", emoji: "😄", label: "Senang", color: "bg-emerald-100 text-emerald-700 border-emerald-300" },
  { id: "sedih", emoji: "😢", label: "Sedih", color: "bg-sky-100 text-sky-700 border-sky-300" },
  { id: "marah", emoji: "😡", label: "Marah", color: "bg-rose-100 text-rose-700 border-rose-300" },
  { id: "bingung", emoji: "😕", label: "Bingung", color: "bg-amber-100 text-amber-700 border-amber-300" },
  { id: "clueless", emoji: "🤔", label: "Clueless", color: "bg-purple-100 text-purple-700 border-purple-300" },
];

export type Player = { id: string; name: string; avatar: string; score: number };

export type QuizEntry = {
  id: string;
  name: string;
  nickname?: string;
  kelas?: string;
  quizType: QuizType;
  stars: number;
  total: number;
  date: string;
  mood?: Mood;
};

export type Student = {
  fullName: string;
  kelas: string;
  nickname: string;
  avatar?: string;
  registeredAt: string;
};

export type ProjectStep = { id: string; label: string; done: boolean };
export type ProjectMember = { name: string; avatar: string; role: string; color: string };

export type DiscussionReply = { id: string; author: string; avatar: string; text: string; date: string };
export type DiscussionThread = {
  id: string;
  author: string;
  avatar: string;
  title: string;
  text: string;
  date: string;
  likes: number;
  likedByMe?: boolean;
  tag?: string;
  replies: DiscussionReply[];
};

type Toast = { id: number; text: string; type: "success" | "info" };

export type NotifKind = "score" | "xp" | "badge" | "activity" | "social" | "project";
export type Notification = {
  id: string;
  kind: NotifKind;
  title: string;
  detail?: string;
  emoji: string;
  date: string;
  read?: boolean;
};

const NOTIF_KEY = "Notifikasi WEBSWAP Kelas V SDN MEKARBIRU";
const STUDENT_KEY = "Profil Siswa WEBSWAP";

const CLASS_KEY = "Leaderboard Kelas V SDN MEKARBIRU";
const DISCUSSION_KEY = "Diskusi Kelas V SDN MEKARBIRU";

type Store = {
  tab: TabId;
  setTab: (t: TabId) => void;

  user: { name: string; avatar: string; xp: number; level: number; streak: number; badges: string[]; trash: number };
  addXP: (amount: number, reason?: string) => void;
  addBadge: (b: string) => void;

  leaderboard: Player[];

  projectSteps: ProjectStep[];
  toggleStep: (id: string) => void;
  projectMembers: ProjectMember[];
  posterUploaded: boolean;
  uploadPoster: () => void;

  toasts: Toast[];
  pushToast: (text: string, type?: "success" | "info") => void;

  classLeaderboard: QuizEntry[];
  submitQuizScore: (input: { name: string; quizType: QuizType; stars: number; total: number; mood?: Mood }) => string;
  setEntryMood: (id: string, mood: Mood) => void;
  clearClassLeaderboard: () => void;

  threads: DiscussionThread[];
  addThread: (input: { author: string; avatar: string; title: string; text: string; tag?: string }) => void;
  addReply: (threadId: string, reply: { author: string; avatar: string; text: string }) => void;
  toggleLike: (threadId: string) => void;

  notifications: Notification[];
  pushNotif: (n: Omit<Notification, "id" | "date" | "read">) => void;
  markAllNotifRead: () => void;
  clearNotifs: () => void;

  student: Student | null;
  registerStudent: (input: { fullName: string; kelas: string; nickname: string }) => void;
  resetStudent: () => void;
  setAvatar: (avatar: string) => void;
};

const Ctx = createContext<Store | null>(null);

const SEED_THREADS: DiscussionThread[] = [
  {
    id: "t1",
    author: "Bu Ratna",
    avatar: "👩‍🏫",
    title: "Selamat datang di Diskusi WEBSWAP! 🌱",
    text: "Halo anak-anak! Yuk gunakan ruang ini untuk bertanya, berbagi ide poster, atau cerita pengalaman memilah sampah di rumah. Ingat sopan ya 💚",
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    likes: 5,
    tag: "Pengumuman",
    replies: [
      { id: "r1", author: "Aisyah", avatar: "🦊", text: "Siap Bu! Aku semangat banget 😄", date: new Date(Date.now() - 86400000).toISOString() },
      { id: "r2", author: "Bima", avatar: "🐼", text: "Bu, kalau sampah masker bekas masuk kategori apa ya?", date: new Date(Date.now() - 3600000 * 5).toISOString() },
    ],
  },
  {
    id: "t2",
    author: "Aisyah",
    avatar: "🦊",
    title: "Ide warna utama poster kita?",
    text: "Tim Hijau, aku usul warna dominannya hijau & kuning biar segar. Gimana menurut kalian?",
    date: new Date(Date.now() - 3600000 * 8).toISOString(),
    likes: 3,
    tag: "Proyek",
    replies: [
      { id: "r3", author: "Dito", avatar: "🐸", text: "Setuju! Tambah aksen biru muda buat air ya", date: new Date(Date.now() - 3600000 * 6).toISOString() },
    ],
  },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const existing = useContext(Ctx);
  if (existing) return <>{children}</>;
  return <StoreProviderInner>{children}</StoreProviderInner>;
}

function StoreProviderInner({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<TabId>("zona");
  const [user, setUser] = useState({
    name: "Kids",
    avatar: "🐰",
    xp: 2155,
    level: 7,
    streak: 7,
    badges: ["🌱", "♻️", "📚", "🔥"],
    trash: 84,
  });
  const [leaderboard, setLeaderboard] = useState<Player[]>([
    { id: "aisyah", name: "Aisyah", avatar: "🦊", score: 2480 },
    { id: "bima", name: "Bima", avatar: "🐼", score: 2310 },
    { id: "kids", name: "Kids (kamu)", avatar: "🐰", score: 2155 },
    { id: "dito", name: "Dito", avatar: "🐸", score: 1980 },
    { id: "sari", name: "Sari", avatar: "🐧", score: 1820 },
    { id: "rio", name: "Rio", avatar: "🐯", score: 1640 },
    { id: "nadia", name: "Nadia", avatar: "🦄", score: 1550 },
    { id: "fajar", name: "Fajar", avatar: "🐻", score: 1410 },
  ]);
  const [projectSteps, setProjectSteps] = useState<ProjectStep[]>([
    { id: "tema", label: "Tentukan tema sampah", done: true },
    { id: "riset", label: "Riset & kumpulkan data", done: true },
    { id: "sketsa", label: "Sketsa kasar poster", done: true },
    { id: "warna", label: "Pewarnaan & finishing", done: false },
    { id: "upload", label: "Unggah hasil akhir", done: false },
    { id: "presentasi", label: "Presentasi ke kelas", done: false },
  ]);
  const [posterUploaded, setPosterUploaded] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const [classLeaderboard, setClassLeaderboard] = useState<QuizEntry[]>(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(CLASS_KEY) : null;
      const parsed = raw ? (JSON.parse(raw) as QuizEntry[]) : [];
      return parsed.map((p) => ({ quizType: (p as any).quizType ?? "kuis", ...p }));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CLASS_KEY, JSON.stringify(classLeaderboard));
    } catch {}
  }, [classLeaderboard]);

  const [threads, setThreads] = useState<DiscussionThread[]>(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(DISCUSSION_KEY) : null;
      const parsed = raw ? (JSON.parse(raw) as DiscussionThread[]) : null;
      return parsed && parsed.length ? parsed : SEED_THREADS;
    } catch {
      return SEED_THREADS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DISCUSSION_KEY, JSON.stringify(threads));
    } catch {}
  }, [threads]);

  const projectMembers: ProjectMember[] = [
    { name: "Kids", avatar: "🐰", role: "Ketua", color: "from-yellow-300 to-orange-400" },
    { name: "Aisyah", avatar: "🦊", role: "Ilustrator", color: "from-orange-300 to-rose-400" },
    { name: "Bima", avatar: "🐼", role: "Penulis", color: "from-slate-200 to-slate-400" },
    { name: "Dito", avatar: "🐸", role: "Warna", color: "from-lime-300 to-emerald-500" },
    { name: "Sari", avatar: "🐧", role: "Riset", color: "from-sky-300 to-blue-500" },
  ];

  const [student, setStudent] = useState<Student | null>(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(STUDENT_KEY) : null;
      return raw ? (JSON.parse(raw) as Student) : null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    try {
      if (student) localStorage.setItem(STUDENT_KEY, JSON.stringify(student));
      else localStorage.removeItem(STUDENT_KEY);
    } catch {}
    if (student?.avatar) {
      setUser((u) => (u.avatar === student.avatar ? u : { ...u, avatar: student.avatar! }));
    }
  }, [student]);

  const setAvatar = useCallback((avatar: string) => {
    setUser((u) => ({ ...u, avatar }));
    setStudent((s) => (s ? { ...s, avatar } : s));
  }, []);

  const registerStudent = useCallback(
    ({ fullName, kelas, nickname }: { fullName: string; kelas: string; nickname: string }) => {
      const s: Student = {
        fullName: fullName.trim(),
        kelas: kelas.trim(),
        nickname: nickname.trim(),
        registeredAt: new Date().toISOString(),
      };
      setStudent(s);
      // Update demo user supaya header & banner pakai nama panggilan
      setUser((u) => ({ ...u, name: s.nickname }));
    },
    []
  );

  const resetStudent = useCallback(() => {
    setStudent(null);
  }, []);

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(NOTIF_KEY) : null;
      return raw ? (JSON.parse(raw) as Notification[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTIF_KEY, JSON.stringify(notifications.slice(0, 100)));
    } catch {}
  }, [notifications]);

  const pushNotif = useCallback((n: Omit<Notification, "id" | "date" | "read">) => {
    const item: Notification = {
      id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: new Date().toISOString(),
      read: false,
      ...n,
    };
    setNotifications((arr) => [item, ...arr].slice(0, 100));
  }, []);

  const markAllNotifRead = useCallback(() => {
    setNotifications((arr) => arr.map((n) => ({ ...n, read: true })));
  }, []);

  const clearNotifs = useCallback(() => {
    setNotifications([]);
  }, []);

  const pushToast = useCallback((text: string, type: "success" | "info" = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  const addXP = useCallback(
    (amount: number, reason?: string) => {
      setUser((u) => {
        const xp = u.xp + amount;
        const level = Math.max(1, Math.floor(xp / 350));
        return { ...u, xp, level };
      });
      setLeaderboard((lb) =>
        lb.map((p) => (p.id === "kids" ? { ...p, score: p.score + amount } : p)).sort((a, b) => b.score - a.score)
      );
      if (amount > 0) {
        pushToast(`+${amount} XP${reason ? ` · ${reason}` : ""}`);
        pushNotif({
          kind: "xp",
          emoji: "⚡",
          title: `+${amount} XP didapat!`,
          detail: reason ? `Dari: ${reason}. Lanjut semangat ya! 🔥` : "Lanjut semangat ya!",
        });
      }
    },
    [pushToast, pushNotif]
  );

  const addBadge = useCallback(
    (b: string) => {
      let added = false;
      setUser((u) => {
        if (u.badges.includes(b)) return u;
        added = true;
        return { ...u, badges: [...u.badges, b] };
      });
      if (added) {
        pushToast(`Lencana baru ${b}!`, "info");
        pushNotif({
          kind: "badge",
          emoji: b,
          title: `Lencana baru ${b}!`,
          detail: "Keren! Pajang kebanggaanmu di profil 💚",
        });
      }
    },
    [pushToast, pushNotif]
  );

  const toggleStep = useCallback(
    (id: string) => {
      let becameDone = false;
      setProjectSteps((s) =>
        s.map((step) => {
          if (step.id === id) {
            becameDone = !step.done;
            return { ...step, done: !step.done };
          }
          return step;
        })
      );
      if (becameDone) {
        addXP(20, "Langkah proyek selesai");
        pushNotif({ kind: "project", emoji: "✅", title: "Langkah proyek selesai!", detail: "Tim Hijau makin dekat ke garis finish 🎨" });
      }
    },
    [addXP, pushNotif]
  );

  const uploadPoster = useCallback(() => {
    setPosterUploaded(true);
    setProjectSteps((s) => s.map((st) => (st.id === "upload" ? { ...st, done: true } : st)));
    addXP(100, "Poster diunggah!");
    addBadge("🎨");
    pushNotif({ kind: "project", emoji: "🖼️", title: "Poster berhasil diunggah!", detail: "Hasil karya tim sudah masuk. Siap presentasi ke kelas 🎉" });
  }, [addXP, addBadge, pushNotif]);

  const submitQuizScore = useCallback(
    ({ name, quizType, stars, total, mood }: { name: string; quizType: QuizType; stars: number; total: number; mood?: Mood }) => {
      const entry: QuizEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: name.trim(),
        nickname: student?.nickname,
        kelas: student?.kelas,
        quizType,
        stars,
        total,
        date: new Date().toISOString(),
        mood,
      };
      setClassLeaderboard((arr) => [...arr, entry]);
      const labels: Record<QuizType, string> = { pretest: "Pretest", kuis: "Misi Kuis", posttest: "Posttest" };
      const emojis: Record<QuizType, string> = { pretest: "📝", kuis: "❓", posttest: "🎓" };
      pushToast(`Skor ${name} (${labels[quizType]}) tersimpan: ${stars}/${total} ⭐`, "success");
      const pct = Math.round((stars / total) * 100);
      const cheer = stars === total ? "SEMPURNA! 🏆" : stars >= 15 ? "Keren banget! ⭐" : stars >= 10 ? "Bagus, terus belajar! 💪" : "Tetap semangat ya! 🌱";
      pushNotif({
        kind: "score",
        emoji: emojis[quizType],
        title: `${labels[quizType]} selesai · ${stars}/${total} ⭐`,
        detail: `${name} mendapat ${stars} bintang (${pct}%). ${cheer}`,
      });
      return entry.id;
    },
    [pushToast, pushNotif, student]
  );

  const setEntryMood = useCallback((id: string, mood: Mood) => {
    setClassLeaderboard((arr) => arr.map((e) => (e.id === id ? { ...e, mood } : e)));
  }, []);

  const clearClassLeaderboard = useCallback(() => {
    setClassLeaderboard([]);
    pushToast("Leaderboard kelas dikosongkan", "info");
  }, [pushToast]);

  const addThread = useCallback(
    ({ author, avatar, title, text, tag }: { author: string; avatar: string; title: string; text: string; tag?: string }) => {
      const t: DiscussionThread = {
        id: `t-${Date.now()}`,
        author,
        avatar,
        title,
        text,
        tag,
        date: new Date().toISOString(),
        likes: 0,
        replies: [],
      };
      setThreads((arr) => [t, ...arr]);
      pushToast("Diskusi baru dibuat", "info");
      pushNotif({ kind: "social", emoji: "💬", title: `${author} memulai diskusi baru`, detail: title });
    },
    [pushToast, pushNotif]
  );

  const addReply = useCallback(
    (threadId: string, reply: { author: string; avatar: string; text: string }) => {
      let threadTitle = "";
      setThreads((arr) =>
        arr.map((t) => {
          if (t.id !== threadId) return t;
          threadTitle = t.title;
          return {
            ...t,
            replies: [
              ...t.replies,
              { id: `r-${Date.now()}`, ...reply, date: new Date().toISOString() },
            ],
          };
        })
      );
      pushNotif({ kind: "social", emoji: "↩️", title: `Balasan baru dari ${reply.author}`, detail: `Pada diskusi: ${threadTitle}` });
    },
    [pushNotif]
  );

  const toggleLike = useCallback((threadId: string) => {
    let liked = false;
    let threadTitle = "";
    setThreads((arr) =>
      arr.map((t) => {
        if (t.id !== threadId) return t;
        liked = !t.likedByMe;
        threadTitle = t.title;
        return { ...t, likes: t.likes + (t.likedByMe ? -1 : 1), likedByMe: !t.likedByMe };
      })
    );
    if (liked) pushNotif({ kind: "social", emoji: "❤️", title: "Kamu menyukai sebuah diskusi", detail: threadTitle });
  }, [pushNotif]);

  return (
    <Ctx.Provider
      value={{
        tab,
        setTab,
        user,
        addXP,
        addBadge,
        leaderboard,
        projectSteps,
        toggleStep,
        projectMembers,
        posterUploaded,
        uploadPoster,
        toasts,
        pushToast,
        classLeaderboard,
        submitQuizScore,
        setEntryMood,
        clearClassLeaderboard,
        threads,
        addThread,
        addReply,
        toggleLike,
        notifications,
        pushNotif,
        markAllNotifRead,
        clearNotifs,
        student,
        registerStudent,
        resetStudent,
        setAvatar,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
