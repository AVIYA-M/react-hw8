import { useState, useEffect } from 'react'
import { useI18nContext } from '../context/I18nContext'
import { translateText } from '../utils/translateText'

const CONGRATS = 'מזל טוב! הגיל שלך הוא'
const DATE_LABEL = 'תאריך הלידה שלך הוא:'

function BirthDate({ birthDate }) {
  const { language } = useI18nContext()
  const [texts, setTexts] = useState({ congrats: CONGRATS, dateLabel: DATE_LABEL })

  useEffect(() => {
    let ignore = false

    Promise.all([
      translateText(CONGRATS, language),
      translateText(DATE_LABEL, language)
    ]).then(([congrats, dateLabel]) => {
      if (!ignore) setTexts({ congrats, dateLabel })
    })

    return () => {
      ignore = true
    }
  }, [language])

  const age = new Date().getFullYear() - birthDate.getFullYear()
  const formattedDate = birthDate.toLocaleDateString(language)

  return (
    <section>
      <p>
        {texts.congrats} {age}
      </p>
      <p>
        {texts.dateLabel} {formattedDate}
      </p>
    </section>
  )
}

export default BirthDate