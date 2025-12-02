import React from 'react'

const Hero = ({ t }) => {
    return (
        <section className="hero" style={{
            padding: '120px 20px',
            textAlign: 'center',
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'radial-gradient(circle at 50% 50%, rgba(0, 243, 255, 0.1) 0%, transparent 50%)'
        }}>
            <div className="container">
                <h1 style={{
                    fontSize: '4rem',
                    fontWeight: '800',
                    lineHeight: '1.2',
                    marginBottom: '1.5rem'
                }}>
                    {t.title} <br />
                    <span className="text-gradient">{t.subtitle}</span>
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    maxWidth: '600px',
                    margin: '0 auto 3rem'
                }}>
                    {t.desc}
                </p>
                <button className="btn-primary" onClick={() => document.getElementById('register').scrollIntoView({ behavior: 'smooth' })}>
                    {t.cta}
                </button>
            </div>
        </section>
    )
}

export default Hero
