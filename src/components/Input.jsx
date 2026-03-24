import './Input.css'

export const Input = ({ label, error, ...props }) => (
  <div className="input-group">
    {label && <label className="input-label">{label}</label>}
    <input className={`input ${error ? 'input-error' : ''}`} {...props} />
    {error && <span className="input-error-text">{error}</span>}
  </div>
)

export const TextArea = ({ label, error, rows = 4, ...props }) => (
  <div className="input-group">
    {label && <label className="input-label">{label}</label>}
    <textarea
      className={`input input-textarea ${error ? 'input-error' : ''}`}
      rows={rows}
      {...props}
    />
    {error && <span className="input-error-text">{error}</span>}
  </div>
)

export const Select = ({ label, error, options, ...props }) => (
  <div className="input-group">
    {label && <label className="input-label">{label}</label>}
    <select className={`input ${error ? 'input-error' : ''}`} {...props}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {error && <span className="input-error-text">{error}</span>}
  </div>
)
