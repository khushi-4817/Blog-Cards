import React from 'react'

export default function Button({ variant = 'default', children, onClick, type = 'button' }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick} type={type}>
      {children}
    </button>
  )
}
