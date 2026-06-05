interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold",
        "bg-myth-100 dark:bg-myth-900/30",
        "text-myth-700 dark:text-night-300",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
