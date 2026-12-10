import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import Students from "../components/Students";
import Page from "../components/Page";
import { api } from "../lib/api";

const ease = [0.22, 1, 0.36, 1];

function Word({ children, i }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 + i * 0.09, ease }}
      >
        {children}&nbsp;
      </motion.span>
    </span>
  );
}

function Hero() {
  const l1 = ["Kenali", "Pikiran,"],
    l2 = ["Rawat", "Ketenangan."];
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-36">
      <motion.div
        className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-200/70 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />
      <motion.div
        className="absolute -right-24 top-40 h-[28rem] w-[28rem] rounded-full bg-brand-300/50 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-wide text-brand-700"
          >
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] text-white">
              BARU
            </span>{" "}
            Skrining Kesehatan Mental untuk remaja 11–18 tahun
          </motion.span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-7xl">
            <div>
              {l1.map((w, i) => (
                <Word key={w} i={i}>
                  {w}
                </Word>
              ))}
            </div>
            <div className="text-brand-600">
              {l2.map((w, i) => (
                <Word key={w} i={i + 2}>
                  {w}
                </Word>
              ))}
            </div>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-brand-800/80"
          >
            Kenali kekuatan dan kesulitan emosi serta perilaku Anda dalam
            sekitar 10 menit. Hasil langsung tampil dan data Anda dijaga
            kerahasiaannya.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link
              to="/tes"
              className="group rounded-full bg-brand-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-700/25 transition hover:-translate-y-0.5 hover:bg-brand-600"
            >
              Mulai Tes{" "}
              <span className="inline-block transition group-hover:translate-x-1">
                →
              </span>
            </Link>
            <button
              onClick={() =>
                document
                  .getElementById("alur")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full border border-brand-300 bg-white/70 px-7 py-3.5 font-semibold text-brand-800 transition hover:bg-white"
            >
              Lihat Alur
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-brand-100 to-brand-300/60" />
          <Students />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -left-4 top-10 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-brand-900/10"
          >
            <p className="text-2xl font-extrabold text-brand-700">25</p>
            <p className="text-xs text-brand-800/70">Pernyataan singkat</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -right-4 bottom-12 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-brand-900/10"
          >
            <p className="text-2xl font-extrabold text-brand-700">~10 mnt</p>
            <p className="text-xs text-brand-800/70">Hasil instan</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function About({ stats }) {
  const items = [
    { n: stats?.totalResponden ?? 0, l: "Responden" },
    { n: 5, l: "Aspek diukur" },
    { n: 3, l: "Tingkat hasil" },
  ];
  return (
    <section id="tentang" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-sm font-bold tracking-widest text-brand-500">
            TENTANG KAMI
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            Langkah kecil untuk memahami diri.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="leading-relaxed text-brand-800/80">
            Skrining dilakukan untuk memberi gambaran awal kekuatan dan
            kesulitan emosi serta perilaku remaja. Hasilnya bukan diagnosis.
          </p>
          <p className="mt-4 leading-relaxed text-brand-800/80">
            Jika hasil mencapai borderline atau abnormal, kami menganjurkan Anda
            berkonsultasi dengan psikolog atau tenaga kesehatan.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {items.map((s) => (
              <div
                key={s.l}
                className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-100"
              >
                <p className="text-3xl font-extrabold text-brand-700">
                  <Counter
                    to={s.n}
                    suffix={s.l === "Responden" && s.n > 0 ? "+" : ""}
                  />
                </p>
                <p className="mt-1 text-xs text-brand-800/70">{s.l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    no: "01",
    t: "Gejala Emosional",
    d: "Melihat kecenderungan rasa cemas, sedih, takut, dan keluhan fisik yang berkaitan dengan emosi.",
  },
  {
    no: "02",
    t: "Masalah Perilaku",
    d: "Melihat kecenderungan marah, berkonflik, dan kesulitan mengikuti aturan.",
  },
  {
    no: "03",
    t: "Hiperaktivitas",
    d: "Melihat kesulitan memusatkan perhatian dan mengendalikan dorongan atau gerak.",
  },
  {
    no: "04",
    t: "Teman Sebaya",
    d: "Melihat kualitas hubungan dengan teman dan kecenderungan menyendiri atau dirundung.",
  },
  {
    no: "05",
    t: "Perilaku Prososial",
    d: "Melihat kekuatan Anda dalam peduli, berbagi, dan membantu orang lain.",
  },
];

function Services() {
  return (
    <section id="layanan" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex items-end justify-between">
          <div>
            <p className="text-sm font-bold tracking-widest text-brand-500">
              YANG DIUKUR
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
              Lima aspek, satu skrining.
            </h2>
          </div>
          <Link
            to="/tes"
            className="hidden rounded-full border border-brand-300 px-5 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50 md:block"
          >
            Mulai tes
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group h-full rounded-[2rem] bg-brand-50 p-8 ring-1 ring-brand-100 transition-colors hover:bg-brand-100"
              >
                <p className="text-sm font-bold text-brand-400">No. {s.no}</p>
                <h3 className="mt-16 text-2xl font-extrabold">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-800/80">
                  {s.d}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY = [
  {
    t: "Instrumen terstandar",
    d: "Kuesioner skrining perilaku dan emosi remaja sudah terstandar dipakai luas di berbagai negara.",
  },
  {
    t: "Hasil langsung",
    d: "Skor, diagram, dan rekomendasi dihitung otomatis dan bisa diunduh sebagai PDF.",
  },
  {
    t: "Data dijaga",
    d: "Data pribadi tidak ditampilkan kepada pengguna lain atau publik.",
  },
];

function Why() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="text-sm font-bold tracking-widest text-brand-500">
          MENGAPA KAMI
        </p>
        <h2 className="mt-3 max-w-xl text-4xl font-extrabold tracking-tight md:text-5xl">
          Sederhana, cepat, dan menenangkan.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {WHY.map((w, i) => (
          <Reveal key={w.t} delay={i * 0.1}>
            <div className="h-full rounded-[2rem] bg-gradient-to-b from-white to-brand-50 p-8 ring-1 ring-brand-100">
              <p className="text-5xl font-extrabold text-brand-200">0{i + 1}</p>
              <h3 className="mt-6 text-lg font-bold">{w.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-800/80">
                {w.d}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  {
    tab: "Persetujuan",
    t: "Baca dan setujui",
    d: "Baca informasi, lalu berikan persetujuan penggunaan data dan keikutsertaan sukarela.",
  },
  {
    tab: "Data diri",
    t: "Isi identitas",
    d: "Isi nama, usia, kontak, jenjang studi, wilayah, dan alamat.",
  },
  {
    tab: "Jawab",
    t: "Jawab 25 pernyataan",
    d: "Pilih jawaban yang paling sesuai dengan kondisi Anda selama 1 minggu terakhir. Tidak ada jawaban benar atau salah.",
  },
  {
    tab: "Hasil",
    t: "Lihat hasil dan unduh PDF",
    d: "Lihat diagram skor dan rekomendasi, lalu unduh hasilnya sebagai PDF.",
  },
];

function Flow() {
  const [i, setI] = useState(0);
  return (
    <section id="alur" className="scroll-mt-24 bg-brand-900 py-24 text-white">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="text-center">
          <p className="text-sm font-bold tracking-widest text-brand-400">
            ALUR TES
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            Empat langkah mudah.
          </h2>
        </Reveal>
        <div className="mx-auto mt-10 flex w-fit rounded-full bg-white/10 p-1">
          {STEPS.map((s, k) => (
            <button
              key={s.tab}
              onClick={() => setI(k)}
              className="relative rounded-full px-6 py-2 text-sm font-semibold"
            >
              {i === k && (
                <motion.span
                  layoutId="tab"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span
                className={`relative ${
                  i === k ? "text-brand-900" : "text-brand-200"
                }`}
              >
                {s.tab}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-8 min-h-48 rounded-[2rem] bg-white/5 p-10 ring-1 ring-white/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-6xl font-extrabold text-brand-400">0{i + 1}</p>
              <h3 className="mt-4 text-2xl font-bold">{STEPS[i].t}</h3>
              <p className="mt-2 max-w-lg text-brand-200">{STEPS[i].d}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Stories({ stats }) {
  if (!stats) return null;
  const comments = stats.comments || [];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="text-sm font-bold tracking-widest text-brand-500">
          CERITA PENGGUNA
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
          Apa kata mereka.
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-brand-100">
          <p className="text-4xl font-extrabold text-brand-700">
            <Counter to={stats.avgRating || 0} decimals={1} />
            <span className="text-lg text-brand-400">/10</span>
          </p>
          <p className="mt-1 text-sm text-brand-800/70">Rata-rata penilaian</p>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-brand-100">
          <p className="text-4xl font-extrabold text-brand-700">
            <Counter to={stats.totalResponden || 0} />
          </p>
          <p className="mt-1 text-sm text-brand-800/70">Total responden</p>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-brand-100">
          <p className="text-4xl font-extrabold text-brand-700">
            <Counter to={stats.totalRating || 0} />
          </p>
          <p className="mt-1 text-sm text-brand-800/70">Penilaian masuk</p>
        </div>
      </div>
      {comments.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {comments.map((c, k) => (
            <Reveal key={k} delay={k * 0.08}>
              <figure className="h-full rounded-[2rem] bg-brand-50 p-7 ring-1 ring-brand-100">
                <p className="text-sm font-bold text-brand-600">
                  ★ {c.rating}/10
                </p>
                <blockquote className="mt-3 text-sm leading-relaxed text-brand-800">
                  “{c.komentar}”
                </blockquote>
                <figcaption className="mt-4 text-xs text-brand-800/60">
                  Pengguna anonim
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

const FAQ = [
  // [
  //   "Apa itu SDQ?",
  //   "Strengths and Difficulties Questionnaire (SDQ) adalah kuesioner singkat untuk melihat kekuatan dan kesulitan emosi serta perilaku anak dan remaja.",
  // ],
  [
    "Apakah hasil ini sebuah diagnosis?",
    "Bukan. Ini hanya skrining awal. Penilaian lebih lanjut dilakukan oleh psikolog atau tenaga kesehatan.",
  ],
  [
    "Siapa yang bisa mengikuti?",
    "Remaja usia 11–18 tahun jenjang SMP dan SMA di Sulawesi Tengah.",
  ],
  [
    "Bagaimana data saya dilindungi?",
    "Data pribadi tidak ditampilkan kepada pengguna lain atau publik. Halaman hasil hanya bisa dibuka dengan tautan unik milik Anda.",
  ],
  [
    "Bagaimana jika hasil saya borderline atau abnormal?",
    "Hubungi tenaga profesional. Kontak kami tersedia di halaman hasil.",
  ],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24">
      <Reveal className="text-center">
        <p className="text-sm font-bold tracking-widest text-brand-500">FAQ</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
          Pertanyaan umum.
        </h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        {FAQ.map(([q, a], k) => (
          <Reveal key={q} delay={k * 0.05} y={16}>
            <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-brand-100">
              <button
                onClick={() => setOpen(open === k ? -1 : k)}
                className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left font-semibold"
              >
                {q}
                <motion.span
                  animate={{ rotate: open === k ? 45 : 0 }}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-100 text-xl text-brand-700"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === k && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <p className="px-7 pb-6 text-sm leading-relaxed text-brand-800/80">
                      {a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-16 text-center text-white md:py-20">
          <motion.div
            className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-brand-400/30 blur-2xl"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <p className="relative text-sm font-bold tracking-widest text-brand-300">
            MULAI HARI INI
          </p>
          <h2 className="relative mx-auto mt-3 max-w-2xl text-4xl font-extrabold tracking-tight md:text-5xl">
            Siap mengenali kondisi Anda?
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-brand-200">
            Gratis, cepat, dan rahasia. Cukup luangkan sekitar 10 menit.
          </p>
          <Link
            to="/tes"
            className="relative mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-bold text-brand-800 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Mulai Tes Sekarang
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    api
      .stats()
      .then(setStats)
      .catch(() => {});
  }, []);
  return (
    <Page>
      <Hero />
      <About stats={stats} />
      <Services />
      <Why />
      <Flow />
      <Stories stats={stats} />
      <Faq />
      <Cta />
    </Page>
  );
}
