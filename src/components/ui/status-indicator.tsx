import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "active" | "inactive" | "loading";
  label?: string;
  className?: string;
}

export function StatusIndicator({ status, label, className }: StatusIndicatorProps) {
  const statusConfig = {
    active: {
      bgColor: "bg-success",
      textColor: "text-success",
      label: label || "Active"
    },
    inactive: {
      bgColor: "bg-destructive",
      textColor: "text-destructive", 
      label: label || "Inactive"
    },
    loading: {
      bgColor: "bg-warning",
      textColor: "text-warning",
      label: label || "Loading"
    }
  };

  const config = statusConfig[status];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <div className={cn("w-3 h-3 rounded-full", config.bgColor)} />
        {status === "active" && (
          <div className={cn("absolute inset-0 w-3 h-3 rounded-full animate-ping", config.bgColor, "opacity-75")} />
        )}
      </div>
      <span className={cn("text-sm font-medium", config.textColor)}>
        {config.label}
      </span>
    </div>
  );
}