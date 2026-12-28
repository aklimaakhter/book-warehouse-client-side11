import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

// Route na milele 'to' gulo bodle nin
const pages = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact Us', to: '/contact' },
];

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="footer-grid">
                <div>
                    <h4>Book Warehouse</h4>
                    <p>Choto-boro sobar jonno boi er songroho.</p>
                </div>
                <div>
                    <h5>Pages</h5>
                    {pages.map(({ label, to }) => (
                        <Link key={to} to={to}>{label}</Link>
                    ))}
                </div>
                <div>
                    <h5>Contact</h5>
                    <a href="mailto:aklima00191@gmail.com">aklima00191@gmail.com</a>
                    <a href="tel:01913674638">01913674638</a>
                    <p>Kishoregonj, Bangladesh</p>
                </div>
            </div>
            <p className="footer-bottom">copyright @ {year}</p>
        </footer>
    );
};

export default Footer;