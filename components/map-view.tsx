"use client"

import { useEffect, useRef, useState } from "react"
import { Item } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MapViewProps {
  items: Item[]
}

export function MapView({ items }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  
  useEffect(() => {
    // In a real application, you would initialize a map library here
    // such as Google Maps, Mapbox, or Leaflet
    const initMap = () => {
      if (!mapRef.current) return
      
      // This is a placeholder for map initialization
      const mapElement = mapRef.current
      mapElement.innerHTML = `
        <div class="bg-muted h-full flex items-center justify-center">
          <div class="text-center">
            <p class="text-muted-foreground">Map would render here with ${items.length} markers</p>
            <p class="text-xs text-muted-foreground mt-2">Using Google Maps, Mapbox, or Leaflet in production</p>
          </div>
        </div>
      `
    }
    
    initMap()
  }, [items])
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[500px]">
      <div className="md:col-span-2 h-full rounded-lg overflow-hidden border" ref={mapRef}></div>
      <div className="h-full overflow-y-auto">
        <h3 className="font-medium mb-4">Items on Map ({items.length})</h3>
        <div className="space-y-2">
          {items.map((item) => (
            <Card 
              key={item.id} 
              className={`cursor-pointer transition-colors ${selectedItem?.id === item.id ? 'border-primary' : ''}`}
              onClick={() => setSelectedItem(item)}
            >
              <CardContent className="p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium line-clamp-1">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.location}</p>
                  </div>
                  <Badge variant={item.type === "lost" ? "destructive" : "default"}>
                    {item.type === "lost" ? "Lost" : "Found"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
