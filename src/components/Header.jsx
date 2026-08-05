import React from 'react'

export default function Header({ title = 'Site', links = [] }) {
  return (
    <header className="site-header">
      <div className="container">
        <h1>{title}</h1>
        <nav>
          <ul className="nav-list">
            {links.map((l, i) => (
              <li key={i} className="nav-item">
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
