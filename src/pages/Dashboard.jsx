import Navbar from '../components/Navbar'
import AbsensiForm from '../components/AbsensiForm'

export default function Dashboard() {
  return (
    <div className="h-screen bg-pink-50">
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold text-pink-600">Dashboard Klinik</h1>
        <p className="mt-2">Halaman utama absensi dan manajemen klinik.</p>

        <div className="mt-6">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-2">Form Absensi Dokter (Admin)</h2>
            <AbsensiForm />
          </div>
        </div>
      </div>
    </div>
  )
}