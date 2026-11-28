import './App.css'
import { useState } from 'react'
import { I18nProvider } from './context/I18nContext'
import ChooseLanguage from './components/ChooseLanguage'
import BirthDate from './components/BirthDate'
import GreetingsList from './components/GreetingsList'

const greetings = ['יום הולדת שמח!', 'שתזכה לחיים מאושרים', 'עד 120!']

function App() {
  const [birthDate, setBirthDate] = useState(new Date(2015, 10, 20))

  const handleChange = (event) => {
    if (!event.target.value) return
    const [year, month, day] = event.target.value.split('-').map(Number)
    setBirthDate(new Date(year, month - 1, day))
  }

  return (
    <I18nProvider>
      <ChooseLanguage />
      <input type="date" onChange={handleChange} />
      <BirthDate birthDate={birthDate} />
      <GreetingsList greetings={greetings} />
    </I18nProvider>
  )
}

export default App