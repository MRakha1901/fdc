import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import Navbar from '../components/Navbar'
import DataTable from '../components/DataTable'

export default function AdminPanel() {
  const [tab, setTab] = useState("karyawan")
  const [data, setData] = useState([])
  const [form, setForm] = useState({})
  const [editing, setEditing] = useState(null)

  useEffect(() => { fetchData() }, [tab])

  const fetchData = async () => {
    const { data, error } = await supabase.from(tab).select("*")
    if (error) console.error(error)
    else setData(data || [])
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (editing) {
      await supabase.from(tab).update(form).eq("id", editing)
    } else {
      await supabase.from(tab).insert([form])
    }
    setForm({}); setEditing(null); fetchData()
  }

  const handleEdit = (row) => { setForm(row); setEditing(row.id) }
  const handleDelete = async (id) => { await supabase.from(tab).delete().eq("id", id); fetchData() }

  const columns = data.length > 0 ? Object.keys(data[0]) : []

  return (
    <div className="h-screen bg-pink-50">
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold text-pink-600 mb-4">Admin Panel</h1>

        <div className="flex gap-2 mb-4">
          {["karyawan", "dokter", "absensi", "payroll", "pengeluaran"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded ${tab === t ? "bg-pink-500 text-white" : "bg-gray-200"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4">
          <div className="grid grid-cols-2 gap-2">
            {columns.filter(c => c !== "id").map((col) => (
              <input
                key={col}
                name={col}
                value={form[col] || ""}
                onChange={handleChange}
                placeholder={col}
                className="p-2 border rounded"
              />
            ))}
          </div>
          <button type="submit" className="mt-2 bg-pink-500 text-white px-4 py-2 rounded">
            {editing ? "Update" : "Tambah"}
          </button>
        </form>

        <DataTable columns={columns} data={data} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  )
}