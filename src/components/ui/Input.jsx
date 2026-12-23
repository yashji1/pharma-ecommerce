export default function Input({
  label,
  name,
  type = "text",
  textarea = false,
  required = true,
  rows = 5,
  error,
  ...rest
}) {
  const Tag = textarea ? "textarea" : "input";
  const errorId = error ? `${name}-error` : undefined;

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
      {label}
      <Tag
        name={name}
        type={textarea ? undefined : type}
        required={required}
        rows={textarea ? rows : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
            : "border-slate-200 focus:border-teal-500 focus:ring-teal-100"
        }`}
        {...rest}
      />
      {error && (
        <span id={errorId} className="text-xs font-normal text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}
