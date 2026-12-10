import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Page from '../components/Page'
import { api } from '../lib/api'

export default function Rating() {
  const { id } = useParams()
  const [rating, setRating] = useState(0)
  const [komentar, setKomentar] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function send() {
    setLoading(true); setError('')
    try { await api.rating({ respondenId: id, rating, komentar }); setDone(true) }
    catch (e) { setError(e.message) }
    setLoading(false)
  }

  return (
    <Page className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-32">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[2rem] bg-white p-10 text-center shadow-xl shadow-brand-900/5 ring-1 ring-brand-100">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-600 text-3xl text-white">✓</motion.div>
            <h1 className="mt-6 text-3xl font-extrabold">Terima kasih!</h1>
            <p className="mt-2 text-brand-800/70">Penilaian Anda membantu kami berkembang.</p>
            <Link to="/" className="mt-8 inline-block rounded-full bg-brand-700 px-7 py-3 font-semibold text-white">Ke beranda</Link>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-white p-8 shadow-xl shadow-brand-900/5 ring-1 ring-brand-100 md:p-10">
            <h1 className="text-3xl font-extrabold tracking-tight">Bagaimana pengalaman Anda?</h1>
            <p className="mt-2 text-sm text-brand-800/70">Pilih nilai 1 (kurang) sampai 10 (sangat baik).</p>
            <div className="mt-6 grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }, (_, k) => k + 1).map((n) => (
                <motion.button key={n} whileHover={{ y: -3 }} whileTap={{ scale: 0.92 }} onClick={() => setRating(n)} className={`rounded-2xl py-3 text-lg font-bold transition ${rating === n ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30' : 'bg-brand-50 text-brand-800 hover:bg-brand-100'}`}>{n}</motion.button>
              ))}
            </div>
            <textarea value={komentar} onChange={(e) => setKomentar(e.target.value)} maxLength={500} rows={4} placeholder="Komentar (opsional). Jangan cantumkan data pribadi." className="mt-5 w-full resize-none rounded-2xl border border-brand-200 px-5 py-3.5 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-200/60" />
            {error && <p className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button disabled={!rating || loading} onClick={send} className="mt-5 w-full rounded-full bg-brand-700 py-3.5 font-semibold text-white transition enabled:hover:bg-brand-600 disabled:opacity-40">{loading ? 'Mengirim…' : 'Kirim penilaian'}</button>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}
