export default function Input({ label, name, type = "text", textarea = false, required = true, ...rest }) {
  const Tag = textarea ? "textarea" : "input";

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
      {label}
      <Tag
        name={name}
        type={textarea ? undefined : type}
        required={required}
        rows={textarea ? 5 : undefined}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        {...rest}
      />
    </label>
  );
}
