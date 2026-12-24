import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiPhoneCall, FiShoppingCart } from "react-icons/fi";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";
import { navLinks } from "../../data/navLinks";
import { companyInfo } from "../../data/companyInfo";

function CartLink({ onClick }) {
  const { itemCount } = useCart();
  return (
    <NavLink
      to="/cart"
      onClick={onClick}
      aria-label={`Cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-700"
    >
      <FiShoppingCart className="h-5 w-5" />
      {itemCount > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-700 px-1 text-[11px] font-bold text-white">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </NavLink>
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);
  const { pathname } = useLocation();
  const overHero = pathname === "/" && !scrolled && !isOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const linkClasses = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? "text-teal-700" : "text-slate-600 hover:text-teal-700"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        overHero ? "border-transparent bg-transparent" : "border-slate-100 bg-white/90 backdrop-blur"
      }`}
    >
      <Container className="flex h-18 items-center justify-between py-4">
        <NavLink to="/" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-lg font-bold text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            U
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            {companyInfo.name}
          </span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${companyInfo.phone}`}
            className="hidden items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 lg:flex"
          >
            <FiPhoneCall className="h-4 w-4" />
            {companyInfo.phone}
          </a>
          <CartLink />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <CartLink onClick={() => setIsOpen(false)} />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <Container className="flex flex-col gap-4 py-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={linkClasses}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <Button to="/contact" size="sm" onClick={() => setIsOpen(false)}>
                Contact Us
              </Button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
