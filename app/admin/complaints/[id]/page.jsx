"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { MapPreview } from "@/components/dashboard/map-preview"
import { 
  ArrowLeft, 
  Calendar, 
  Building2, 
  MapPin, 
  FileText, 
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  MessageSquare,
  Send
} from "lucide-react"
import Link from "next/link"
import { use } from "react"

const getComplaint = (id) => ({
  id: id,
  title: "Street Light Not Working on Main Avenue",
  description: "The street light near the intersection of Main Avenue and 5th Street has been out for two weeks. This is causing safety concerns for pedestrians and drivers, especially during evening hours. The light was working fine before but suddenly stopped working. I have noticed some other residents in the area have also been affected by this issue.",
  status: "In Progress",
  priority: "High",
  department: "Public Works",
  location: "Main Avenue & 5th Street, New York, NY 10001",
  date: "Apr 10, 2026",
  submittedBy: {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567"
  },
  coordinates: { lat: 40.7128, lng: -74.0060 },
  attachments: [
    { name: "street_light_photo.jpg", size: "2.4 MB", type: "image" },
    { name: "location_map.pdf", size: "156 KB", type: "document" },
  ],
  timeline: [
    { 
      status: "Submitted", 
      date: "Apr 10, 2026 at 9:30 AM", 
      description: "Complaint submitted by user",
      icon: FileText,
      user: "John Doe"
    },
    { 
      status: "Received", 
      date: "Apr 10, 2026 at 10:15 AM", 
      description: "Complaint received and logged",
      icon: CheckCircle,
      user: "System"
    },
    { 
      status: "Assigned", 
      date: "Apr 10, 2026 at 2:00 PM", 
      description: "Assigned to Public Works Department",
      icon: Building2,
      user: "Admin Sarah"
    },
    { 
      status: "In Progress", 
      date: "Apr 11, 2026 at 8:00 AM", 
      description: "Work order created, technician assigned",
      icon: Clock,
      user: "Mike Johnson"
    },
  ],
  comments: [
    {
      id: 1,
      user: "Admin Sarah",
      role: "Administrator",
      message: "Assigned to Public Works department. Technician will be dispatched within 24 hours.",
      date: "Apr 10, 2026 at 2:05 PM"
    },
    {
      id: 2,
      user: "Mike Johnson",
      role: "Technician",
      message: "Inspected the site. The light fixture needs replacement. Parts ordered.",
      date: "Apr 11, 2026 at 9:30 AM"
    }
  ]
})

const departments = [
  "Public Works",
  "Sanitation",
  "Transportation",
  "Code Enforcement",
  "Water & Sewer",
  "Parks & Recreation"
]

export default function AdminComplaintDetail({ params }) {
  const resolvedParams = use(params)
  const complaint = getComplaint(resolvedParams.id)
  const [newComment, setNewComment] = useState("")
  const [selectedStatus, setSelectedStatus] = useState(complaint.status)
  const [selectedDepartment, setSelectedDepartment] = useState(complaint.department)

  return (
    <div className="min-h-screen">
      <Header title="Complaint Details" />
      
      <main className="p-6 space-y-6">
        {/* Back Button */}
        <Link
          href="/admin/complaints"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Complaints
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Complaint Info Card */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-sm font-mono text-muted-foreground">{complaint.id}</span>
                  <h1 className="text-xl font-bold text-card-foreground mt-1">{complaint.title}</h1>
                </div>
                <div className="flex gap-2">
                  <StatusBadge status={complaint.status} />
                  <StatusBadge status={complaint.priority} />
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{complaint.description}</p>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Department</p>
                    <p className="font-medium text-card-foreground">{complaint.department}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Submitted</p>
                    <p className="font-medium text-card-foreground">{complaint.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm sm:col-span-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium text-card-foreground">{complaint.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Submitter Info */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Submitted By</h2>
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-card-foreground">{complaint.submittedBy.name}</p>
                  <p className="text-sm text-muted-foreground">{complaint.submittedBy.email}</p>
                  <p className="text-sm text-muted-foreground">{complaint.submittedBy.phone}</p>
                </div>
              </div>
            </div>

            {/* Location Map */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Location</h2>
              <MapPreview location={{ ...complaint.coordinates, address: complaint.location }} />
            </div>

            {/* Attachments */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Attachments</h2>
              <div className="space-y-3">
                {complaint.attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{file.size}</p>
                      </div>
                    </div>
                    <button className="text-sm text-primary hover:underline">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Comments & Notes</h2>
              
              <div className="space-y-4 mb-6">
                {complaint.comments.map((comment) => (
                  <div key={comment.id} className="rounded-lg bg-muted/30 p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-card-foreground">{comment.user}</p>
                          <p className="text-xs text-muted-foreground">{comment.role}</p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{comment.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-10">{comment.message}</p>
                  </div>
                ))}
              </div>

              {/* Add Comment */}
              <div className="flex gap-3">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment or note..."
                  rows={2}
                  className="flex-1 rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                <button className="self-end rounded-lg bg-primary p-2.5 text-primary-foreground hover:bg-primary/90 transition-colors">
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Actions</h2>
              
              <div className="space-y-4">
                {/* Status Update */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Update Status</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                {/* Department Assignment */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Assign Department</label>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                  >
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <button className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  Save Changes
                </button>

                <div className="border-t border-border pt-4">
                  <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-success px-4 py-2.5 text-sm font-medium text-success-foreground hover:bg-success/90 transition-colors">
                    <CheckCircle className="h-4 w-4" />
                    Mark as Resolved
                  </button>
                </div>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Activity Timeline</h2>
              
              <div className="relative">
                {complaint.timeline.map((event, index) => (
                  <div key={index} className="relative pb-6 last:pb-0">
                    {index < complaint.timeline.length - 1 && (
                      <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-border" />
                    )}
                    
                    <div className="flex gap-4">
                      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
                        index === complaint.timeline.length - 1 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        <event.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-card-foreground">{event.status}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{event.date}</p>
                        <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                        <p className="text-xs text-primary mt-1">by {event.user}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
