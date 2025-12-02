import React from 'react'

const Curriculum = ({ t }) => {
    return (
        <section style={{ padding: '80px 20px' }}>
            <div className="container">
                <h2 className="section-title">{t.title}</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {t.modules.map((mod, index) => (
                        <div key={index} className="glass-card" style={{ transition: 'transform 0.3s' }}>
                            <h3 style={{
                                fontSize: '1.5rem',
                                marginBottom: '1rem',
                                color: 'var(--accent-cyan)'
                            }}>{mod.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{mod.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Curriculum
