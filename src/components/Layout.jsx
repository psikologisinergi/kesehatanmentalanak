import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { APP } from "../config";
import logo from "../assets/logo/sinergi_logo.png";

const LINKS = [
  { id: "tentang", label: "Tentang" },
  { id: "layanan", label: "Layanan" },
  { id: "alur", label: "Alur" },
  { id: "faq", label: "FAQ" },
];

export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Nav() {
  const { pathname } = useLocation();
  const nav = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  const go = (id) => {
    setOpen(false);
    if (pathname === "/") scrollToId(id);
    else {
      nav("/");
      setTimeout(() => scrollToId(id), 350);
    }
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-5 py-3 transition-all duration-300 ${
          scrolled
            ? "border-brand-200 bg-white/80 shadow-lg shadow-brand-900/5 backdrop-blur-xl"
            : "border-transparent bg-white/40 backdrop-blur-md"
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-2 font-extrabold tracking-tight"
        >
          {/* <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-white">
            <span className="h-3 w-3 rounded-full border-2 border-white" />
          </span>
          {APP.name} */}
          <img
            src={logo}
            alt={APP.name}
            className="h-7 w-auto shrink-0 sm:h-6 lg:h-8"
          />
        </Link>
        <ul className="hidden items-center gap-7 text-sm font-medium text-brand-800 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="transition hover:text-brand-500"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link
            to="/tes"
            className="rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-600/30"
          >
            Mulai Tes
          </Link>
          <button
            className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span className="block h-0.5 w-4 bg-brand-800 before:block before:h-0.5 before:w-4 before:-translate-y-1.5 before:bg-brand-800 after:block after:h-0.5 after:w-4 after:translate-y-1 after:bg-brand-800" />
          </button>
        </div>
      </nav>
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-5xl rounded-3xl border border-brand-200 bg-white/95 p-3 shadow-xl backdrop-blur md:hidden"
        >
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="w-full rounded-2xl px-4 py-3 text-left font-medium hover:bg-brand-50"
              >
                {l.label}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          {/* <h3 className="text-xl font-extrabold text-white">{APP.name}</h3>
           */}
          <img
            src={logo}
            alt={APP.name}
            className="h-10 w-auto shrink-0 sm:h-8 lg:h-12 brightness-0 invert"
          />
          <p className="mt-3 max-w-sm text-sm text-brand-300">
            Skrining kekuatan dan kesulitan emosi serta perilaku remaja. Bukan
            pengganti diagnosis tenaga profesional.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-brand-400">
            NAVIGASI
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/tes" className="hover:text-white">
                Mulai Tes
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-white">
                Admin
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-brand-400">
            KONTAK
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{APP.address}</li>
            <li>WA {APP.phone}</li>
            <li>IG @{APP.ig}</li>
            {/* <li>{APP.email}</li> */}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-brand-400">
        © {new Date().getFullYear()} {APP.name}. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
    </>
  );
}
