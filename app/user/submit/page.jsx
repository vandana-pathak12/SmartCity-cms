"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { MapPreview } from "@/components/dashboard/map-preview"
import { 
  Sparkles, 
  Upload, 
  AlertCircle, 
  CheckCircle, 
  Loader2,
  Wand2,
  X
} from "lucide-react"

const departments = [
  "Public Works",
  "Sanitation",
  "Transportation",
  "Code Enforcement",
  "Parks & Recreation",
  "Water & Sewer",
  "Building Services",
  "Other"
]

export default function SubmitComplaint() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "medium",
    location: null
  })
  const [files, setFiles] = useState([])
  const [aiSuggestions, setAiSuggestions] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleDescriptionChange = (e) => {
    const description = e.target.value
    setFormData({ ...formData, description })
    
    // Simulate AI analysis after typing stops
    if (description.length > 50) {
      setAnalyzing(true)
      setTimeout(() => {
        setAiSuggestions({
          category: "Public Works",
          urgency: description.toLowerCase().includes('danger') || description.toLowerCase().includes('urgent') ? "high" : "medium",
          suggestion: "Consider adding specific details about the exact location and time when the issue occurs for faster resolution."
        })
        setAnalyzing(false)
      }, 1500)
    } else {
      setAiSuggestions(null)
    }
  }

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files)
    setFiles([...files, ...newFiles])
  }

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const applyAiSuggestion = (type) => {
    if (type === 'category' && aiSuggestions?.category) {
      setFormData({ ...formData, category: aiSuggestions.category })
    }
    if (type === 'priority' && aiSuggestions?.urgency) {
      setFormData({ ...formData, priority: aiSuggestions.urgency })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Header title="Submit Complaint" />
        <main className="p-6">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-2xl border border-success/20 bg-success/5 p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Complaint Submitted Successfully!</h2>
              <p className="mt-2 text-muted-foreground">
                Your complaint has been registered with ID <span className="font-mono font-semibold text-foreground">#CMP-1005</span>
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                You can track the status of your complaint in the My Complaints section.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="/user/complaints"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  View My Complaints
                </a>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ title: "", description: "", category: "", priority: "medium", location: null })
                    setFiles([])
                    setAiSuggestions(null)
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  Submit Another Complaint
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header title="Submit Complaint" />
      
      <main className="p-6">
        <div className="mx-auto max-w-4xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info Card */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Complaint Details</h2>
              
              <div className="space-y-4">
                {/* Title */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">
                    Complaint Title <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Brief title describing the issue..."
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-shadow"
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">
                    Description <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={handleDescriptionChange}
                    placeholder="Provide detailed information about the issue..."
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-shadow resize-none"
                  />
                  
                  {/* AI Analysis Indicator */}
                  {analyzing && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      AI is analyzing your complaint...
                    </div>
                  )}
                </div>

                {/* AI Suggestions */}
                {aiSuggestions && !analyzing && (
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-primary">
                      <Sparkles className="h-4 w-4" />
                      AI Suggestions
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="flex items-center justify-between rounded-lg bg-card p-3 border border-border">
                        <div>
                          <p className="text-xs text-muted-foreground">Suggested Category</p>
                          <p className="text-sm font-medium text-card-foreground">{aiSuggestions.category}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => applyAiSuggestion('category')}
                          className="rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between rounded-lg bg-card p-3 border border-border">
                        <div>
                          <p className="text-xs text-muted-foreground">Detected Urgency</p>
                          <p className={`text-sm font-medium capitalize ${
                            aiSuggestions.urgency === 'high' ? 'text-destructive' : 'text-warning'
                          }`}>{aiSuggestions.urgency}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => applyAiSuggestion('priority')}
                          className="rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                    </div>

                    {aiSuggestions.suggestion && (
                      <div className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Wand2 className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                        <p>{aiSuggestions.suggestion}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Category & Priority */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">
                      Category / Department <span className="text-destructive">*</span>
                    </label>
                    <select
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-shadow"
                    >
                      <option value="">Select department...</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Priority</label>
                    <div className="flex gap-2">
                      {['low', 'medium', 'high'].map((priority) => (
                        <button
                          key={priority}
                          type="button"
                          onClick={() => setFormData({ ...formData, priority })}
                          className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium capitalize transition-all ${
                            formData.priority === priority
                              ? priority === 'high' 
                                ? 'border-destructive bg-destructive/10 text-destructive'
                                : priority === 'medium'
                                ? 'border-warning bg-warning/10 text-warning'
                                : 'border-success bg-success/10 text-success'
                              : 'border-border text-muted-foreground hover:bg-muted'
                          }`}
                        >
                          {priority}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Location</h2>
              <MapPreview 
                editable 
                onLocationSelect={(location) => setFormData({ ...formData, location })}
              />
            </div>

            {/* File Upload Card */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Attachments</h2>
              
              <div className="space-y-4">
                <label className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors">
                  <Upload className="h-10 w-10 text-muted-foreground mb-3" />
                  <p className="text-sm font-medium text-card-foreground">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PNG, JPG, PDF up to 10MB
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                {files.length > 0 && (
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Upload className="h-5 w-5 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-card-foreground truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {(file.size / 1024).toFixed(1)} KB
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-end gap-4">
              <button
                type="button"
                className="rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                Save as Draft
              </button>
              <button
                type="submit"
                className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Submit Complaint
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
