import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bell, X, CheckCheck, Trash2, Sparkles } from "lucide-react";
import { useStore, NotifKind } from "../store";

const KIND_STYLE: Record<NotifKind, string> = {
  score: "bg-amber-50 border-amber-200",
  xp: "bg-emerald-50 border-emerald-200",
  badge: "bg-yellow-50 border-yellow-300",
  activity: "bg-sky-50 border-sky-200",
  social: "bg-teal-50 border-teal-200",
  project: "bg-orange-50 border-orange-200",
};

function timeAgo(d: string) {
  const ms = Date.now() - new Date(d).getTime();
  const s = Math.floor(ms / 1000);
  if (s < 5) return "baru saja";
  if (s < 60) return `${s} detik lalu`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} mnt lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  return `${Math.floor(h / 24)} hari lalu`;
}

export function NotificationBell({ size = "md" }: { size?: "sm" | "md" }) {
  const { notifications, markAllNotifRead, clearNotifs } = useStore();
  const [open, setOpen] = useState(false);
  const [, force] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const unread = notifications.filter((n) => !n.read).length;
  const latest = notifications.slice(0, 3).filter((n) => !n.read);

  // refresh "time ago" tiap 20 detik
  useEffect(() => {
    const t = setInterval(() => force((x) => x + 1), 20000);
    return () => clearInterval(t);
  }, []);

  // close on outside click
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const btnSize = size === "sm" ? "w-9 h-9" : "w-11 h-11";
  const iconSize = size === "sm" ? 16 : 18;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => {
          setOpen((o) => !o);
          if (!open) markAllNotifRead();
        }}
        className={`${btnSize} rounded-2xl bg-white border border-emerald-100 grid place-items-center shadow-sm relative`}
      >
        <Bell size={iconSize} className="text-emerald-700" />
        {unread > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white grid place-items-center border-2 border-white"
            style={{ fontSize: 10, fontWeight: 700 }}
          >
            {unread > 9 ? "9+" : unread}
          </motion.span>
        )}
      </button>

      {/* Live ticker (preview unread) */}
      <AnimatePresence>
        {!open && latest.length > 0 && (
          <motion.div
            key={latest[0].id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-0 top-full mt-1 bg-emerald-600 text-white rounded-full px-2 py-0.5 whitespace-nowrap shadow-md"
            style={{ fontSize: 10, fontWeight: 600 }}
          >
            <span className="mr-1">{latest[0].emoji}</span>
            {latest[0].title.length > 28 ? latest[0].title.slice(0, 27) + "…" : latest[0].title}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute right-0 top-full mt-2 w-[340px] max-w-[90vw] bg-white rounded-3xl border border-emerald-100 shadow-2xl z-50 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-emerald-500 to-lime-500 text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles size={16} />
                <span style={{ fontSize: 14, fontWeight: 700 }}>Notifikasi Live</span>
              </div>
              <button onClick={() => setOpen(false)} className="w-7 h-7 rounded-full bg-white/20 grid place-items-center">
                <X size={14} />
              </button>
            </div>

            <div className="px-4 py-2 flex items-center justify-between border-b border-emerald-100">
              <span className="text-emerald-700/80" style={{ fontSize: 11 }}>
                {notifications.length} aktivitas tercatat
              </span>
              <div className="flex items-center gap-2">
                <button onClick={markAllNotifRead} className="text-emerald-700 flex items-center gap-1" style={{ fontSize: 11 }}>
                  <CheckCheck size={12} /> Tandai dibaca
                </button>
                <button onClick={clearNotifs} className="text-rose-500 flex items-center gap-1" style={{ fontSize: 11 }}>
                  <Trash2 size={12} /> Hapus
                </button>
              </div>
            </div>

            <div className="max-h-[420px] overflow-y-auto p-3 space-y-2">
              {notifications.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-4xl mb-1">🔔</div>
                  <div className="text-emerald-700/70" style={{ fontSize: 12 }}>
                    Belum ada notifikasi. Yuk kerjakan kuis atau diskusi untuk dapat poin & lencana!
                  </div>
                </div>
              )}
              {notifications.map((n) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`rounded-2xl border p-3 flex items-start gap-3 ${KIND_STYLE[n.kind]}`}
                >
                  <div className="w-9 h-9 rounded-xl bg-white grid place-items-center shrink-0 shadow-sm" style={{ fontSize: 20 }}>
                    {n.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-emerald-900" style={{ fontSize: 13, fontWeight: 700 }}>
                      {n.title}
                    </div>
                    {n.detail && (
                      <div className="text-emerald-800/80 mt-0.5" style={{ fontSize: 11 }}>
                        {n.detail}
                      </div>
                    )}
                    <div className="text-emerald-700/60 mt-1" style={{ fontSize: 10 }}>
                      {timeAgo(n.date)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
