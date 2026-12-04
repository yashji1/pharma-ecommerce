export default function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-6 shadow-sm ${
        hover ? "transition-shadow duration-200 hover:shadow-lg" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
