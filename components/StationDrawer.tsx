'use client'

import { useState } from 'react'

export default function StationDrawer({ station, onPickUp, onReturn, userHasOpenRental }: any) {
  if (!station) return null

  return (
    <div className="p-4 bg-white rounded shadow mt-4">
      <h3 className="text-lg font-bold">{station.name}</h3>
      <p className="text-sm text-slate-600">{station.address}</p>
      <p className="mt-2">Hours: {station.hours}</p>
      <p className="mt-1">Available: <strong>{station.availableCount}</strong> / {station.capacity}</p>
      <div className="flex gap-2 mt-4">
        <button className="btn" onClick={() => onPickUp(station)} disabled={station.availableCount === 0 || userHasOpenRental}>Pick up here</button>
        <button className="btn-ghost" onClick={() => onReturn(station)} disabled={!userHasOpenRental}>Return here</button>
      </div>
    </div>
  )
}
