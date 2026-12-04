import { cn } from "@/lib/utils";

const tones = {
  success: "",
  pending: "pending",
  neutral: "neutral",
  danger: "danger",
} as const;

export function StatusBadge({ children, tone = "success", className }: { children: React.ReactNode; tone?: keyof typeof tones; className?: string }) {
  return <span className={cn("status-badge", tones[tone], className)}>{children}</span>;
}
