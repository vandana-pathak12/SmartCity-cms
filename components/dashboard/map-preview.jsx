"use client"

import { MapPin, Navigation, Crosshair } from "lucide-react"
import { useState } from "react"

export function MapPreview({ location, onLocationSelect, editable = false }) {
  const [coordinates, setCoordinates] = useState(location || { lat: 40.7128, lng: -74.0060 })
  const [address, setAddress] = useState(location?.address || "")
  const [detecting, setDetecting] = useState(false)

  const detectLocation = () => {
    setDetecting(true)
    // Simulating GPS detection
    setTimeout(() => {
      const newLocation = {
        lat: 40.7128 + (Math.random() - 0.5) * 0.1,
        lng: -74.0060 + (Math.random() - 0.5) * 0.1,
        address: "123 Main Street, New York, NY 10001"
      }
      setCoordinates(newLocation)
      setAddress(newLocation.address)
      if (onLocationSelect) {
        onLocationSelect(newLocation)
      }
      setDetecting(false)
    }, 1500)
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Map visualization */}
      <div className="relative h-48 bg-muted">
        {/* Grid pattern to simulate map */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(var(--primary), 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(var(--primary), 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Roads simulation */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted-foreground/20" />
          <div className="absolute top-0 bottom-0 left-1/3 w-1 bg-muted-foreground/20" />
          <div className="absolute top-0 bottom-0 right-1/4 w-0.5 bg-muted-foreground/10" />
          <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-muted-foreground/10" />
        </div>

        {/* Location pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
          <div className="relative">
            <div className="h-10 w-10 rounded-full bg-primary/20 animate-ping absolute" />
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 bg-primary" />
          </div>
        </div>

        {/* Coordinates display */}
        <div className="absolute bottom-2 left-2 rounded-lg bg-card/90 backdrop-blur px-2 py-1 text-xs font-mono text-muted-foreground">
          {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
        </div>
      </div>

      {/* Controls */}
      {editable && (
        <div className="p-4 space-y-3">
          <div className="flex gap-2">
            <button
              onClick={detectLocation}
              disabled={detecting}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {detecting ? (
                <>
                  <Crosshair className="h-4 w-4 animate-spin" />
                  Detecting...
                </>
              ) : (
                <>
                  <Navigation className="h-4 w-4" />
                  Auto-detect Location
                </>
              )}
            </button>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-card-foreground">Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter address manually..."
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            />
          </div>
        </div>
      )}

      {!editable && address && (
        <div className="p-4 border-t border-border">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
            <p className="text-sm text-card-foreground">{address}</p>
          </div>
        </div>
      )}
    </div>
  )
}
