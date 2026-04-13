"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { Search, Filter, Grid, List, MapPin, Calendar, Building2, Eye } from "lucide-react"
import Link from "next/link"

const complaints = [
  {
    id: "CMP-1001",
    title: "Street Light Not Working on Main Avenue",
    description: "The street light near the intersection of Main Avenue and 5th Street has been out for two weeks.",
    status: "In Progress",
    priority: "High",
    department: "Public Works",
    location: "Main Avenue, NY",
    date: "Apr 10, 2026"
  },
  {
    id: "CMP-1002",
    title: "Garbage Collection Missed",
    description: "Garbage was not collected from our neighborhood for the past three scheduled days.",
    status: "Pending",
    priority: "Medium",
    department: "Sanitation",
    location: "Oak Street, NY",
    date: "Apr 8, 2026"
  },
  {
    id: "CMP-1003",
    title: "Pothole on Highway Exit Ramp",
    description: "Large pothole causing damage to vehicles on the highway exit ramp near downtown.",
    status: "Resolved",
    priority: "High",
    department: "Transportation",
    location: "Highway 101, NY",
    date: "Apr 5, 2026"
  },
  {
    id: "CMP-1004",
    title: "Noise Complaint - Construction Site",
    description: "Construction work starting before allowed hours, causing disturbance to residents.",
    status: "Pending",
    priority: "Low",
    department: "Code Enforcement",
    location: "Pine Road, NY",
    date: "Apr 3, 2026"
  },
  {
    id: "CMP-1005",
    title: "Water Leak on Central Park West",
    description: "Major water leak creating puddles and potential hazard for pedestrians.",
    status: "In Progress",
    priority: "High",
    department: "Water & Sewer",
    location: "Central Park West, NY",
    date: "Apr 1, 2026"
  },
  {
    id: "CMP-1006",
    title: "Broken Playground Equipment",
    description: "Swing set broken at community park, poses safety risk to children.",
    status: "Resolved",
    priority: "Medium",
    department: "Parks & Recreation",
    location: "Community Park, NY",
    date: "Mar 28, 2026"
  },
]

export default function MyComplaints() {
  const [viewMode, setViewMode] = useState("table")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         complaint.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || 
                         complaint.status.toLowerCase().replace(' ', '-') === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen">
      <Header title="My Complaints" />
      
      <main className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 w-full sm:w-64">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search complaints..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
            <button
              onClick={() => setViewMode("table")}
              className={`rounded-md p-2 transition-colors ${
                viewMode === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded-md p-2 transition-colors ${
                viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground">
          Showing {filteredComplaints.length} of {complaints.length} complaints
        </p>

        {/* Table View */}
        {viewMode === "table" && (
          <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredComplaints.map((complaint) => (
                    <tr key={complaint.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-4">
                        <span className="text-sm font-mono text-muted-foreground">{complaint.id}</span>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm font-medium text-card-foreground line-clamp-1 max-w-xs">
                          {complaint.title}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={complaint.status} />
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={complaint.priority} />
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm text-muted-foreground">{complaint.department}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm text-muted-foreground">{complaint.location}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm text-muted-foreground">{complaint.date}</span>
                      </td>
                      <td className="px-4 py-4">
                        <Link
                          href={`/user/complaints/${complaint.id}`}
                          className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Grid View */}
        {viewMode === "grid" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredComplaints.map((complaint) => (
              <div
                key={complaint.id}
                className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/20 transition-all"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-muted-foreground">{complaint.id}</span>
                  <div className="flex gap-1.5">
                    <StatusBadge status={complaint.status} />
                  </div>
                </div>

                <h3 className="text-base font-semibold text-card-foreground line-clamp-2 mb-2">
                  {complaint.title}
                </h3>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {complaint.description}
                </p>

                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>{complaint.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{complaint.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{complaint.date}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <StatusBadge status={complaint.priority} />
                  <Link
                    href={`/user/complaints/${complaint.id}`}
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredComplaints.length === 0 && (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">No complaints found</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
