import { supabase } from '../supabaseClient'
import Navbar from '../components/Navbar'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'

export default function Reports() {
  const exportAbsensiExcel = async () => {
    const { data } = await supabase.from('absensi').select('*')
    const ws = XLSX.utils.json_to_sheet(data || [])
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Absensi')
    XLSX.writeFile(wb, 'absensi.xlsx')
  }

  const exportAbsensiPDF = async () => {
    const { data } = await supabase.from('absensi').select('*')
    const doc = new jsPDF()
    doc.text('Laporan Absensi', 10, 10)
    doc.text(JSON.stringify(data || [], null, 2), 10, 20)
    doc.save('absensi.pdf')
  }

  return (
    <div className="h-screen bg-pink-50">
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold text-pink-600 mb-4">Laporan</h1>
        <div className="bg-white p-4 rounded shadow">
          <button onClick={exportAbsensiExcel} className="mr-2 bg-pink-500 text-white px-3 py-2 rounded">Export Absensi (Excel)</button>
          <button onClick={exportAbsensiPDF} className="bg-gray-200 px-3 py-2 rounded">Export Absensi (PDF)</button>
        </div>
      </div>
    </div>
  )
}