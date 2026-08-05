import React from 'react'

export default function Footer({ author = 'Khushi Wanjari', year = new Date().getFullYear() }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <small>
          © {year} {author}
        </small>
      </div>
    </footer>
  )
}
