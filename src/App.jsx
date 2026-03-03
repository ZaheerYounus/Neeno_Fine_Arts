import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Shop from './components/Shop'
import CommissionForm from './components/CommissionForm'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Shop />
        <CommissionForm />
      </main>

      <footer style={{
        padding: '4rem 10%',
        background: 'var(--primary-emerald)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="serif" style={{ fontSize: '1.8rem', letterSpacing: '2px', marginBottom: '1rem' }}>NEENO FINE ARTS</div>
        <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>&copy; 2026 Neeno Fine Arts & Calligraphy. All Rights Reserved.</p>
        <p style={{ marginTop: '1rem', color: 'var(--secondary-gold)' }}>Managed by Neeno</p>
      </footer>

      <style>{`
        .app-container {
          min-height: 100vh;
        }
        main {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  )
}

export default App
