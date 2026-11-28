import './App.css'
import { I18nProvider } from './context/I18nContext'
import ChooseLanguage from './components/ChooseLanguage'

function App() {
  return (
    <I18nProvider>
      <ChooseLanguage />
    </I18nProvider>
  )
}

export default App
