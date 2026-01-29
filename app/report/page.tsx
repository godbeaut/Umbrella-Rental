import { useState } from 'react'

export default function ReportPage() {
  const [type, setType] = useState('OTHER')
  const [description, setDescription] = useState('')

  async function submit() {
    const res = await fetch('/api/issues/report', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type, description }) })
    const data = await res.json()
    if (!res.ok) alert(data.message)
    else alert('Report submitted')
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Report an issue</h2>
      <select className="mt-2 p-2 border" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="LOSS">Loss</option>
        <option value="DAMAGE">Damage</option>
        <option value="STATION_PROBLEM">Station problem</option>
        <option value="APP_BUG">App bug</option>
        <option value="OTHER">Other</option>
      </select>
      <textarea className="w-full p-2 border mt-2" rows={6} value={description} onChange={(e) => setDescription(e.target.value)} />
      <button className="btn mt-2" onClick={submit}>Submit</button>
    </div>
  )
}
