import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Page from "../components/Page";
import ScaleBar from "../components/ScaleBar";
import Kontak from "../components/Kontak";
import { api } from "../lib/api";
import { SCALES, CAT_COLOR } from "../lib/sdq";
import { HEADLINE, CARD_MSG, REK } from "../lib/rekomendasi";
import { downloadPdf } from "../lib/pdf";

function Catatan({ id }) {
  const [v, setV] = useState({ fisik: "", mengganggu: "" });
  const [state, setState] = useState("idle");
  const box =
    "w-full resize-none rounded-2xl border border-brand-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-200/60";
  async function send() {
    setState("loading");
    try {
      await api.note({ respondenId: id, ...v });
      setState("done");
    } catch {
      setState("error");
    }
  }
  if (state === "done")
    return (
      <p className="rounded-2xl bg-brand-100 p-5 text-sm font-medium text-brand-900">
        Terima kasih, catatan Anda sudah kami terima.
      </p>
    );
  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1.5 block text-sm font-semibold">
          Apakah Anda mengalami gejala atau gangguan fisik akhir-akhir ini?
        </label>
        <textarea
          rows={2}
          maxLength={500}
          className={box}
          value={v.fisik}
          onChange={(e) => setV({ ...v, fisik: e.target.value })}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold">
          Adakah hal yang mengganggu Anda akhir-akhir ini?
        </label>
        <textarea
          rows={2}
          maxLength={500}
          className={box}
          value={v.mengganggu}
          onChange={(e) => setV({ ...v, mengganggu: e.target.value })}
        />
      </div>
      {state === "error" && (
        <p className="text-sm text-red-700">Gagal mengirim, coba lagi.</p>
      )}
      <button
        disabled={
          (!v.fisik.trim() && !v.mengganggu.trim()) || state === "loading"
        }
        onClick={send}
        className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
      >
        {state === "loading" ? "Mengirim…" : "Kirim catatan"}
      </button>
    </div>
  );
}

export default function Hasil() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api
      .result(id)
      .then(setData)
      .catch((e) => setError(e.message));
  }, [id]);

  const tot = data?.results.total.category;
  return (
    <Page className="mx-auto min-h-screen max-w-3xl px-6 pb-16 pt-32">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
        Hasil Skrining
      </h1>
      {error && (
        <p className="mt-8 rounded-2xl bg-red-50 px-5 py-4 text-red-700">
          {error}
        </p>
      )}
      {!data && !error && <p className="mt-10 text-brand-700">Memuat hasil…</p>}
      {data && (
        <>
          <p className="mt-2 text-brand-800/70">
            {data.nama} ·{" "}
            {new Date(data.tanggal).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
          <p className="mt-6 text-xs leading-relaxed text-red-700/90 rounded-[1.5rem] bg-red-50 p-4 shadow-xl shadow-brand-900/5 ring-1 ring-red-300 md:p-6">
            Hasil ini merupakan gambaran awal, bukan diagnosis final. Jika Anda
            merasa tidak aman, segera hubungi layanan darurat 112 atau orang
            dewasa tepercaya.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-[2rem] p-7"
            style={{
              background: CAT_COLOR[tot] + "22",
              border: `2px solid ${CAT_COLOR[tot]}`,
            }}
          >
            <h2
              className="text-2xl font-extrabold"
              style={{ color: CAT_COLOR[tot] }}
            >
              {HEADLINE[tot].title}
            </h2>

            <p className="mt-2 font-medium text-ink">{HEADLINE[tot].text}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem]"
          >
            <button
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await downloadPdf(data);
                } finally {
                  setBusy(false);
                }
              }}
              className="rounded-full bg-brand-700 px-7 py-3.5 mt-3 font-semibold text-white hover:bg-brand-600 disabled:opacity-50 mr-2"
            >
              {busy ? "Menyiapkan…" : "Unduh PDF"}
            </button>
            <Link
              to={`/rating/${id}`}
              className="rounded-full text-center border border-brand-300 px-7 py-3.5 font-semibold text-brand-800 hover:bg-white"
            >
              Beri penilaian
            </Link>
          </motion.div>

          <section className="mt-6 rounded-[2rem] bg-white p-7 ring-1 ring-brand-100">
            <h2 className="text-xl font-extrabold">Diagram skor</h2>
            <div className="mt-2 flex flex-wrap gap-4 text-xs">
              {Object.entries(CAT_COLOR).map(([k, c]) => (
                <span key={k} className="flex items-center gap-1.5">
                  <i
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: c }}
                  />
                  {k}
                </span>
              ))}
            </div>

            <div className="mt-4 space-y-5">
              {SCALES.map((s, i) => {
                const r = data.results[s.key];
                return (
                  <div key={s.key}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-bold">{s.label}</span>
                      <span
                        className="font-semibold"
                        style={{ color: CAT_COLOR[r.category] }}
                      >
                        {r.category} · skor {r.score}/{s.max}
                      </span>
                    </div>
                    <ScaleBar scale={s} score={r.score} delay={i * 0.08} />
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-6 space-y-4">
            <h2 className="text-xl font-extrabold">Rekomendasi</h2>
            {SCALES.map((s) => {
              const c = data.results[s.key].category;
              return (
                <div
                  key={s.key}
                  className="rounded-[2rem] bg-white p-6 ring-1 ring-brand-100"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold">{s.label}</h3>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-bold text-white"
                      style={{ background: CAT_COLOR[c] }}
                    >
                      {c}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-sm font-semibold"
                    style={{ color: CAT_COLOR[c] }}
                  >
                    {CARD_MSG[c]}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-brand-800/90">
                    {REK[s.key][c].map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>

          <section className="mt-6 rounded-[2rem] bg-brand-50 p-7 ring-1 ring-brand-100">
            <h2 className="text-xl font-extrabold">
              Ada yang ingin Anda ceritakan?{" "}
              <span className="text-sm font-medium text-brand-800/60">
                (opsional)
              </span>
            </h2>
            <div className="mt-4">
              <Catatan id={id} />
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-xl font-extrabold">Langkah selanjutnya</h2>
            <p className="mb-4 mt-1 text-sm text-brand-800/70">
              Hubungi kami untuk konsultasi atau pendampingan.
            </p>
            <Kontak />
          </section>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await downloadPdf(data);
                } finally {
                  setBusy(false);
                }
              }}
              className="rounded-full bg-brand-700 px-7 py-3.5 font-semibold text-white hover:bg-brand-600 disabled:opacity-50"
            >
              {busy ? "Menyiapkan…" : "Unduh PDF"}
            </button>
            <Link
              to={`/rating/${id}`}
              className="rounded-full text-center border border-brand-300 px-7 py-3.5 font-semibold text-brand-800 hover:bg-white"
            >
              Beri penilaian
            </Link>
          </div>
        </>
      )}
    </Page>
  );
}
