import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

// Label block + separate arrow block that nudges on hover.
export default function SplitButton({ to, children, icon: Icon = FiArrowUpRight, className = "" }) {
  return (
    <Link to={to} className={`group inline-flex items-stretch gap-0.5 ${className}`}>
      <span className="flex items-center rounded-l-xl bg-teal-800 px-6 py-4 text-base font-semibold text-white transition-colors group-hover:bg-teal-900">
        {children}
      </span>
      <span className="flex w-14 items-center justify-center rounded-r-xl bg-teal-800 text-white transition-colors group-hover:bg-teal-900">
        <Icon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
