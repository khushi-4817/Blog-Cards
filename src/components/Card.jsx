import React from 'react'
import Button from './Button'

export default function Card({ title, content, image, onRemove, children }) {
  return (
    <article className="card">
      {image && (
        <div className="card-media">
          <img src={image} alt={title} />
        </div>
      )}
      <div className="card-body">
        <h3>{title}</h3>
        <p>{content}</p>
        <div className="card-actions">
          {children}
          <Button variant="danger" onClick={onRemove}>
            Remove
          </Button>
        </div>
      </div>
    </article>
  )
}
