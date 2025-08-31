import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import dayjs from 'dayjs'

export default function AbsensiForm(){
  const [doctors, setDoctors] = useState([])
  const [selected, setSelected] = useState('')
  const [shift, setShift] = useState('morning')

  useEffect(()=>{ loadDoctors() },[])
  async function loadDoctors(){
    const { data } = await supabase.from('dokter').select('*')
    setDoctors(data || [])
  }

  function isWeekend(date){
    const d = dayjs(date).day()
    return d===0 || d===6
  }

  async function submitIn(){
    if(!selected) return alert('Pilih dokter')
    const date = dayjs().format('YYYY-MM-DD')
    if(isWeekend(date) && shift==='evening') return alert('Sabtu/Minggu hanya shift pagi')
    await supabase.from('absensi').insert([{ karyawan_id: selected, tanggal: date, jam_masuk: dayjs().format('HH:mm:ss') }])
    alert('Absensi masuk dicatat')
  }

  async function submitOut(){
    if(!selected) return alert('Pilih dokter')
    const date = dayjs().format('YYYY-MM-DD')
    const { data } = await supabase.from('absensi').select('*').eq('karyawan_id', selected).eq('tanggal', date).is('jam_pulang', null).limit(1).single()
    if(!data) return alert('Tidak ada catatan masuk hari ini')
    await supabase.from('absensi').update({ jam_pulang: dayjs().format('HH:mm:ss') }).eq('id', data.id)
    alert('Absensi pulang dicatat')
  }

  return (
    <div>
      <label>Dokter</label>
      <select className="w-full p-2 border rounded" value={selected} onChange={e=>setSelected(e.target.value)}>
        <option value="">-- pilih dokter --</option>
        {doctors.map(d=> <option key={d.id} value={d.id}>{d.nama}</option>)}
      </select>

      <div className="mt-3">
        <label>Shift</label>
        <select className="w-full p-2 border rounded" value={shift} onChange={e=>setShift(e.target.value)}>
          <option value="morning">09:00 - 15:00</option>
          <option value="evening">18:00 - 20:00</option>
        </select>
      </div>

      <div className="flex gap-2 mt-3">
        <button onClick={submitIn} className="py-2 px-3 bg-pink-500 text-white rounded">Absen Masuk</button>
        <button onClick={submitOut} className="py-2 px-3 bg-gray-100 rounded">Absen Pulang</button>
      </div>
    </div>
  )
}