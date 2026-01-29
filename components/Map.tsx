'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

export default function Map({ onStationClick }: { onStationClick: (s: any) => void }) {
  const mapNode = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const [stations, setStations] = useState<any[]>([])

  useEffect(() => {
    async function fetchStations() {
      const res = await fetch('/api/stations')
      const data = await res.json()
      setStations(data)
    }
    fetchStations()
  }, [])

  useEffect(() => {
    if (!mapNode.current) return
    if (mapRef.current) return

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ''
    mapRef.current = new mapboxgl.Map({
      container: mapNode.current as HTMLElement,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [-0.1276, 51.5074],
      zoom: 11
    })

    return () => mapRef.current?.remove()
  }, [])

  useEffect(() => {
    if (!mapRef.current) return
    // Clear existing markers
    const map = mapRef.current
    ;(map.getLayer('stations') && map.removeLayer('stations'))

    stations.forEach((s) => {
      const el = document.createElement('div')
      el.className = 'bg-white p-1 rounded shadow text-sm'
      el.style.cursor = 'pointer'
      el.innerText = `${s.availableCount}/${s.capacity}`
      el.onclick = () => onStationClick(s)
      new mapboxgl.Marker(el).setLngLat([s.lng, s.lat]).addTo(map)
    })
  }, [stations, onStationClick])

  return <div ref={mapNode} style={{ height: 600 }} className="rounded" />
}
