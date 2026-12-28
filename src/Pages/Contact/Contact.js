import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import './Contact.css';

// Nijer tothyo/link ekhane bodlan
const contactInfo = [
    { label: 'Email', value: 'aklima00191@gmail.com', href: 'mailto:aklima00191@gmail.com', Icon: FiMail },
    { label: 'Phone', value: '01913674638', href: 'tel:01913674638', Icon: FiPhone },
    { label: 'Location', value: 'Kishoregonj, Bangladesh', Icon: FiMapPin },
];

const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/', Icon: FaGithub },
    { label: 'LinkedIn', href: 'https://linkedin.com/', Icon: FaLinkedin },
    { label: 'Facebook', href: 'https://facebook.com/', Icon: FaFacebook },
];

const Contact = () => {
    const [sent, setSent] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSent(true);
        event.target.reset();
    };

    return (
        <section className="contact-section">
            <div className="contact-grid">
                <div>
                    <h2>Let's talk</h2>
                    <p className="contact-intro">
                        Boi niye kono proshno, poramorsho ba order thakle amader likhun.
                    </p>

                    {contactInfo.map(({ label, value, href, Icon }) => (
                        <div className="info-card" key={label}>
                            <span className="info-icon"><Icon /></span>
                            <div>
                                <small>{label}</small>
                                {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                            </div>
                        </div>
                    ))}

                    <h3>Follow Us</h3>
                    <div className="social-row">
                        {socialLinks.map(({ label, href, Icon }) => (
                            <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer">
                                <Icon />
                            </a>
                        ))}
                    </div>
                </div>

                <form className="contact-card" onSubmit={handleSubmit} onChange={() => setSent(false)}>
                    <div className="field-row">
                        <label>
                            Name
                            <input type="text" name="name" placeholder="John Smith" required />
                        </label>
                        <label>
                            Email
                            <input type="email" name="email" placeholder="john@example.com" required />
                        </label>
                    </div>
                    <label>
                        Subject
                        <input type="text" name="subject" placeholder="Book Inquiry" required />
                    </label>
                    <label>
                        Message
                        <textarea name="message" rows="6" placeholder="Tell us what you need..." required />
                    </label>
                    <button type="submit"><FiSend /> Send Message</button>
                    {sent && <p className="success" role="status">Dhonnobad! Form submit hoyeche.</p>}
                </form>
            </div>
        </section>
    );
};

export default Contact;