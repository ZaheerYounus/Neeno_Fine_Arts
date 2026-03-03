import React from 'react';
import { Palette, ShoppingBag, PenTool, Menu } from 'lucide-react';

const Navbar = () => {
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.5rem 10%',
            background: 'white',
            borderBottom: '1px solid var(--border-gold)',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Palette color="var(--primary-emerald)" size={32} />
                <span className="serif" style={{ fontSize: '1.5rem', letterSpacing: '2px' }}>NEENO FINE ARTS</span>
            </div>

            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="nav-links">
                <a href="#gallery" className="serif">Gallery</a>
                <a href="#shop" className="serif">Art Shop</a>
                <a href="#expert-upload" className="serif">Artists</a>
                <a href="#demand" className="serif">Custom Order</a>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
                <ShoppingBag size={24} color="var(--primary-emerald)" cursor="pointer" />
                <Menu size={24} color="var(--primary-emerald)" className="mobile-menu" style={{ display: 'none' }} />
            </div>

            <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-menu { display: block !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
