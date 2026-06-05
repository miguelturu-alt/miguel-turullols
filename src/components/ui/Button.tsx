import Link from "next/link";

type Variant = "primary" | "secondary" | "disabled";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: [
    "bg-azure-500 dark:bg-night-600",
    "text-white",
    "hover:bg-azure-600 dark:hover:bg-night-500",
    "shadow-sm hover:shadow-md",
    "active:scale-[0.98]",
  ].join(" "),
  secondary: [
    "border-2 border-azure-400 dark:border-night-400",
    "text-azure-700 dark:text-night-300",
    "hover:bg-azure-50 dark:hover:bg-night-800/50",
  ].join(" "),
  disabled: [
    "bg-parchment-200/60 dark:bg-night-800/60",
    "text-parchment-600 dark:text-night-500",
    "ring-1 ring-parchment-300 dark:ring-night-700",
    "cursor-not-allowed opacity-60",
  ].join(" "),
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-6 py-3 text-sm gap-2",
  lg: "px-8 py-4 text-base gap-2.5",
};

const base =
  "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 select-none";

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
  title?: string;
  "aria-label"?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  external = false,
  disabled = false,
  icon,
  className = "",
  children,
  onClick,
  title,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const effectiveVariant: Variant = disabled ? "disabled" : variant;
  const cls = [base, sizes[size], variants[effectiveVariant], className].join(" ");

  const content = (
    <>
      {icon && <span aria-hidden="true" className="shrink-0">{icon}</span>}
      {children}
    </>
  );

  if (href && !disabled) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls} title={title} aria-label={ariaLabel}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} title={title} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      disabled={disabled}
      aria-disabled={disabled || undefined}
      onClick={onClick}
      className={cls}
      title={title}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
