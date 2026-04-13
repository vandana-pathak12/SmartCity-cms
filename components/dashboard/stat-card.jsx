"use client"

import { cn } from "@/lib/utils"

export function StatCard({ title, value, icon: Icon, trend, trendValue, className }) {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl bg-card p-6 shadow-sm border border-border/50 transition-all hover:shadow-md hover:border-primary/20",
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-card-foreground">{value}</p>
          {trend && (
            <div className={cn(
              "flex items-center gap-1 text-sm font-medium",
              trend === 'up' ? 'text-success' : 'text-destructive'
            )}>
              <span>{trend === 'up' ? '↑' : '↓'}</span>
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="rounded-lg bg-primary/10 p-3">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        )}
      </div>
      <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-primary/5" />
    </div>
  )
}
