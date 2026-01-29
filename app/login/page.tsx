import AuthButtons from '../../components/AuthButtons'

export default function LoginPage() {
  return (
    <div className="max-w-md">
      <h2 className="text-2xl font-bold mb-4">Sign in</h2>
      <p className="mb-4">Use Google/Facebook or demo login for quick testing.</p>
      <AuthButtons />

      <div className="mt-8 bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Phone login (stub)</h3>
        <p className="text-sm text-slate-600">Phone login is stubbed for MVP.</p>
        <input className="w-full p-2 border mt-2" placeholder="Phone number (demo)" />
        <button className="btn mt-2">Send code (stub)</button>
      </div>
    </div>
  )
}
