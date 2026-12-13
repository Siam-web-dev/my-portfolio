import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  icon: Icon,
  iconPosition = "right",
  target,
  rel,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D0F] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#F5C542] to-[#F5F2E9] text-[#0B0D0F] font-semibold hover:shadow-[0_0_24px_rgba(245,197,66,0.35)] hover:brightness-110",
    secondary:
      "bg-[#171A1D] text-[#F5F2E9] border border-white/10 hover:border-[#F5C542]/40 hover:bg-[#1E2226] hover:text-white shadow-sm",
    outline:
      "bg-transparent text-[#F5F2E9] border border-white/15 hover:border-[#F5C542] hover:bg-[#F5C542]/10",
    ghost:
      "bg-transparent text-[#A5A5A5] hover:text-[#F5F2E9] hover:bg-white/5",
  };

  const sizes = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-sm px-5 py-2.5 gap-2",
    lg: "text-base px-6 py-3.5 gap-2.5",
  };

  const combinedClasses = cn(
    baseStyles,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    className
  );

  const content = (
    <>
      {Icon && iconPosition === "left" && (
        <Icon className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
      )}
      <span>{children}</span>
      {Icon && iconPosition === "right" && (
        <Icon className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
      )}
    </>
  );

  if (href) {
    const isDownload = Boolean(props.download);
    const isInternal = (href.startsWith("/") || href.startsWith("#")) && !isDownload;
    if (isInternal) {
      return (
        <Link href={href} className={combinedClasses} {...props}>
          {content}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={combinedClasses}
        target={isDownload ? undefined : (target || "_blank")}
        rel={isDownload ? undefined : (rel || "noopener noreferrer")}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
}
