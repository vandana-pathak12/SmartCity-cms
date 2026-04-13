"use client"

import { Header } from "@/components/dashboard/header"
import { StatCard } from "@/components/dashboard/stat-card"
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Users, 
  Target,
  Zap
} from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts"

const performanceStats = [
  { title: "Avg Resolution Time", value: "2.4 days", icon: Clock, trend: "down", trendValue: "-18% from last month" },
  { title: "Resolution Rate", value: "94.2%", icon: Target, trend: "up", trendValue: "+3.5% this month" },
  { title: "Active Users", value: "12,485", icon: Users, trend: "up", trendValue: "+8% this month" },
  { title: "Response Time", value: "< 4 hrs", icon: Zap, trend: "up", trendValue: "Improved by 25%" },
]

const monthlyTrends = [
  { month: "Jan", submitted: 450, resolved: 420, pending: 30 },
  { month: "Feb", submitted: 520, resolved: 495, pending: 55 },
  { month: "Mar", submitted: 610, resolved: 580, pending: 85 },
  { month: "Apr", submitted: 580, resolved: 560, pending: 105 },
  { month: "May", submitted: 680, resolved: 650, pending: 135 },
  { month: "Jun", submitted: 720, resolved: 700, pending: 155 },
]

const departmentPerformance = [
  { department: "Public Works", avgTime: 2.1, satisfaction: 4.5, volume: 320 },
  { department: "Sanitation", avgTime: 1.8, satisfaction: 4.7, volume: 280 },
  { department: "Transportation", avgTime: 3.2, satisfaction: 4.2, volume: 220 },
  { department: "Code Enforcement", avgTime: 4.5, satisfaction: 3.9, volume: 180 },
  { department: "Parks & Rec", avgTime: 2.5, satisfaction: 4.6, volume: 150 },
]

const priorityBreakdown = [
  { name: "Low", value: 45, color: "var(--chart-3)" },
  { name: "Medium", value: 35, color: "var(--chart-4)" },
  { name: "High", value: 20, color: "var(--chart-5)" },
]

const hourlyDistribution = [
  { hour: "6am", complaints: 12 },
  { hour: "8am", complaints: 45 },
  { hour: "10am", complaints: 78 },
  { hour: "12pm", complaints: 65 },
  { hour: "2pm", complaints: 82 },
  { hour: "4pm", complaints: 70 },
  { hour: "6pm", complaints: 55 },
  { hour: "8pm", complaints: 35 },
  { hour: "10pm", complaints: 18 },
]

const satisfactionData = [
  { subject: "Response Time", A: 85 },
  { subject: "Resolution Quality", A: 92 },
  { subject: "Communication", A: 78 },
  { subject: "Professionalism", A: 95 },
  { subject: "Follow-up", A: 72 },
  { subject: "Overall", A: 88 },
]

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen">
      <Header title="Analytics" />
      
      <main className="p-6 space-y-6">
        {/* Performance Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {performanceStats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Monthly Trends */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">Monthly Trends</h3>
              <p className="text-sm text-muted-foreground">Complaints submission and resolution patterns</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrends}>
                  <defs>
                    <linearGradient id="colorSubmitted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorResolved2" x1="0" y1="0" x2="0" y2="1">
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
                    dataKey="submitted"
                    stroke="var(--chart-1)"
                    fillOpacity={1}
                    fill="url(#colorSubmitted)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    stroke="var(--chart-3)"
                    fillOpacity={1}
                    fill="url(#colorResolved2)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Satisfaction Radar */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">Satisfaction Metrics</h3>
              <p className="text-sm text-muted-foreground">User satisfaction across categories</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={satisfactionData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} />
                  <Radar
                    name="Satisfaction"
                    dataKey="A"
                    stroke="var(--chart-1)"
                    fill="var(--chart-1)"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      color: 'var(--card-foreground)'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Hourly Distribution */}
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">Hourly Distribution</h3>
              <p className="text-sm text-muted-foreground">When complaints are submitted</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="hour" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      color: 'var(--card-foreground)'
                    }}
                  />
                  <Bar dataKey="complaints" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Priority Breakdown */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">Priority Breakdown</h3>
              <p className="text-sm text-muted-foreground">Distribution by priority level</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={priorityBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {priorityBreakdown.map((entry, index) => (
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
                    formatter={(value) => `${value}%`}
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

        {/* Department Performance Table */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-card-foreground">Department Performance</h3>
            <p className="text-sm text-muted-foreground">Comparison of department metrics</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Avg Resolution (days)
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Satisfaction
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Total Volume
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Trend
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {departmentPerformance.map((dept, index) => (
                  <tr key={index} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-4">
                      <span className="text-sm font-medium text-card-foreground">{dept.department}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-sm font-medium ${
                        dept.avgTime <= 2 ? 'text-success' : dept.avgTime <= 3 ? 'text-warning' : 'text-destructive'
                      }`}>
                        {dept.avgTime} days
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full max-w-20">
                          <div 
                            className="h-full bg-primary rounded-full" 
                            style={{ width: `${(dept.satisfaction / 5) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">{dept.satisfaction}/5</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-muted-foreground">{dept.volume}</span>
                    </td>
                    <td className="px-4 py-4">
                      {index % 2 === 0 ? (
                        <div className="flex items-center gap-1 text-success">
                          <TrendingUp className="h-4 w-4" />
                          <span className="text-sm">+5%</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-destructive">
                          <TrendingDown className="h-4 w-4" />
                          <span className="text-sm">-2%</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
