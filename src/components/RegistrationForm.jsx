import React, { useState } from 'react'

const RegistrationForm = ({ t }) => {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        experience: 'beginner',
        motivation: ''
    })
    const [status, setStatus] = useState('idle') // idle, submitting, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setStatus('submitting')

        // Simulate API call
        setTimeout(() => {
            if (formData.name && formData.email) {
                setStatus('success')
            } else {
                setStatus('error')
            }
        }, 1500)
    }

    if (status === 'success') {
        return (
            <section id="register" style={{ padding: '80px 20px', textAlign: 'center' }}>
                <div className="container glass-card" style={{ maxWidth: '600px' }}>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t.successTitle}</h2>
                    <p>{t.successMsg.replace('{name}', formData.name)}</p>
                    <button
                        onClick={() => setStatus('idle')}
                        style={{ marginTop: '2rem', color: 'var(--accent-cyan)', textDecoration: 'underline' }}
                    >
                        {t.submitAnother}
                    </button>
                </div>
            </section>
        )
    }

    return (
        <section id="register" style={{ padding: '80px 20px' }}>
            <div className="container" style={{ maxWidth: '600px' }}>
                <h2 className="section-title">{t.title}</h2>
                <form onSubmit={handleSubmit} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>{t.name}</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>{t.company}</label>
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>{t.email}</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>{t.experience}</label>
                        <select
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white'
                            }}
                        >
                            <option value="beginner">{t.expOptions.beginner}</option>
                            <option value="intermediate">{t.expOptions.intermediate}</option>
                            <option value="advanced">{t.expOptions.advanced}</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>{t.motivation}</label>
                        <textarea
                            name="motivation"
                            value={formData.motivation}
                            onChange={handleChange}
                            rows="4"
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white',
                                resize: 'vertical'
                            }}
                        />
                    </div>

                    <button type="submit" className="btn-primary" disabled={status === 'submitting'}>
                        {status === 'submitting' ? t.submitting : t.submit}
                    </button>
                </form>
            </div>
        </section>
    )
}

export default RegistrationForm
