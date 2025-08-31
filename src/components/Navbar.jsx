import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-pink-500 text-white p-4 flex justify-between">
      <span className="font-bold">Klinik Absensi</span>
      <div className="flex gap-4">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/admin" className="hover:underline">Admin</Link>
        <Link to="/reports" className="hover:underline">Laporan</Link>
      </div>
    </nav>
  )
}