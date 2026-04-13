"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { 
  Building2, 
  Plus, 
  Edit2, 
  Trash2, 
  Users, 
  FileText,
  X,
  Check
} from "lucide-react"

const initialDepartments = [
  {
    id: 1,
    name: "Public Works",
    description: "Handles infrastructure, roads, and public utilities",
    head: "Michael Roberts",
    members: 45,
    activeComplaints: 156,
    resolvedComplaints: 892,
    color: "#6366f1"
  },
  {
    id: 2,
    name: "Sanitation",
    description: "Waste management and garbage collection services",
    head: "Sarah Johnson",
    members: 32,
    activeComplaints: 89,
    resolvedComplaints: 654,
    color: "#22c55e"
  },
  {
    id: 3,
    name: "Transportation",
    description: "Traffic management and public transportation",
    head: "David Chen",
    members: 28,
    activeComplaints: 67,
    resolvedComplaints: 445,
    color: "#f59e0b"
  },
  {
    id: 4,
    name: "Code Enforcement",
    description: "Building codes and regulation compliance",
    head: "Emily Williams",
    members: 18,
    activeComplaints: 45,
    resolvedComplaints: 312,
    color: "#ef4444"
  },
  {
    id: 5,
    name: "Water & Sewer",
    description: "Water supply and sewage management",
    head: "James Wilson",
    members: 35,
    activeComplaints: 78,
    resolvedComplaints: 567,
    color: "#3b82f6"
  },
  {
    id: 6,
    name: "Parks & Recreation",
    description: "Public parks, playgrounds, and recreational facilities",
    head: "Lisa Anderson",
    members: 22,
    activeComplaints: 34,
    resolvedComplaints: 289,
    color: "#10b981"
  },
]

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState(initialDepartments)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingDepartment, setEditingDepartment] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    head: "",
    color: "#6366f1"
  })

  const openAddModal = () => {
    setEditingDepartment(null)
    setFormData({ name: "", description: "", head: "", color: "#6366f1" })
    setIsModalOpen(true)
  }

  const openEditModal = (dept) => {
    setEditingDepartment(dept)
    setFormData({
      name: dept.name,
      description: dept.description,
      head: dept.head,
      color: dept.color
    })
    setIsModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingDepartment) {
      setDepartments(departments.map(d => 
        d.id === editingDepartment.id 
          ? { ...d, ...formData }
          : d
      ))
    } else {
      setDepartments([...departments, {
        id: Date.now(),
        ...formData,
        members: 0,
        activeComplaints: 0,
        resolvedComplaints: 0
      }])
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this department?")) {
      setDepartments(departments.filter(d => d.id !== id))
    }
  }

  return (
    <div className="min-h-screen">
      <Header title="Department Management" />
      
      <main className="p-6 space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground">
              Manage departments and their assignments
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Department
          </button>
        </div>

        {/* Department Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${dept.color}20` }}
                  >
                    <Building2 className="h-6 w-6" style={{ color: dept.color }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">{dept.name}</h3>
                    <p className="text-xs text-muted-foreground">Head: {dept.head}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEditModal(dept)}
                    className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(dept.id)}
                    className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {dept.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                    <Users className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-lg font-semibold text-card-foreground">{dept.members}</p>
                  <p className="text-xs text-muted-foreground">Members</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-warning mb-1">
                    <FileText className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-lg font-semibold text-card-foreground">{dept.activeComplaints}</p>
                  <p className="text-xs text-muted-foreground">Active</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-success mb-1">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-lg font-semibold text-card-foreground">{dept.resolvedComplaints}</p>
                  <p className="text-xs text-muted-foreground">Resolved</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-card-foreground">
                  {editingDepartment ? "Edit Department" : "Add Department"}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">
                    Department Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Description</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">
                    Department Head <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.head}
                    onChange={(e) => setFormData({ ...formData, head: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Color</label>
                  <div className="flex gap-2">
                    {["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#3b82f6", "#10b981", "#8b5cf6", "#ec4899"].map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setFormData({ ...formData, color })}
                        className={`h-8 w-8 rounded-lg transition-transform ${
                          formData.color === color ? 'ring-2 ring-ring ring-offset-2 scale-110' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    {editingDepartment ? "Save Changes" : "Add Department"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
