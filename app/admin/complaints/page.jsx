"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Building2, 
  Eye,
  MoreHorizontal,
  ChevronDown,
  RefreshCw
} from "lucide-react"
import Link from "next/link"

const allComplaints = [
  {
    id: "CMP-1001",
    title: "Street Light Not Working on Main Avenue",
    description: "The street light near the intersection has been out for two weeks.",
    status: "In Progress",
    priority: "High",
    department: "Public Works",
    location: "Main Avenue, NY",
    date: "Apr 10, 2026",
    submittedBy: "John Doe"
  },
  {
    id: "CMP-1002",
    title: "Garbage Collection Missed",
    description: "Garbage was not collected for the past three scheduled days.",
    status: "Pending",
    priority: "Medium",
    department: "Sanitation",
    location: "Oak Street, NY",
    date: "Apr 8, 2026",
    submittedBy: "Jane Smith"
  },
  {
    id: "CMP-1003",
    title: "Pothole on Highway Exit Ramp",
    description: "Large pothole causing damage to vehicles.",
    status: "Resolved",
    priority: "High",
    department: "Transportation",
    location: "Highway 101, NY",
    date: "Apr 5, 2026",
    submittedBy: "Mike Johnson"
  },
  {
    id: "CMP-1004",
    title: "Noise Complaint - Construction Site",
    description: "Construction work starting before allowed hours.",
    status: "Pending",
    priority: "Low",
    department: "Code Enforcement",
    location: "Pine Road, NY",
    date: "Apr 3, 2026",
    submittedBy: "Sarah Williams"
  },
  {
    id: "CMP-1005",
    title: "Water Leak on Central Park West",
    description: "Major water leak creating puddles.",
    status: "In Progress",
    priority: "High",
    department: "Water & Sewer",
    location: "Central Park West, NY",
    date: "Apr 1, 2026",
    submittedBy: "Tom Brown"
  },
  {
    id: "CMP-1006",
    title: "Broken Playground Equipment",
    description: "Swing set broken at community park.",
    status: "Resolved",
    priority: "Medium",
    department: "Parks & Recreation",
    location: "Community Park, NY",
    date: "Mar 28, 2026",
    submittedBy: "Emily Davis"
  },
  {
    id: "CMP-1007",
    title: "Illegal Dumping Near River",
    description: "Large amounts of trash dumped near the river bank.",
    status: "Pending",
    priority: "High",
    department: "Sanitation",
    location: "River Road, NY",
    date: "Mar 25, 2026",
    submittedBy: "Chris Wilson"
  },
  {
    id: "CMP-1008",
    title: "Traffic Signal Malfunction",
    description: "Traffic light stuck on red at busy intersection.",
    status: "In Progress",
    priority: "High",
    department: "Transportation",
    location: "5th & Main, NY",
    date: "Mar 22, 2026",
    submittedBy: "Lisa Anderson"
  },
]

const departments = [
  "All Departments",
  "Public Works",
  "Sanitation",
  "Transportation",
  "Code Enforcement",
  "Water & Sewer",
  "Parks & Recreation"
]

const locations = [
  "All Locations",
  "Main Avenue, NY",
  "Oak Street, NY",
  "Highway 101, NY",
  "Downtown, NY",
  "Central Park West, NY"
]

export default function AdminComplaints() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("All Departments")
  const [locationFilter, setLocationFilter] = useState("All Locations")
  const [selectedComplaints, setSelectedComplaints] = useState([])
  const [actionMenuOpen, setActionMenuOpen] = useState(null)

  const filteredComplaints = allComplaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         complaint.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         complaint.submittedBy.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || 
                         complaint.status.toLowerCase().replace(' ', '-') === statusFilter
    const matchesDepartment = departmentFilter === "All Departments" || 
                             complaint.department === departmentFilter
    const matchesLocation = locationFilter === "All Locations" || 
                           complaint.location === locationFilter
    return matchesSearch && matchesStatus && matchesDepartment && matchesLocation
  })

  const toggleSelectAll = () => {
    if (selectedComplaints.length === filteredComplaints.length) {
      setSelectedComplaints([])
    } else {
      setSelectedComplaints(filteredComplaints.map(c => c.id))
    }
  }

  const toggleSelect = (id) => {
    if (selectedComplaints.includes(id)) {
      setSelectedComplaints(selectedComplaints.filter(i => i !== id))
    } else {
      setSelectedComplaints([...selectedComplaints, id])
    }
  }

  return (
    <div className="min-h-screen">
      <Header title="All Complaints" />
      
      <main className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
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

            {/* Department Filter */}
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>

            {/* Location Filter */}
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            >
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Bulk Actions */}
          {selectedComplaints.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                {selectedComplaints.length} selected
              </span>
              <button className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                Assign Department
              </button>
              <button className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                Change Status
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredComplaints.length} of {allComplaints.length} complaints
          </p>
          <button className="flex items-center gap-2 text-sm text-primary hover:underline">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedComplaints.length === filteredComplaints.length && filteredComplaints.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-border"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Submitted By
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
                      <input
                        type="checkbox"
                        checked={selectedComplaints.includes(complaint.id)}
                        onChange={() => toggleSelect(complaint.id)}
                        className="rounded border-border"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm font-mono text-muted-foreground">{complaint.id}</span>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-card-foreground line-clamp-1 max-w-xs">
                        {complaint.title}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-muted-foreground">{complaint.submittedBy}</span>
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
                      <div className="relative">
                        <button
                          onClick={() => setActionMenuOpen(actionMenuOpen === complaint.id ? null : complaint.id)}
                          className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        
                        {actionMenuOpen === complaint.id && (
                          <div className="absolute right-0 top-full mt-1 w-48 rounded-lg border border-border bg-card shadow-lg z-10">
                            <div className="py-1">
                              <Link
                                href={`/admin/complaints/${complaint.id}`}
                                className="flex items-center gap-2 px-4 py-2 text-sm text-card-foreground hover:bg-muted transition-colors"
                              >
                                <Eye className="h-4 w-4" />
                                View Details
                              </Link>
                              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-card-foreground hover:bg-muted transition-colors">
                                <Building2 className="h-4 w-4" />
                                Assign Department
                              </button>
                              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-card-foreground hover:bg-muted transition-colors">
                                <RefreshCw className="h-4 w-4" />
                                Change Status
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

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
