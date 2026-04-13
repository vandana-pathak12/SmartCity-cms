"use client"

import { MapPin, Calendar, Building2 } from "lucide-react"
import { StatusBadge } from "./status-badge"
import Link from "next/link"

export function ComplaintCard({ complaint, href, showActions = false }) {
  return (
    <div className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono text-muted-foreground">#{complaint.id}</span>
            <StatusBadge status={complaint.status} />
            <StatusBadge status={complaint.priority} />
          </div>
          
          <Link 
            href={href || "#"} 
            className="block text-base font-semibold text-card-foreground hover:text-primary transition-colors line-clamp-1"
          >
            {complaint.title}
          </Link>
          
          <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
            {complaint.description}
          </p>
          
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              <span>{complaint.department}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              <span>{complaint.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{complaint.date}</span>
            </div>
          </div>
        </div>

        {showActions && (
          <div className="flex flex-col gap-2">
            <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              View
            </button>
            <button className="rounded-lg bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted/80 transition-colors">
              Assign
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
