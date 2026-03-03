import React from 'react';
import art1 from '../assets/artwork_1.png';
import art2 from '../assets/artwork_2.png';
import heroImg from '../assets/hero_calligraphy.png';

const Shop = () => {
    const products = [
        { id: 1, title: "Emerald Divine", price: "$450", img: heroImg },
        { id: 2, title: "Morning Mist", price: "$320", img: art1 },
        { id: 3, title: "Oceanic Poetry", price: "$280", img: art2 },
    ];

    return (
        <section id="shop" className="section-padding" style={{ background: 'rgba(6, 78, 59, 0.03)' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Art Shop</h2>
                <p style={{ color: 'var(--text-muted)' }}>Acquire original works and bring timeless beauty to your space.</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '2rem'
            }}>
                {products.map(product => (
                    <div key={product.id} className="glass-card" style={{ padding: '1rem' }}>
                        <img src={product.img} alt={product.title} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }} />
                        <div style={{ padding: '1.5rem 0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem' }}>{product.title}</h3>
                                <p style={{ fontWeight: 'bold', color: 'var(--secondary-gold)', marginTop: '0.3rem' }}>{product.price}</p>
                            </div>
                            <button className="luxury-btn" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>Buy Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Shop;
