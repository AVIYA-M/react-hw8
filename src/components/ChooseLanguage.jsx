import { useI18nContext } from '../context/I18nContext'

function ChooseLanguage() {
  const { setLanguage } = useI18nContext()

  return (
    <section>
      <h2>בחירת שפה</h2>

      <label>
        <input
          type="radio"
          name="language"
          value="he"
          defaultChecked
          onChange={(event) => setLanguage(event.target.value)}
        />
        עברית
      </label>

      <label>
        <input
          type="radio"
          name="language"
          value="en"
          onChange={(event) => setLanguage(event.target.value)}
        />
        English
      </label>

      <label>
        <input
          type="radio"
          name="language"
          value="fr"
          onChange={(event) => setLanguage(event.target.value)}
        />
        Français
      </label>
    </section>
  )
}

export default ChooseLanguage
