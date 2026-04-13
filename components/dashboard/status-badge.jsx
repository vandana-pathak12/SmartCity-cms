import { cn } from "@/lib/utils"

const statusStyles = {
  pending: "bg-warning/10 text-warning border-warning/20",
  "in-progress": "bg-accent/10 text-accent border-accent/20", 
  resolved: "bg-success/10 text-success border-success/20",
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-success/10 text-success border-success/20",
}

export function StatusBadge({ status, className }) {
  const normalizedStatus = status?.toLowerCase().replace(' ', '-')
  
  return (
    <span className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize transition-colors",
      statusStyles[normalizedStatus] || "bg-muted text-muted-foreground border-border",
      className
    )}>
      {status}
    </span>
  )
}
