import { useState } from 'react'
import Hero from './components/Hero'
import Curriculum from './components/Curriculum'
import RegistrationForm from './components/RegistrationForm'
import LanguageSwitcher from './components/LanguageSwitcher'
import { translations } from './translations'

function App() {
  const [lang, setLang] = useState('jp') // Default to Japanese as requested context implies Japanese user base
  const t = translations[lang]

  return (
    <div className="app">
      <LanguageSwitcher currentLang={lang} setLang={setLang} />
      <Hero t={t.hero} />
      <Curriculum t={t.curriculum} />
      <RegistrationForm t={t.form} />
    </div>
  )
}

export default App
