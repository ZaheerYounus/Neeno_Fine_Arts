import React from 'react';
import heroImg from '../assets/hero_calligraphy.png';

const Hero = () => {
    return (
        <section className="section-padding" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            alignItems: 'center',
            gap: '4rem',
            minHeight: '80vh',
            background: 'white'
        }}>
            <div className="hero-content">
                <h1 style={{ fontSize: '4.5rem', lineHeight: '1.1', marginBottom: '2rem' }}>
                    Where Every Stroke <br />
                    <span style={{ color: 'var(--secondary-gold)' }}>Tells a Story</span>
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '500px' }}>
                    Explore a curated collection of exquisite fine arts and master-level calligraphy.
                    Connecting enthusiasts with world-class experts.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <button className="luxury-btn">Explore Gallery</button>
                    <button className="luxury-btn" style={{
                        background: 'transparent',
                        color: 'var(--primary-emerald)',
                        border: '1px solid var(--primary-emerald)'
                    }}>Custom Commissions</button>
                </div>
            </div>

            <div className="hero-image" style={{ position: 'relative' }}>
                <div style={{
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    width: '100%',
                    height: '100%',
                    border: '2px solid var(--secondary-gold)',
                    zIndex: 0
                }}></div>
                <img
                    src={heroImg}
                    alt="Fine Art Hero"
                    style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        position: 'relative',
                        zIndex: 1,
                        boxShadow: '20px 20px 60px rgba(0,0,0,0.1)'
                    }}
                />
            </div>

            <style>{`
        @media (max-width: 968px) {
          section { grid-template-columns: 1fr !important; text-align: center; gap: 3rem !important; }
          .hero-content h1 { font-size: 3rem !important; }
          .hero-content p { margin: 0 auto 2rem !important; }
          .hero-content div { justify-content: center; }
          .hero-image { order: -1; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
