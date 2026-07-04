export const Input = ({ label, error, className = '', ...props }) => (
  <div className={className}>
    {label && <label className="label">{label}</label>}
    <input className={`input ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`} {...props} />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
)

export const Textarea = ({ label, error, className = '', ...props }) => (
  <div className={className}>
    {label && <label className="label">{label}</label>}
    <textarea
      className={`input min-h-[100px] ${error ? 'border-red-400' : ''}`}
      {...props}
    />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
)

export const Select = ({ label, options = [], error, className = '', ...props }) => (
  <div className={className}>
    {label && <label className="label">{label}</label>}
    <select className={`input ${error ? 'border-red-400' : ''}`} {...props}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
)
