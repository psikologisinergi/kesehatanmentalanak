import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page from '../components/Page'
import { api } from '../lib/api'
import { ITEMS, OPTIONS, KEC_PALU, KAB_SULTENG } from '../lib/sdq'

const total = ITEMS.length
const field = 'w-full rounded-2xl border border-brand-200 bg-white px-5 py-3.5 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-200/60'
const label = 'mb-1.5 block text-sm font-semibold text-brand-800'
const primary = 'mt-2 w-full rounded-full bg-brand-700 py-3.5 font-semibold text-white transition enabled:hover:bg-brand-600 disabled:opacity-40'
const KONSEN = [
  'Saya memberikan persetujuan atas penggunaan data pribadi saya untuk keperluan skrining ini.',
  'Saya memahami bahwa data pribadi saya tidak ditampilkan kepada pengguna lain atau publik.',
  'Saya telah membaca dan memahami informasi di atas dan bersedia mengikuti skrining ini secara sukarela.',
  'Saya memahami bahwa hasil skrining ini merupakan gambaran awal dan bukan diagnosis final.',
]

export default function Tes() {
  const nav = useNavigate()
  const [stage, setStage] = useState('konsen') // konsen | biodata | petunjuk | tes
  const [consent, setConsent] = useState(KONSEN.map(() => false))
  const [f, setF] = useState({ nama: '', gender: '', usia: '', noHp: '', jenjang: '', wilayah: '', alamat: '' })
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState(Array(total).fill(null))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // sumber kebenaran di ref agar klik cepat tidak membaca state usang
  const stepRef = useRef(1)
  const answersRef = useRef(Array(total).fill(null))
  const busy = useRef(false)
  const goto = (n) => { stepRef.current = n; setStep(n) }

  const hp = f.noHp.replace(/[\s-]/g, '')
  const usia = Number(f.usia)
  const wilayahList = f.jenjang === 'SMP' ? KEC_PALU : f.jenjang === 'SMA' ? KAB_SULTENG : []
  const okBio = f.nama.trim().length >= 2 && f.gender && Number.isInteger(usia) && usia >= 11 && usia <= 18 &&
    /^[0-9+]{8,16}$/.test(hp) && f.jenjang && wilayahList.includes(f.wilayah) && f.alamat.trim().length >= 5
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  async function finish() {
    const a = answersRef.current
    const empty = a.findIndex((x) => x === null)
    if (empty >= 0) { setError(`Pernyataan ${empty + 1} belum dijawab.`); goto(empty + 1); return }
    setLoading(true); setError('')
    try {
      const { id } = await api.submit({ consent: true, nama: f.nama.trim(), gender: f.gender, usia, noHp: hp, jenjang: f.jenjang, wilayah: f.wilayah, alamat: f.alamat.trim(), answers: a })
      nav('/hasil/' + id)
    } catch (e) { setError(e.message); setLoading(false) }
  }

  function pick(v, idx) {
    if (busy.current || loading || idx !== stepRef.current) return
    answersRef.current[idx - 1] = v
    setAnswers([...answersRef.current]); setError('')
    busy.current = true
    if (idx < total) setTimeout(() => { goto(idx + 1); busy.current = false }, 180)
    else finish().finally(() => { busy.current = false })
  }
  const back = () => { if (!busy.current) { setError(''); if (stepRef.current === 1) setStage('petunjuk'); else goto(stepRef.current - 1) } }
  const progress = (step / total) * 100
  const Back = ({ to }) => <button onClick={() => setStage(to)} className="mt-3 w-full text-sm font-semibold text-brand-700 hover:underline">← Kembali</button>

  return (
    <Page className="mx-auto flex min-h-screen max-w-2xl flex-col px-6 pb-16 pt-32">
      {stage === 'tes' && (
        <div className="mb-8">
          <div className="mb-2 flex justify-between text-xs font-semibold text-brand-700"><span>Pernyataan {step} dari {total}</span><span>{Math.round(progress)}%</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-brand-100"><motion.div className="h-full rounded-full bg-brand-600" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} /></div>
        </div>
      )}
      <motion.div key={stage + (stage === 'tes' ? step : '')} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} className="rounded-[2rem] bg-white p-8 shadow-xl shadow-brand-900/5 ring-1 ring-brand-100 md:p-10">
        {stage === 'konsen' && (
          <div className="space-y-4">
            <p className="text-xs font-bold tracking-widest text-brand-500">LANGKAH 1 · PERSETUJUAN</p>
            <h1 className="text-3xl font-extrabold tracking-tight">Lembar persetujuan</h1>
            <p className="text-sm leading-relaxed text-brand-800/80">Skrining ini bertujuan memberi gambaran awal tentang kekuatan dan kesulitan emosi serta perilaku remaja usia 11–18 tahun. Data Anda hanya digunakan untuk keperluan skrining dan tidak ditampilkan kepada pengguna lain maupun publik.</p>
            <div className="space-y-3 pt-2">
              {KONSEN.map((t, i) => (
                <label key={i} className="flex cursor-pointer items-start gap-3 rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">
                  <input type="checkbox" checked={consent[i]} onChange={(e) => setConsent(consent.map((c, k) => (k === i ? e.target.checked : c)))} className="mt-0.5 h-4 w-4 shrink-0 accent-brand-600" />{t}
                </label>
              ))}
            </div>
            <button disabled={!consent.every(Boolean)} onClick={() => setStage('biodata')} className={primary}>Setuju dan lanjut</button>
          </div>
        )}

        {stage === 'biodata' && (
          <div className="space-y-4">
            <p className="text-xs font-bold tracking-widest text-brand-500">LANGKAH 2 · DATA DIRI</p>
            <h1 className="text-3xl font-extrabold tracking-tight">Identitas</h1>
            <p className="text-sm text-brand-800/70">Semua kolom wajib diisi.</p>
            <div><label className={label}>Nama lengkap</label><input className={field} value={f.nama} onChange={set('nama')} maxLength={80} /></div>
            <div><label className={label}>Jenis kelamin</label>
              <div className="grid grid-cols-2 gap-3">{[['L', 'Laki-laki'], ['P', 'Perempuan']].map(([v, l]) => (
                <button key={v} type="button" onClick={() => setF({ ...f, gender: v })} className={`rounded-2xl border px-5 py-3.5 font-medium transition ${f.gender === v ? 'border-brand-600 bg-brand-600 text-white' : 'border-brand-200 hover:bg-brand-50'}`}>{l}</button>))}</div></div>
            <div><label className={label}>Usia (tahun)</label><input className={field} type="number" inputMode="numeric" min="11" max="18" value={f.usia} onChange={set('usia')} />
              {f.usia && !(usia >= 11 && usia <= 18) && <p className="mt-1.5 text-xs text-red-700">Skrining ini untuk usia 11–18 tahun.</p>}</div>
            <div><label className={label}>Nomor WhatsApp / telepon</label><input className={field} inputMode="tel" placeholder="0812xxxxxxxx" value={f.noHp} onChange={set('noHp')} maxLength={20} /></div>
            <div><label className={label}>Jenjang studi</label>
              <select className={field} value={f.jenjang} onChange={(e) => setF({ ...f, jenjang: e.target.value, wilayah: '' })}><option value="">Pilih jenjang</option><option value="SMP">SMP</option><option value="SMA">SMA</option></select></div>
            {f.jenjang && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                <label className={label}>{f.jenjang === 'SMP' ? 'Kecamatan (Kota Palu)' : 'Kabupaten/Kota (Sulawesi Tengah)'}</label>
                <select className={field} value={f.wilayah} onChange={set('wilayah')}><option value="">Pilih</option>{wilayahList.map((w) => <option key={w}>{w}</option>)}</select>
              </motion.div>
            )}
            <div><label className={label}>Alamat</label><textarea rows={3} className={field + ' resize-none'} value={f.alamat} onChange={set('alamat')} maxLength={200} /></div>
            <button disabled={!okBio} onClick={() => setStage('petunjuk')} className={primary}>Lanjut</button>
            <Back to="konsen" />
          </div>
        )}

        {stage === 'petunjuk' && (
          <div className="space-y-4">
            <p className="text-xs font-bold tracking-widest text-brand-500">LANGKAH 3 · PETUNJUK</p>
            <h1 className="text-3xl font-extrabold tracking-tight">Petunjuk pengisian</h1>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-brand-800/90">
              <li>Bacalah setiap pernyataan dengan teliti.</li>
              <li>Pilih jawaban yang paling sesuai dengan kondisi Anda selama <b>1 minggu terakhir</b>.</li>
              <li>Pilihan jawaban: <b>Tidak benar</b>, <b>Agak benar</b>, atau <b>Pasti benar</b>.</li>
              <li>Ada {total} pernyataan dan semuanya harus dijawab.</li>
            </ul>
            <div className="rounded-2xl bg-brand-100 p-4 text-sm font-medium text-brand-900">Tidak ada jawaban benar atau salah. Pilihlah jawaban yang paling menggambarkan kondisi Anda.</div>
            <button onClick={() => { goto(1); setStage('tes') }} className={primary}>Mulai menjawab</button>
            <Back to="biodata" />
          </div>
        )}

        {stage === 'tes' && (
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-widest text-brand-500">SEMINGGU TERAKHIR</p>
              <span className="rounded-full bg-brand-100 px-3.5 py-1 text-sm font-extrabold text-brand-700">{step}/{total}</span>
            </div>
            <h2 className="mt-3 min-h-24 text-2xl font-bold leading-snug">{ITEMS[step - 1] || `[Teks pernyataan ${step} belum diisi di src/lib/sdq.js]`}</h2>
            <div className="mt-6 space-y-3">
              {OPTIONS.map((o) => (
                <motion.button key={o.v} whileTap={{ scale: 0.98 }} disabled={loading} onClick={() => pick(o.v, step)} className={`w-full rounded-2xl border px-5 py-4 text-left font-medium transition ${answers[step - 1] === o.v ? 'border-brand-600 bg-brand-600 text-white' : 'border-brand-200 hover:border-brand-400 hover:bg-brand-50'}`}>{o.label}</motion.button>
              ))}
            </div>
            {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {loading && <p className="mt-4 text-center text-sm text-brand-700">Menghitung hasil…</p>}
            <div className="mt-6 flex justify-between text-sm">
              <button onClick={back} className="font-semibold text-brand-700 hover:underline">← Kembali</button>
              {error && step === total && !loading && <button onClick={finish} className="font-semibold text-brand-700 hover:underline">Kirim ulang</button>}
            </div>
          </div>
        )}
      </motion.div>
    </Page>
  )
}
