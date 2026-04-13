"use client"

import { Header } from "@/components/dashboard/header"
import { StatCard } from "@/components/dashboard/stat-card"
import { ComplaintCard } from "@/components/dashboard/complaint-card"
import { FileText, Clock, CheckCircle, AlertCircle } from "lucide-react"

const stats = [
  { title: "Total Complaints", value: "24", icon: FileText, trend: "up", trendValue: "+12% this month" },
  { title: "Pending", value: "8", icon: Clock, trend: "down", trendValue: "-5% from last week" },
  { title: "Resolved", value: "14", icon: CheckCircle, trend: "up", trendValue: "+20% this month" },
  { title: "In Progress", value: "2", icon: AlertCircle },
]

const recentComplaints = [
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
]

export default function UserDashboard() {
  return (
    <div className="min-h-screen">
      <Header title="Dashboard" />
      
      <main className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Recent Complaints */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recent Complaints</h2>
            <a href="/user/complaints" className="text-sm text-primary hover:underline">
              View all
            </a>
          </div>
          
          <div className="grid gap-4">
            {recentComplaints.map((complaint) => (
              <ComplaintCard 
                key={complaint.id} 
                complaint={complaint} 
                href={`/user/complaints/${complaint.id}`}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
