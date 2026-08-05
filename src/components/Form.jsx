import React, { useState } from 'react'
import Button from './Button'

export default function Form({ fields = [{ name: 'text', label: 'Text' }], onSubmit }) {
  const initial = fields.reduce((acc, f) => ({ ...acc, [f.name]: '' }), {})
  const [values, setValues] = useState(initial)

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit && onSubmit(values)
    setValues(initial)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {fields.map(f => (
        <label key={f.name} className="form-field">
          <span className="label-text">{f.label || f.name}</span>
          <input name={f.name} value={values[f.name]} onChange={handleChange} />
        </label>
      ))}
      <Button type="submit" variant="primary">
        Add
      </Button>
    </form>
  )
}
