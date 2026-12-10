import { Fragment, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Page from "../components/Page";
import { api } from "../lib/api";
import { SCALES, CAT_COLOR } from "../lib/sdq";

const get = () => {
  try {
    return sessionStorage.getItem("adm") || "";
  } catch {
    return "";
  }
};
const put = (t) => {
  try {
    t ? sessionStorage.setItem("adm", t) : sessionStorage.removeItem("adm");
  } catch {}
};

function csv(rows) {
  const keys = SCALES.map((s) => s.key);
  const head = [
    "id",
    "waktu",
    "nama",
    "gender",
    "usia",
    "no_hp",
    "jenjang",
    "wilayah",
    "alamat",
    ...keys.flatMap((k) => [k, k + "_kategori"]),
    "catatan_fisik",
    "catatan_mengganggu",
  ];
  const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const lines = rows.map((r) =>
    [
      r.id,
      r.createdAt,
      r.nama,
      r.gender,
      r.usia,
      r.noHp,
      r.jenjang,
      r.wilayah,
      r.alamat,
      ...keys.flatMap((k) => [r.results[k].score, r.results[k].category]),
      r.catatan?.fisik,
      r.catatan?.mengganggu,
    ]
      .map(q)
      .join(",")
  );
  const blob = new Blob([[head.join(","), ...lines].join("\n")], {
    type: "text/csv",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "responden.csv";
  a.click();
}

// [1, '…', 4, 5, 6, '…', 20]
function pageList(cur, total) {
  const keep = [...new Set([1, total, cur - 1, cur, cur + 1])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  const out = [];
  keep.forEach((p, i) => {
    if (i && p - keep[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

function Pagination({ page, pages, onPage, total, size, onSize }) {
  const from = total ? (page - 1) * size + 1 : 0;
  const to = Math.min(page * size, total);
  const btn =
    "grid h-9 min-w-9 place-items-center rounded-full px-3 text-sm font-semibold transition";
  return (
    <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <div className="flex items-center gap-3 text-xs text-brand-800/70">
        <span>
          {from}–{to} dari {total}
        </span>
        <select
          value={size}
          onChange={(e) => onSize(Number(e.target.value))}
          className="rounded-full border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-800 outline-none"
        >
          {[10, 25, 50].map((n) => (
            <option key={n} value={n}>
              {n} / halaman
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1">
        <button
          disabled={page === 1}
          onClick={() => onPage(page - 1)}
          className={`${btn} text-brand-800 enabled:hover:bg-brand-100 disabled:opacity-30`}
          aria-label="Sebelumnya"
        >
          ←
        </button>
        {pageList(page, pages).map((p, i) =>
          p === "…" ? (
            <span key={"e" + i} className="px-1 text-brand-800/50">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPage(p)}
              className={`${btn} ${
                p === page
                  ? "bg-brand-700 text-white"
                  : "text-brand-800 hover:bg-brand-100"
              }`}
            >
              {p}
            </button>
          )
        )}
        <button
          disabled={page === pages}
          onClick={() => onPage(page + 1)}
          className={`${btn} text-brand-800 enabled:hover:bg-brand-100 disabled:opacity-30`}
          aria-label="Berikutnya"
        >
          →
        </button>
      </div>
    </div>
  );
}

const Chip = ({ r, label }) => (
  <span
    className="whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold text-white"
    style={{ background: CAT_COLOR[r.category] }}
  >
    {label ? label + ": " : ""}
    {r.score} · {r.category}
  </span>
);

function Detail({ r }) {
  return (
    <div className="space-y-3 text-sm">
      <p>
        <b>Alamat:</b> {r.alamat}
      </p>
      <div className="flex flex-wrap gap-2">
        {SCALES.map((s) => (
          <Chip key={s.key} r={r.results[s.key]} label={s.label} />
        ))}
      </div>
      {r.catatan ? (
        <div className="rounded-2xl bg-brand-50 p-3">
          <p>
            <b>Gejala fisik:</b> {r.catatan.fisik || "-"}
          </p>
          <p className="mt-1">
            <b>Hal yang mengganggu:</b> {r.catatan.mengganggu || "-"}
          </p>
        </div>
      ) : (
        <p className="text-xs text-brand-800/50">Tidak ada catatan tambahan.</p>
      )}
    </div>
  );
}

const COLS = [
  ["createdAt", "Waktu"],
  ["nama", "Nama"],
  ["gender", "L/P"],
  ["usia", "Usia"],
  ["jenjang", "Jenjang"],
  ["wilayah", "Wilayah"],
  ["noHp", "No. HP"],
  ["total", "Total"],
];
const EMPTY = {
  jenjang: "",
  wilayah: "",
  gender: "",
  usiaMin: "",
  usiaMax: "",
  dari: "",
  sampai: "",
};
const inp =
  "w-full rounded-xl border border-brand-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200/60";

const sortVal = (r, k) =>
  k === "createdAt"
    ? new Date(r.createdAt).getTime()
    : k === "total"
    ? r.results.total.score
    : r[k];
const cmp = (a, b) =>
  typeof a === "number" && typeof b === "number"
    ? a - b
    : String(a ?? "").localeCompare(String(b ?? ""), "id", { numeric: true });

export default function Admin() {
  const [token, setToken] = useState(get());
  const [pw, setPw] = useState("");
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [open, setOpen] = useState("");
  const [flt, setFlt] = useState(EMPTY);
  const [sort, setSort] = useState({ key: "createdAt", dir: "desc" });

  async function load(t) {
    setLoading(true);
    setError("");
    try {
      const d = await api.list(t);
      setRows(d.rows);
    } catch (e) {
      setError(e.message);
      setToken("");
      put("");
    }
    setLoading(false);
  }
  async function login(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { token: t } = await api.login(pw);
      put(t);
      setToken(t);
      setPw("");
      await load(t);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }
  useEffect(() => {
    if (token && !rows) load(token);
  }, []); // eslint-disable-line

  const setF = (k) => (e) => {
    setFlt((f) => ({
      ...f,
      [k]: e.target.value,
      ...(k === "jenjang" ? { wilayah: "" } : {}),
    }));
    setPage(1);
  };
  const toggleSort = (key) => {
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "createdAt" ? "desc" : "asc" }
    );
    setPage(1);
  };

  const wilayahOpts = useMemo(
    () =>
      [
        ...new Set(
          (rows || [])
            .filter((r) => !flt.jenjang || r.jenjang === flt.jenjang)
            .map((r) => r.wilayah)
        ),
      ].sort(),
    [rows, flt.jenjang]
  );

  const data = useMemo(() => {
    if (!rows) return [];
    const from = flt.dari
      ? new Date(flt.dari + "T00:00:00").getTime()
      : -Infinity;
    const to = flt.sampai
      ? new Date(flt.sampai + "T23:59:59.999").getTime()
      : Infinity;
    const uMin = flt.usiaMin === "" ? -Infinity : Number(flt.usiaMin);
    const uMax = flt.usiaMax === "" ? Infinity : Number(flt.usiaMax);
    const out = rows.filter((r) => {
      const t = new Date(r.createdAt).getTime();
      return (
        (!flt.jenjang || r.jenjang === flt.jenjang) &&
        (!flt.wilayah || r.wilayah === flt.wilayah) &&
        (!flt.gender || r.gender === flt.gender) &&
        r.usia >= uMin &&
        r.usia <= uMax &&
        t >= from &&
        t <= to
      );
    });
    const m = sort.dir === "asc" ? 1 : -1;
    return out
      .map((r, i) => [r, i])
      .sort(
        (a, b) =>
          m * cmp(sortVal(a[0], sort.key), sortVal(b[0], sort.key)) ||
          a[1] - b[1]
      )
      .map((x) => x[0]);
  }, [rows, flt, sort]);

  const active = Object.values(flt).filter((v) => v !== "").length;
  const pages = Math.max(1, Math.ceil(data.length / size));
  const cur = Math.min(page, pages);
  const view = data.slice((cur - 1) * size, cur * size);
  const dist = (k) =>
    data.reduce((a, r) => {
      const c = r.results[k].category;
      a[c] = (a[c] || 0) + 1;
      return a;
    }, {});
  const changePage = (p) => {
    setPage(p);
    document
      .getElementById("daftar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const toggle = (id) => setOpen(open === id ? "" : id);
  const arrow = (k) =>
    sort.key === k ? (sort.dir === "asc" ? "↑" : "↓") : "↕";

  return (
    <Page className="mx-auto min-h-screen max-w-6xl px-4 pb-16 pt-32 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight">
        Dashboard Admin
      </h1>
      {!token ? (
        <form
          onSubmit={login}
          className="mt-8 max-w-sm space-y-3 rounded-[2rem] bg-white p-8 ring-1 ring-brand-100"
        >
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Password admin"
            className="w-full rounded-2xl border border-brand-200 px-5 py-3.5 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-200/60"
          />
          {error && <p className="text-sm text-red-700">{error}</p>}
          <button
            disabled={!pw || loading}
            className="w-full rounded-full bg-brand-700 py-3 font-semibold text-white disabled:opacity-40"
          >
            {loading ? "Memproses…" : "Masuk"}
          </button>
        </form>
      ) : !rows ? (
        <p className="mt-8 text-brand-700">{error || "Memuat data…"}</p>
      ) : (
        <>
          <section className="mt-8 rounded-[2rem] bg-white p-5 ring-1 ring-brand-100">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-bold">
                Filter{" "}
                {active > 0 && (
                  <span className="ml-1 rounded-full bg-brand-600 px-2 py-0.5 text-xs text-white">
                    {active}
                  </span>
                )}
              </p>
              {active > 0 && (
                <button
                  onClick={() => {
                    setFlt(EMPTY);
                    setPage(1);
                  }}
                  className="text-sm font-semibold text-brand-700 hover:underline"
                >
                  Reset filter
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <label className="text-xs font-semibold text-brand-800/70">
                Jenjang
                <select
                  className={inp + " mt-1"}
                  value={flt.jenjang}
                  onChange={setF("jenjang")}
                >
                  <option value="">Semua</option>
                  <option>SMP</option>
                  <option>SMA</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-brand-800/70">
                Wilayah
                <select
                  className={inp + " mt-1"}
                  value={flt.wilayah}
                  onChange={setF("wilayah")}
                >
                  <option value="">Semua</option>
                  {wilayahOpts.map((w) => (
                    <option key={w}>{w}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-brand-800/70">
                Jenis kelamin
                <select
                  className={inp + " mt-1"}
                  value={flt.gender}
                  onChange={setF("gender")}
                >
                  <option value="">Semua</option>
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-brand-800/70">
                <label>
                  Usia min
                  <input
                    type="number"
                    min="11"
                    max="18"
                    className={inp + " mt-1"}
                    value={flt.usiaMin}
                    onChange={setF("usiaMin")}
                  />
                </label>
                <label>
                  Usia maks
                  <input
                    type="number"
                    min="11"
                    max="18"
                    className={inp + " mt-1"}
                    value={flt.usiaMax}
                    onChange={setF("usiaMax")}
                  />
                </label>
              </div>
              <label className="col-span-1 text-xs font-semibold text-brand-800/70 md:col-span-2">
                Dari tanggal
                <input
                  type="date"
                  className={inp + " mt-1"}
                  value={flt.dari}
                  max={flt.sampai || undefined}
                  onChange={setF("dari")}
                />
              </label>
              <label className="col-span-1 text-xs font-semibold text-brand-800/70 md:col-span-2">
                Sampai tanggal
                <input
                  type="date"
                  className={inp + " mt-1"}
                  value={flt.sampai}
                  min={flt.dari || undefined}
                  onChange={setF("sampai")}
                />
              </label>
            </div>
          </section>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {SCALES.map((s) => {
              const d = dist(s.key);
              return (
                <div
                  key={s.key}
                  className="rounded-[2rem] bg-white p-6 ring-1 ring-brand-100"
                >
                  <p className="font-bold">{s.label}</p>
                  <div className="mt-4 space-y-2">
                    {Object.keys(CAT_COLOR).map((c) => (
                      <div key={c} className="flex items-center gap-3 text-xs">
                        <span className="w-20 text-brand-800/70">{c}</span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-brand-100">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: CAT_COLOR[c] }}
                            initial={{ width: 0 }}
                            animate={{
                              width: `${
                                data.length
                                  ? ((d[c] || 0) / data.length) * 100
                                  : 0
                              }%`,
                            }}
                            transition={{ duration: 0.6 }}
                          />
                        </div>
                        <span className="w-5 text-right font-semibold">
                          {d[c] || 0}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            id="daftar"
            className="mt-6 flex scroll-mt-28 flex-wrap items-center justify-between gap-3"
          >
            <p className="text-sm text-brand-800/70">
              {data.length === rows.length
                ? `${rows.length} responden`
                : `${data.length} dari ${rows.length} responden`}
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-1 md:hidden">
                <select
                  className={inp + " !w-auto"}
                  value={sort.key}
                  onChange={(e) => {
                    setSort({ ...sort, key: e.target.value });
                    setPage(1);
                  }}
                >
                  {COLS.map(([k, l]) => (
                    <option key={k} value={k}>
                      Urut: {l}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    setSort({
                      ...sort,
                      dir: sort.dir === "asc" ? "desc" : "asc",
                    });
                    setPage(1);
                  }}
                  className="rounded-xl border border-brand-200 bg-white px-3 py-2 text-sm font-bold"
                >
                  {sort.dir === "asc" ? "↑" : "↓"}
                </button>
              </div>
              <button
                disabled={!data.length}
                onClick={() => csv(data)}
                className="rounded-full border border-brand-300 px-5 py-2 text-sm font-semibold text-brand-800 hover:bg-white disabled:opacity-40"
              >
                Unduh CSV{active ? ` (${data.length})` : ""}
              </button>
              <button
                onClick={() => {
                  put("");
                  setToken("");
                  setRows(null);
                }}
                className="rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white"
              >
                Keluar
              </button>
            </div>
          </div>

          <div className="mt-4 hidden overflow-x-auto rounded-[2rem] bg-white ring-1 ring-brand-100 md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-50 text-xs text-brand-800/70">
                <tr>
                  <th className="px-4 py-3 font-semibold">No</th>
                  {COLS.map(([k, l]) => (
                    <th
                      key={k}
                      className="px-4 py-3 font-semibold"
                      aria-sort={
                        sort.key === k
                          ? sort.dir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                    >
                      <button
                        onClick={() => toggleSort(k)}
                        className={`flex items-center gap-1 whitespace-nowrap hover:text-brand-900 ${
                          sort.key === k ? "text-brand-900" : ""
                        }`}
                      >
                        {l}
                        <span className={sort.key === k ? "" : "opacity-40"}>
                          {arrow(k)}
                        </span>
                      </button>
                    </th>
                  ))}
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {view.map((r, i) => (
                  <Fragment key={r.id}>
                    <tr className="border-t border-brand-100">
                      <td className="px-4 py-3 text-xs text-brand-800/60">
                        {(cur - 1) * size + i + 1}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs">
                        {new Date(r.createdAt).toLocaleString("id-ID")}
                      </td>
                      <td className="px-4 py-3 font-medium">{r.nama}</td>
                      <td className="px-4 py-3">{r.gender}</td>
                      <td className="px-4 py-3">{r.usia}</td>
                      <td className="px-4 py-3">{r.jenjang}</td>
                      <td className="px-4 py-3">{r.wilayah}</td>
                      <td className="whitespace-nowrap px-4 py-3">{r.noHp}</td>
                      <td className="px-4 py-3">
                        <Chip r={r.results.total} />
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggle(r.id)}
                          className="text-xs font-semibold text-brand-700 hover:underline"
                        >
                          {open === r.id ? "Tutup" : "Detail"}
                        </button>
                      </td>
                    </tr>
                    {open === r.id && (
                      <tr className="bg-brand-50/50">
                        <td colSpan={10} className="px-6 py-4">
                          <Detail r={r} />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 space-y-3 md:hidden">
            {view.map((r) => (
              <div
                key={r.id}
                className="rounded-3xl bg-white p-5 ring-1 ring-brand-100"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold">
                      {r.nama}{" "}
                      <span className="font-medium text-brand-800/60">
                        ({r.gender}, {r.usia} th)
                      </span>
                    </p>
                    <p className="text-xs text-brand-800/70">
                      {r.jenjang} · {r.wilayah}
                    </p>
                    <p className="text-xs text-brand-800/70">{r.noHp}</p>
                  </div>
                  <p className="shrink-0 text-right text-[11px] text-brand-800/60">
                    {new Date(r.createdAt).toLocaleString("id-ID", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <Chip r={r.results.total} label="Total" />
                  <button
                    onClick={() => toggle(r.id)}
                    className="text-xs font-semibold text-brand-700"
                  >
                    {open === r.id ? "Tutup" : "Detail"}
                  </button>
                </div>
                {open === r.id && (
                  <div className="mt-4 border-t border-brand-100 pt-4">
                    <Detail r={r} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {data.length === 0 && (
            <p className="mt-6 text-center text-sm text-brand-800/60">
              {rows.length
                ? "Tidak ada data yang cocok dengan filter."
                : "Belum ada data."}
            </p>
          )}
          {data.length > 0 && (
            <Pagination
              page={cur}
              pages={pages}
              onPage={changePage}
              total={data.length}
              size={size}
              onSize={(n) => {
                setSize(n);
                setPage(1);
              }}
            />
          )}
        </>
      )}
    </Page>
  );
}
