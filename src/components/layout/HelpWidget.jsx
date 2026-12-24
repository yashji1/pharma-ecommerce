import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMail, FiMapPin, FiMessageCircle, FiPhone, FiSend, FiX } from "react-icons/fi";
import { companyInfo } from "../../data/companyInfo";

export default function HelpWidget() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const options = [
    { icon: FiPhone, label: "Call us", detail: companyInfo.phone, href: `tel:${companyInfo.phone}` },
    { icon: FiMail, label: "Email us", detail: companyInfo.email, href: `mailto:${companyInfo.email}` },
    { icon: FiSend, label: "Send a message", detail: "We'll get back to you", to: "/contact" },
    { icon: FiMapPin, label: "Visit us", detail: "Map and directions", to: "/find-us" },
  ];

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="help-panel"
            role="dialog"
            aria-label="Get help"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-72 origin-bottom-right overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl"
          >
            <div className="bg-gradient-to-br from-teal-700 to-teal-900 px-5 py-4 text-white">
              <p className="font-semibold">How can we help?</p>
              <p className="text-xs text-teal-100">Questions about a medicine or an order? Reach us here.</p>
            </div>
            <ul className="p-2">
              {options.map(({ icon: Icon, label, detail, href, to }) => {
                const inner = (
                  <>
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-slate-900">{label}</span>
                      <span className="block truncate text-xs text-slate-500">{detail}</span>
                    </span>
                  </>
                );
                const cls = "flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50";
                return (
                  <li key={label}>
                    {to ? (
                      <Link to={to} className={cls} onClick={() => setOpen(false)}>{inner}</Link>
                    ) : (
                      <a href={href} className={cls}>{inner}</a>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="help-panel"
        className="inline-flex h-14 items-center gap-2 rounded-full bg-gradient-to-br from-teal-700 to-teal-900 px-5 font-semibold text-white shadow-lg shadow-teal-900/25 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {open ? <FiX className="h-5 w-5" /> : <FiMessageCircle className="h-5 w-5" />}
        {open ? "Close" : "Need help?"}
      </button>
    </div>
  );
}
