import { APP } from "../config";

export default function Kontak() {
  const items = [
    ["WhatsApp", APP.phone, APP.waLink],
    ["Instagram", "@" + APP.ig, APP.igLink],
    // ['Email', APP.email, 'mailto:' + APP.email],
    ["Alamat", APP.address, null],
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map(([l, v, h]) => {
        const body = (
          <>
            <p className="text-xs font-bold tracking-widest text-brand-500">
              {l.toUpperCase()}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">{v}</p>
          </>
        );
        return h ? (
          <a
            key={l}
            href={h}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-white p-4 ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:ring-brand-300"
          >
            {body}
          </a>
        ) : (
          <div
            key={l}
            className="rounded-2xl bg-white p-4 ring-1 ring-brand-100"
          >
            {body}
          </div>
        );
      })}
    </div>
  );
}
