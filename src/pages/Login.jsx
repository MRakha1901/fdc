import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [file, setFile] = useState(null)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    // For now, simple redirect. Replace with supabase auth as needed.
    navigate('/dashboard')
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) return alert('Pilih file .png')
    const fileName = `logos/${Date.now()}_${file.name}`
    const { error } = await supabase.storage.from('clinic-assets').upload(fileName, file)
    if (error) return alert('Upload gagal: ' + error.message)
    alert('Logo diupload ke storage (cek Supabase)')
  }

  return (
    <div className="flex h-screen items-center justify-center bg-pink-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h1 className="text-2xl font-bold text-center text-pink-500 mb-4">Klinik Absensi</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 border rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 border rounded"
          />
          <button type="submit" className="bg-pink-500 text-white py-2 rounded hover:bg-pink-600">
            Login
          </button>
        </form>

        <hr className="my-4" />

        <form onSubmit={handleUpload} className="space-y-2">
          <label className="text-sm">Upload logo (.png)</label>
          <input type="file" accept="image/png" onChange={(e)=>setFile(e.target.files?.[0]||null)} />
          <button className="py-2 px-3 rounded bg-gray-100">Upload logo</button>
        </form>
      </div>
    </div>
  )
}