import { cn } from "@/lib/utils";

export default function SectionLabel({ children, className = "" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide uppercase",
        "border border-[#F5C542]/25 bg-[#F5C542]/10 text-[#F5C542]",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2E9] animate-pulse" />
      {children}
    </span>
  );
}
