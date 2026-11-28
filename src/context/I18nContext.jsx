import { createContext, useContext, useState } from 'react'

const defaultI18nContext = {
  language: 'he',
  setLanguage: () => {}
}

export const I18nContext = createContext(defaultI18nContext)

export const useI18nContext = () => useContext(I18nContext)

export const I18nProvider = ({ children }) => {
  const [language, setLanguage] = useState('he')

  return (
    <I18nContext.Provider value={{ language, setLanguage }}>
      {children}
    </I18nContext.Provider>
  )
}