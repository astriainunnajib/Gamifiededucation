import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { MessageCircle, Heart, Send, Plus, ArrowLeft, Pin, Tag } from "lucide-react";

const TAGS = ["Umum", "Tanya Bu Guru", "Proyek", "Game", "Pengumuman"];
const TAG_COLORS: Record<string, string> = {
  Umum: "bg-emerald-100 text-emerald-700",
  "Tanya Bu Guru": "bg-amber-100 text-amber-700",
  Proyek: "bg-sky-100 text-sky-700",
  Game: "bg-fuchsia-100 text-fuchsia-700",
  Pengumuman: "bg-rose-100 text-rose-700",
};

function timeAgo(d: string) {
  const ms = Date.now() - new Date(d).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 1) return "baru saja";
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  return `${Math.floor(h / 24)} hari lalu`;
}

export function Diskusi() {
  const { threads, addThread, addReply, toggleLike, user, pushToast } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [authorName, setAuthorName] = useState(user.name);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState<string>("Umum");
  const [reply, setReply] = useState("");
  const [filter, setFilter] = useState<string>("Semua");

  const open = openId ? threads.find((t) => t.id === openId) ?? null : null;

  function submitThread() {
    if (!title.trim() || !body.trim()) {
      pushToast("Judul dan isi diskusi wajib diisi", "info");
      return;
    }
    addThread({ author: authorName.trim() || "Anonim", avatar: user.avatar, title: title.trim(), text: body.trim(), tag });
    setTitle("");
    setBody("");
    setComposeOpen(false);
  }

  function submitReply() {
    if (!open || !reply.trim()) return;
    addReply(open.id, { author: authorName.trim() || "Anonim", avatar: user.avatar, text: reply.trim() });
    setReply("");
    pushToast("Balasan terkirim", "success");
  }

  // ——— DETAIL VIEW
  if (open) {
    const tagColor = open.tag ? TAG_COLORS[open.tag] ?? "bg-slate-100 text-slate-700" : "";
    return (
      <div className="rounded-3xl bg-white p-6 border border-emerald-100 shadow-sm">
        <button onClick={() => setOpenId(null)} className="flex items-center gap-1 text-emerald-700 mb-3" style={{ fontSize: 13 }}>
          <ArrowLeft size={14} /> Kembali ke daftar diskusi
        </button>

        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 grid place-items-center" style={{ fontSize: 24 }}>{open.avatar}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              {open.tag && (
                <span className={`${tagColor} rounded-full px-2 py-0.5 inline-flex items-center gap-1`} style={{ fontSize: 10, fontWeight: 700 }}>
                  <Tag size={10} /> {open.tag}
                </span>
              )}
              <span className="text-emerald-700/60" style={{ fontSize: 11 }}>{timeAgo(open.date)}</span>
            </div>
            <div className="text-emerald-900 mt-1" style={{ fontSize: 18, fontWeight: 700 }}>{open.title}</div>
            <div className="text-emerald-700" style={{ fontSize: 12 }}>oleh <b>{open.author}</b></div>
            <div className="mt-3 text-emerald-900 leading-relaxed bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100" style={{ fontSize: 14 }}>
              {open.text}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => toggleLike(open.id)}
                className={`flex items-center gap-1 rounded-full px-3 py-1.5 border ${open.likedByMe ? "bg-rose-500 text-white border-rose-600" : "bg-rose-50 text-rose-600 border-rose-200"}`}
                style={{ fontSize: 12, fontWeight: 600 }}
              >
                <Heart size={12} className={open.likedByMe ? "fill-white" : ""} /> {open.likes}
              </button>
              <span className="flex items-center gap-1 text-emerald-700/70" style={{ fontSize: 12 }}>
                <MessageCircle size={12} /> {open.replies.length} balasan
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="text-emerald-900 mb-3" style={{ fontSize: 14, fontWeight: 700 }}>💬 Balasan</div>
          <div className="space-y-3">
            {open.replies.length === 0 && (
              <div className="text-center py-6 text-emerald-700/60" style={{ fontSize: 12 }}>Belum ada balasan. Jadilah yang pertama!</div>
            )}
            {open.replies.map((r) => (
              <div key={r.id} className="flex items-start gap-2 bg-emerald-50/40 rounded-2xl p-3 border border-emerald-100">
                <div className="w-9 h-9 rounded-xl bg-white grid place-items-center" style={{ fontSize: 18 }}>{r.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-900" style={{ fontSize: 12, fontWeight: 700 }}>{r.author}</span>
                    <span className="text-emerald-700/60" style={{ fontSize: 10 }}>{timeAgo(r.date)}</span>
                  </div>
                  <div className="text-emerald-800 mt-0.5" style={{ fontSize: 13 }}>{r.text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <input
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Nama kamu"
                className="flex-1 bg-white rounded-xl px-3 py-2 outline-none border border-emerald-200"
                style={{ fontSize: 12 }}
              />
            </div>
            <div className="flex gap-2">
              <input
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitReply()}
                placeholder="Tulis balasanmu..."
                className="flex-1 bg-white rounded-xl px-3 py-2 outline-none border border-emerald-200 focus:border-emerald-400"
                style={{ fontSize: 13 }}
              />
              <button onClick={submitReply} className="bg-emerald-500 text-white rounded-xl px-4 grid place-items-center shadow-[0_3px_0_rgba(0,0,0,0.15)]">
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ——— LIST VIEW
  const filtered = filter === "Semua" ? threads : threads.filter((t) => t.tag === filter);

  return (
    <div className="rounded-3xl bg-white p-6 border border-emerald-100 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-emerald-900 flex items-center gap-2" style={{ fontSize: 20, fontWeight: 700 }}>
            <MessageCircle size={20} /> Diskusi Kelas
          </div>
          <div className="text-emerald-700/70" style={{ fontSize: 13 }}>Forum diskusi — Kelas V SDN MEKARBIRU. Tanya, diskusi, & berbagi ide!</div>
        </div>
        <button
          onClick={() => setComposeOpen((o) => !o)}
          className="bg-emerald-500 text-white rounded-2xl px-4 py-2 flex items-center gap-1 shadow-[0_4px_0_rgba(0,0,0,0.15)]"
          style={{ fontSize: 13, fontWeight: 600 }}
        >
          <Plus size={14} /> Diskusi Baru
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {["Semua", ...TAGS].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`rounded-full px-3 py-1 border transition-all ${filter === t ? "bg-emerald-500 text-white border-emerald-600" : "bg-white text-emerald-700 border-emerald-200"}`}
            style={{ fontSize: 11, fontWeight: 600 }}
          >
            {t}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {composeOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-4"
          >
            <div className="rounded-2xl bg-emerald-50/50 border border-emerald-200 p-4 space-y-2">
              <input
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Nama kamu"
                className="w-full bg-white rounded-xl px-3 py-2 outline-none border border-emerald-200"
                style={{ fontSize: 13 }}
              />
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Judul diskusi (contoh: Apa itu sampah B3?)"
                className="w-full bg-white rounded-xl px-3 py-2 outline-none border border-emerald-200 focus:border-emerald-400"
                style={{ fontSize: 13, fontWeight: 600 }}
              />
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Tulis isi diskusimu di sini..."
                rows={4}
                className="w-full bg-white rounded-xl px-3 py-2 outline-none border border-emerald-200 focus:border-emerald-400 resize-none"
                style={{ fontSize: 13 }}
              />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-emerald-700" style={{ fontSize: 11 }}>Kategori:</span>
                {TAGS.map((tt) => (
                  <button
                    key={tt}
                    onClick={() => setTag(tt)}
                    className={`rounded-full px-2.5 py-1 border ${tag === tt ? "bg-emerald-500 text-white border-emerald-600" : "bg-white text-emerald-700 border-emerald-200"}`}
                    style={{ fontSize: 10 }}
                  >
                    {tt}
                  </button>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button onClick={() => setComposeOpen(false)} className="bg-white border border-emerald-200 text-emerald-700 rounded-xl px-3 py-2" style={{ fontSize: 12 }}>Batal</button>
                <button onClick={submitThread} className="bg-emerald-500 text-white rounded-xl px-4 py-2 shadow-[0_3px_0_rgba(0,0,0,0.15)]" style={{ fontSize: 12, fontWeight: 600 }}>
                  Posting
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center py-10 text-emerald-700/60">
            <div className="text-4xl mb-2">💬</div>
            <div style={{ fontSize: 13 }}>Belum ada diskusi di kategori ini. Yuk mulai obrolan!</div>
          </div>
        )}
        {filtered.map((t) => {
          const tagColor = t.tag ? TAG_COLORS[t.tag] ?? "bg-slate-100 text-slate-700" : "";
          const isPinned = t.tag === "Pengumuman";
          return (
            <motion.button
              key={t.id}
              whileHover={{ y: -2 }}
              onClick={() => setOpenId(t.id)}
              className={`w-full text-left rounded-2xl p-4 border flex gap-3 transition-all ${
                isPinned ? "bg-rose-50/40 border-rose-200" : "bg-white border-emerald-100 hover:border-emerald-300"
              }`}
            >
              <div className="w-11 h-11 rounded-2xl bg-emerald-100 grid place-items-center shrink-0" style={{ fontSize: 22 }}>{t.avatar}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {isPinned && <Pin size={12} className="text-rose-500" />}
                  {t.tag && (
                    <span className={`${tagColor} rounded-full px-2 py-0.5`} style={{ fontSize: 10, fontWeight: 700 }}>{t.tag}</span>
                  )}
                  <span className="text-emerald-700/60" style={{ fontSize: 11 }}>{timeAgo(t.date)}</span>
                </div>
                <div className="text-emerald-900 mt-0.5 truncate" style={{ fontSize: 15, fontWeight: 700 }}>{t.title}</div>
                <div className="text-emerald-700/80 mt-0.5 line-clamp-2" style={{ fontSize: 12 }}>{t.text}</div>
                <div className="flex items-center gap-3 mt-2 text-emerald-700/70" style={{ fontSize: 11 }}>
                  <span className="inline-flex items-center gap-1"><Heart size={11} /> {t.likes}</span>
                  <span className="inline-flex items-center gap-1"><MessageCircle size={11} /> {t.replies.length}</span>
                  <span>oleh <b>{t.author}</b></span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
