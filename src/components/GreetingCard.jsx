import { useState, useEffect } from 'react'
import { useI18nContext } from '../context/I18nContext'
import { translateText } from '../utils/translateText'

function GreetingCard({ greeting }) {
  const { language } = useI18nContext()
  const [text, setText] = useState(greeting)

  useEffect(() => {
    let ignore = false

    translateText(greeting, language).then((result) => {
      if (!ignore) setText(result)
    })

    return () => {
      ignore = true
    }
  }, [greeting, language])

  return <div className="greeting-card">{text}</div>
}

export default GreetingCard