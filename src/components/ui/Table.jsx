export const Table = ({ columns = [], data = [], empty, rowKey = 'id' }) => (
  <div className="card p-0 overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="table-head">{c.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-10 text-center text-ink-400 text-sm">
                {empty || 'لا توجد بيانات لعرضها'}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={row[rowKey]} className="hover:bg-ink-50/60 transition">
                {columns.map((c) => (
                  <td key={c.key} className="table-cell">
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
)
