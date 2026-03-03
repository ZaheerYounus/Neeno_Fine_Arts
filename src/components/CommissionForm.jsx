import React, { useState } from 'react';

const CommissionForm = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="demand" className="section-padding">
            <div style={{
                maxWidth: '800px',
                margin: '0 auto',
                background: 'white',
                padding: '3rem',
                borderRadius: '16px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
                border: '1px solid var(--border-gold)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem' }}>Personalized Masterpieces</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Have a specific vision? Our experts can bring it to life.</p>
                </div>

                {!submitted ? (
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label className="serif" style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                                <input type="text" required style={inputStyle} placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="serif" style={{ display: 'block', marginBottom: '0.5rem' }}>Email Address</label>
                                <input type="email" required style={inputStyle} placeholder="email@example.com" />
                            </div>
                        </div>

                        <div>
                            <label className="serif" style={{ display: 'block', marginBottom: '0.5rem' }}>Art Type</label>
                            <select style={inputStyle}>
                                <option>Islamic Calligraphy</option>
                                <option>Modern Calligraphy</option>
                                <option>Fine Art Landscape</option>
                                <option>Portrait Painting</option>
                                <option>Abstract Fine Art</option>
                            </select>
                        </div>

                        <div>
                            <label className="serif" style={{ display: 'block', marginBottom: '0.5rem' }}>Describe Your Request</label>
                            <textarea rows="5" required style={{ ...inputStyle, resize: 'none' }} placeholder="Details like size, colors, or specific verses/themes..."></textarea>
                        </div>

                        <button type="submit" className="luxury-btn" style={{ width: '100%', marginTop: '1rem' }}>Submit Request</button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <h3 style={{ color: 'var(--primary-emerald)' }}>Thank You!</h3>
                        <p style={{ marginTop: '1rem' }}>Your request has been sent. Neeno will review it and get back to you with an expert match soon.</p>
                        <button className="luxury-btn" style={{ marginTop: '2rem' }} onClick={() => setSubmitted(false)}>Send Another</button>
                    </div>
                )}
            </div>
        </section>
    );
};

const inputStyle = {
    width: '100%',
    padding: '1rem',
    border: '1px solid var(--border-gold)',
    borderRadius: '8px',
    background: 'var(--bg-ivory)',
    fontFamily: 'inherit',
    fontSize: '1rem',
    outline: 'none',
    focus: {
        borderColor: 'var(--secondary-gold)'
    }
};

export default CommissionForm;
