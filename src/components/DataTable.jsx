export default function DataTable({ columns, data, onEdit, onDelete }) {
  return (
    <table className="w-full border border-gray-300 mt-4">
      <thead>
        <tr className="bg-pink-200">
          {columns.map((col) => (
            <th key={col} className="p-2 border">{col}</th>
          ))}
          <th className="p-2 border">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id || JSON.stringify(row)} className="text-center">
            {columns.map((col) => (
              <td key={col} className="p-2 border">{String(row[col] ?? '')}</td>
            ))}
            <td className="p-2 border">
              <button onClick={() => onEdit(row)} className="px-2 py-1 bg-yellow-400 rounded mr-2">Edit</button>
              <button onClick={() => onDelete(row.id)} className="px-2 py-1 bg-red-500 text-white rounded">Hapus</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}