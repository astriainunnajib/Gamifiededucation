import { GraduationCap, BookOpen, Code2, Heart, ScrollText, User } from "lucide-react";

const PEMBIMBING = [
  {
    label: "Dosen Pembimbing I",
    name: "Dr. H. Dede Margo Irianto, M.Pd.",
    nip: "196201061986031004",
    initial: "DM",
    color: "from-emerald-500 to-green-700",
    role:
      "Mengarahkan dan membimbing penyusunan landasan teoretis, penguatan substansi pedagogik, serta tahapan metodologi penelitian Design and Development (D&D) guna memastikan media pembelajaran WEBSWAP memiliki nilai guna yang tepat sasaran bagi siswa sekolah dasar.",
  },
  {
    label: "Dosen Pembimbing II",
    name: "Mega Laeni, S.Pd., M.Si.",
    nip: "199512212024062001",
    initial: "ML",
    color: "from-sky-500 to-indigo-600",
    role:
      "Mengarahkan dan membimbing perancangan teknis antarmuka, efektivitas media pembelajaran interaktif, serta operasionalisasi sistem agar selaras dengan karakteristik belajar dan taraf perkembangan kognitif siswa sekolah dasar.",
  },
];

export function DiBalikWebswap() {
  return (
    <div className="space-y-5">
      {/* Header formal */}
      <div className="rounded-3xl bg-white border border-emerald-100 shadow-sm p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-amber-400 to-sky-500" />
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 grid place-items-center text-white shadow shrink-0">
            <ScrollText size={26} />
          </div>
          <div>
            <div className="text-emerald-900" style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>
              Tim Pengembang dan Pembimbing WEBSWAP
            </div>
            <div className="text-emerald-800/80 mt-1.5" style={{ fontSize: 13 }}>
              Informasi Representatif mengenai Dosen Pembimbing Skripsi dan Peneliti Pengembang
              Media Pembelajaran Interaktif.
            </div>
          </div>
        </div>
      </div>

      {/* SEKTOR ATAS — Dosen Pembimbing */}
      <div className="rounded-3xl bg-white border border-emerald-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap className="text-emerald-700" size={20} />
          <div className="text-emerald-900" style={{ fontSize: 16, fontWeight: 800 }}>
            Dosen Pembimbing Skripsi
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PEMBIMBING.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-emerald-100 bg-gradient-to-b from-white to-emerald-50/30 p-5"
            >
              <div className="text-emerald-700 mb-3 inline-block bg-emerald-50 border border-emerald-200 rounded-full px-3 py-0.5"
                style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.4 }}>
                {p.label.toUpperCase()}
              </div>

              {/* Pasfoto formal placeholder (3:4) */}
              <div className="mx-auto w-[150px] aspect-[3/4] rounded-xl border-2 border-dashed border-emerald-300 bg-white grid place-items-center mb-3 relative overflow-hidden">
                <div
                  className={`absolute inset-2 rounded-lg bg-gradient-to-br ${p.color} grid place-items-center text-white`}
                  style={{ fontSize: 38, fontWeight: 800, letterSpacing: 1 }}
                >
                  {p.initial}
                </div>
                <div className="absolute bottom-1 left-0 right-0 text-center text-emerald-700/70" style={{ fontSize: 9 }}>
                  Pasfoto Formal · 3×4
                </div>
              </div>

              <div className="text-center">
                <div className="text-emerald-900" style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.25 }}>
                  {p.name}
                </div>
                <div className="text-emerald-700/80 mt-0.5" style={{ fontSize: 11 }}>
                  NIP. {p.nip}
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-emerald-100">
                <div className="text-emerald-700 mb-1" style={{ fontSize: 11, fontWeight: 700 }}>
                  Peran Pembimbingan
                </div>
                <p className="text-emerald-900/90 text-justify leading-relaxed" style={{ fontSize: 12 }}>
                  {p.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SEKTOR BAWAH — Peneliti & Pengembang */}
      <div className="rounded-3xl bg-white border border-emerald-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="text-emerald-700" size={20} />
          <div className="text-emerald-900" style={{ fontSize: 16, fontWeight: 800 }}>
            Peneliti dan Pengembang Media
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Pasfoto */}
          <div className="md:col-span-1">
            <div className="mx-auto w-[170px] aspect-[3/4] rounded-xl border-2 border-dashed border-emerald-300 bg-white grid place-items-center relative overflow-hidden">
              <div
                className="absolute inset-2 rounded-lg bg-gradient-to-br from-amber-400 via-rose-400 to-fuchsia-500 grid place-items-center text-white"
                style={{ fontSize: 44, fontWeight: 800, letterSpacing: 1 }}
              >
                AN
              </div>
              <div className="absolute bottom-1 left-0 right-0 text-center text-emerald-700/70" style={{ fontSize: 9 }}>
                Pasfoto Formal/Semiformal · 3×4
              </div>
            </div>
            <div className="text-center mt-3">
              <div className="text-emerald-900" style={{ fontSize: 16, fontWeight: 800 }}>
                Astri Ainun Najib
              </div>
              <div className="text-emerald-700/80" style={{ fontSize: 11 }}>NIM. 2202125</div>
              <div className="mt-2 inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full px-3 py-1" style={{ fontSize: 10, fontWeight: 700 }}>
                💚 Sapaan Media: Kak Ainun
              </div>
            </div>
          </div>

          {/* Detail */}
          <div className="md:col-span-2 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3">
                <div className="text-emerald-700/80" style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.5 }}>
                  PROGRAM STUDI
                </div>
                <div className="text-emerald-900 mt-0.5" style={{ fontSize: 13, fontWeight: 700 }}>
                  Pendidikan Guru Sekolah Dasar (PGSD)
                </div>
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3">
                <div className="text-emerald-700/80" style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.5 }}>
                  INSTANSI
                </div>
                <div className="text-emerald-900 mt-0.5" style={{ fontSize: 13, fontWeight: 700 }}>
                  Universitas Pendidikan Indonesia
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-white p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={14} className="text-emerald-700" />
                <div className="text-emerald-900" style={{ fontSize: 12, fontWeight: 800 }}>
                  Deskripsi Pengembang
                </div>
              </div>
              <blockquote className="border-l-4 border-emerald-400 pl-3 text-emerald-900/90 text-justify italic leading-relaxed" style={{ fontSize: 12 }}>
                “Astri Ainun Najib adalah mahasiswa peneliti yang bertindak sebagai pengembang
                tunggal dalam merancang keseluruhan arsitektur media WEBSWAP. Seluruh aset visual,
                desain antarmuka pengguna (UI) dan pengalaman pengguna (UX), serta animasi
                pergerakan karakter dirancang secara mandiri untuk menghadirkan tata letak yang
                terstruktur, bersifat intuitif, dan mampu meningkatkan motivasi belajar siswa.
                <br />
                <br />
                Pembangunan sistem berbasis web ini diimplementasikan melalui pendekatan instruksi
                pemrograman dinamis (vibe coding). Seluruh struktur logika pemrograman, baik pada
                sisi presentasi (front-end) maupun sistem pengelolaan data (back-end), telah
                melalui tahapan kurasi, penyesuaian, dan evaluasi mendalam oleh peneliti guna
                menjamin stabilitas operasional media serta keberhasilan penyampaian materi
                pembelajaran.”
              </blockquote>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <Code2 size={14} className="text-emerald-700" />
                <div className="text-emerald-900" style={{ fontSize: 12, fontWeight: 800 }}>
                  Spesifikasi Teknis Pengembangan
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "React 18 + TypeScript",
                  "Tailwind CSS v4",
                  "Motion / Framer",
                  "Lucide Icons",
                  "Context API + localStorage",
                  "Vibe Coding Approach",
                ].map((s) => (
                  <span key={s} className="bg-white border border-emerald-200 text-emerald-700 rounded-full px-2.5 py-1" style={{ fontSize: 10, fontWeight: 600 }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ucapan Terima Kasih */}
      <div className="rounded-3xl bg-gradient-to-br from-rose-50 via-amber-50 to-emerald-50 border border-emerald-100 p-6 relative overflow-hidden">
        <div className="absolute top-3 right-4 text-5xl opacity-15">💐</div>
        <div className="flex items-center gap-2 mb-3 relative">
          <Heart className="text-rose-500" size={18} />
          <div className="text-emerald-900" style={{ fontSize: 15, fontWeight: 800 }}>
            Ucapan Terima Kasih
          </div>
        </div>
        <p className="text-emerald-900/90 text-justify leading-relaxed relative" style={{ fontSize: 13 }}>
          “Peneliti menyampaikan ucapan terima kasih yang sebesar-besarnya kepada{" "}
          <b>Dr. H. Dede Margo Irianto, M.Pd.</b> dan <b>Ibu Mega Laeni, S.Pd., M.Si.</b> atas
          segala arahan, kesabaran, dan bimbingan yang bernilai selama proses penyusunan skripsi
          serta pengembangan media ini. Apresiasi dan terima kasih pula ditujukan kepada seluruh
          pihak yang telah memberikan dukungan sehingga media edukasi WEBSWAP dapat terealisasi
          sebagai instrumen pembelajaran pemilahan sampah yang bermanfaat di sekolah dasar.”
        </p>
      </div>

      <div className="text-center text-emerald-700/60" style={{ fontSize: 11 }}>
        © 2026 WEBSWAP — Pengakuan Ilmiah & Atribusi Pengembang
      </div>
    </div>
  );
}
