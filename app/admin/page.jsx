"use client"

import { Header } from "@/components/dashboard/header"
import { StatCard } from "@/components/dashboard/stat-card"
import { ComplaintCard } from "@/components/dashboard/complaint-card"
import { FileText, Clock, CheckCircle, AlertCircle, TrendingUp } from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts"

const stats = [
  { title: "Total Complaints", value: "1,284", icon: FileText, trend: "up", trendValue: "+12% this month" },
  { title: "Pending", value: "156", icon: Clock, trend: "down", trendValue: "-8% from last week" },
  { title: "In Progress", value: "89", icon: AlertCircle },
  { title: "Resolved", value: "1,039", icon: CheckCircle, trend: "up", trendValue: "+15% this month" },
]

const complaintsOverTime = [
  { month: "Jan", complaints: 65, resolved: 58 },
  { month: "Feb", complaints: 78, resolved: 72 },
  { month: "Mar", complaints: 90, resolved: 85 },
  { month: "Apr", complaints: 81, resolved: 78 },
  { month: "May", complaints: 95, resolved: 88 },
  { month: "Jun", complaints: 110, resolved: 102 },
  { month: "Jul", complaints: 125, resolved: 118 },
]

const departmentData = [
  { name: "Public Works", value: 320, color: "var(--chart-1)" },
  { name: "Sanitation", value: 280, color: "var(--chart-2)" },
  { name: "Transportation", value: 220, color: "var(--chart-3)" },
  { name: "Code Enforcement", value: 180, color: "var(--chart-4)" },
  { name: "Others", value: 284, color: "var(--chart-5)" },
]

const locationData = [
  { area: "Downtown", complaints: 245 },
  { area: "Midtown", complaints: 198 },
  { area: "Uptown", complaints: 167 },
  { area: "East Side", complaints: 145 },
  { area: "West Side", complaints: 132 },
  { area: "South End", complaints: 98 },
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
    status: "Pending",
    priority: "High",
    department: "Transportation",
    location: "Highway 101, NY",
    date: "Apr 5, 2026"
  },
]

export default function AdminDashboard() {
  return (
    <div className="min-h-screen">
      <Header title="Admin Dashboard" />
      
      <main className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Complaints Over Time */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-card-foreground">Complaints Over Time</h3>
                <p className="text-sm text-muted-foreground">Monthly complaint trends</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Submitted</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-success" />
                  <span className="text-muted-foreground">Resolved</span>
                </div>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={complaintsOverTime}>
                  <defs>
                    <linearGradient id="colorComplaints" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      color: 'var(--card-foreground)'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="complaints"
                    stroke="var(--chart-1)"
                    fillOpacity={1}
                    fill="url(#colorComplaints)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    stroke="var(--chart-3)"
                    fillOpacity={1}
                    fill="url(#colorResolved)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Distribution */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">Department Distribution</h3>
              <p className="text-sm text-muted-foreground">Complaints by department</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      color: 'var(--card-foreground)'
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value) => (
                      <span style={{ color: 'var(--card-foreground)', fontSize: '12px' }}>{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Location Heatmap / Bar Chart */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-card-foreground">Complaints by Location</h3>
              <p className="text-sm text-muted-foreground">Geographic distribution of complaints</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary">
              <TrendingUp className="h-4 w-4" />
              <span>Downtown has highest volume</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={locationData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis dataKey="area" type="category" stroke="var(--muted-foreground)" fontSize={12} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    color: 'var(--card-foreground)'
                  }}
                />
                <Bar dataKey="complaints" fill="var(--chart-1)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Complaints */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recent Complaints</h2>
            <a href="/admin/complaints" className="text-sm text-primary hover:underline">
              View all
            </a>
          </div>
          
          <div className="grid gap-4">
            {recentComplaints.map((complaint) => (
              <ComplaintCard 
                key={complaint.id} 
                complaint={complaint} 
                href={`/admin/complaints/${complaint.id}`}
                showActions
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
