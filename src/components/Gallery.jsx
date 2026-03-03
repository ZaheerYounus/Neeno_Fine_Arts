import React from 'react';
import art1 from '../assets/artwork_1.png';
import art2 from '../assets/artwork_2.png';
import heroImg from '../assets/hero_calligraphy.png';

const Gallery = () => {
    const items = [
        { id: 1, title: "Golden Verses", artist: "Expert A", img: heroImg, category: "Calligraphy" },
        { id: 2, title: "Serene Valley", artist: "Expert B", img: art1, category: "Fine Arts" },
        { id: 3, title: "Azure Script", artist: "Expert C", img: art2, category: "Modern Calligraphy" },
        { id: 4, title: "Imperial Script", artist: "Expert D", img: heroImg, category: "Traditional" },
    ];

    return (
        <section id="gallery" className="section-padding">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>The Expert's Gallery</h2>
                <p style={{ color: 'var(--text-muted)' }}>A curated collection of masterpieces from our top verified artists.</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '2.5rem'
            }}>
                {items.map(item => (
                    <div key={item.id} className="glass-card" style={{ cursor: 'pointer' }}>
                        <div style={{ height: '350px', overflow: 'hidden' }}>
                            <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--secondary-gold)', fontWeight: 'bold', textTransform: 'uppercase' }}>{item.category}</span>
                            <h3 style={{ margin: '0.5rem 0', fontSize: '1.4rem' }}>{item.title}</h3>
                            <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>by {item.artist}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <button className="luxury-btn">Apply as Artist</button>
            </div>
        </section>
    );
};

export default Gallery;
