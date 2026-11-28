export async function translateText(text, target, source = 'he') {
  if (target === source) return text

  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`
    )
    const data = await response.json()
    return data.responseData.translatedText
  } catch (error) {
    console.error('Translation failed:', error)
    return text
  }
}