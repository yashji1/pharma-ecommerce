import { FiFacebook, FiInstagram, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Container from "../ui/Container";
import { navLinks } from "../../data/navLinks";
import { companyInfo } from "../../data/companyInfo";
import { productCategories } from "../../data/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-lg font-bold text-white">
              U
            </span>
            <span className="text-lg font-bold text-white">
              {companyInfo.name}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {companyInfo.description}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={companyInfo.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 transition-all duration-300 hover:bg-teal-700 hover:scale-110 hover:-translate-y-0.5"
              aria-label="Facebook"
            >
              <FiFacebook className="h-4 w-4" />
            </a>
            <a
              href={companyInfo.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 transition-all duration-300 hover:bg-teal-700 hover:scale-110 hover:-translate-y-0.5"
              aria-label="Instagram"
            >
              <FiInstagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.path}>
                <a href={link.path} className="transition-colors hover:text-teal-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
            Categories
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {productCategories.map((cat) => (
              <li key={cat.slug}>
                <a href="/products" className="transition-colors hover:text-teal-400">
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
            Get In Touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <FiMapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-400" />
              <span>
                {companyInfo.address.line1}, {companyInfo.address.line2}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="h-4 w-4 flex-shrink-0 text-teal-400" />
              <a href={`tel:${companyInfo.phone}`} className="hover:text-teal-400">
                {companyInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiMail className="h-4 w-4 flex-shrink-0 text-teal-400" />
              <a href={`mailto:${companyInfo.email}`} className="hover:text-teal-400">
                {companyInfo.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-slate-800 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {companyInfo.fullName}. All rights reserved.
          </p>
          <p>
            Owner: {companyInfo.owner.name} ·{" "}
            <a href="/admin" className="transition-colors hover:text-teal-400">
              Admin
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
