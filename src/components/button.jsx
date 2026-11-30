const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold tracking-tight transition-all duration-200 cursor-pointer";

const variantStyles = {
  solid:
    "bg-apple-red text-white hover:bg-apple-red-hover shadow-[0_8px_20px_rgba(198,40,40,0.22)]",
  outlined:
    "border border-apple-heading/25 bg-apple-cream text-apple-heading hover:border-apple-red hover:bg-apple-red hover:text-white",
  green:
    "bg-apple-green text-white hover:bg-apple-green-hover",
};

export function Button({
  name,
  onClick,
  className = "",
  variant = "solid",
  ariaLabel,
  type = "button",
}) {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variantStyles[variant] || variantStyles.solid} ${className}`}
      onClick={onClick}
    >
      {name}
    </button>
  );
}

export function TextButton({ name, onClick, className = "" }) {
  return (
    <button
      type="button"
      className={`group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-apple-red underline decoration-apple-red/35 underline-offset-4 transition-colors hover:text-apple-red-hover hover:decoration-apple-red cursor-pointer ${className}`}
      onClick={onClick}
    >
      <span>{name}</span>
      <i
        className="fi fi-rr-arrow-up-right flex items-center text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
