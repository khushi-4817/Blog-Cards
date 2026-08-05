import React, { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Button from './components/Button'
import Form from './components/Form'

export default function App() {
  const [cards, setCards] = useState([])
  const [nextId, setNextId] = useState(1)

  function addCard(data) {
    const newCard = {
      id: nextId,
      title: data.title || 'Untitled Card',
      content: data.content || 'No description provided yet.',
      image: data.image || ''
    }
    setCards(prev => [newCard, ...prev])
    setNextId(n => n + 1)
  }

  function removeCard(id) {
    setCards(prev => prev.filter(c => c.id !== id))
  }

  function openCard(card) {
    alert(`Open card: ${card.title}\n\n${card.content}`)
  }

  return (
    <div className="app">
      <Header
        title="Component Library"
        links={[{ label: 'Home', href: '#top' }, { label: 'Docs', href: '#docs' }]}
      />

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">React UI demo</p>
              <h2>Build reusable content cards in seconds</h2>
              <p className="hero-copy">
                Add cards with a title and description, then manage them from the preview area below. The primary action is a quick demo button that adds a starter card instantly.
              </p>
              <Button
                variant="primary"
                onClick={() =>
                  addCard({
                    title: 'Starter Card',
                    content: 'This card was added by the primary action.'
                  })
                }
              >
                Add sample card
              </Button>
            </div>

            <div className="hero-panel">
              <Form
                fields={[{ name: 'title', label: 'Title' }, { name: 'content', label: 'Content' }]}
                onSubmit={addCard}
              />
            </div>
          </div>
        </section>

        <section className="content-section">
          <div className="container section-header">
            <div>
              <h3>Card preview</h3>
              <p className="intro">
                Cards appear here as you add them. Use the Remove button to delete cards and the Open button to simulate a secondary action.
              </p>
            </div>
          </div>

          <div className="container cards-wrap">
            <div className="cards">
              {cards.length === 0 ? (
                <div className="cards-empty">
                  <p>No cards yet. Add one with the form or click the primary button above to start with a sample card.</p>
                </div>
              ) : (
                cards.map(card => (
                  <Card
                    key={card.id}
                    title={card.title}
                    content={card.content}
                    image={card.image}
                    onRemove={() => removeCard(card.id)}
                  >
                    <Button variant="secondary" onClick={() => openCard(card)}>
                      Open
                    </Button>
                  </Card>
                ))
              )}
            </div>
          </div>
        </section>

        <section id="docs" className="docs">
          <div className="container docs-panel">
            <h3>Docs</h3>
            <p>
              Home scrolls to the top of the page. Docs scrolls to this section. The primary action adds a starter card so visitors can quickly see the layout without typing anything.
            </p>
            <ul>
              <li>
                <strong>Primary action:</strong> adds a starter card for a quick preview.
              </li>
              <li>
                <strong>Form submit:</strong> creates a new card with your title and content.
              </li>
              <li>
                <strong>Open button:</strong> demonstrates a secondary card action.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
