import React from 'react'

const LanguageSwitcher = ({ currentLang, setLang }) => {
    return (
        <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(5px)',
            padding: '5px',
            borderRadius: '30px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
            <button
                onClick={() => setLang('en')}
                style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    color: currentLang === 'en' ? '#000' : '#fff',
                    background: currentLang === 'en' ? 'var(--accent-cyan)' : 'transparent',
                    fontWeight: '600',
                    transition: 'all 0.3s'
                }}
            >
                EN
            </button>
            <button
                onClick={() => setLang('jp')}
                style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    color: currentLang === 'jp' ? '#000' : '#fff',
                    background: currentLang === 'jp' ? 'var(--accent-cyan)' : 'transparent',
                    fontWeight: '600',
                    transition: 'all 0.3s'
                }}
            >
                JP
            </button>
        </div>
    )
}

export default LanguageSwitcher
