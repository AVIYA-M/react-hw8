function BirthDate({ birthDate }) {
  const age = new Date().getFullYear() - birthDate.getFullYear()

  const day = String(birthDate.getDate()).padStart(2, '0')
  const month = String(birthDate.getMonth() + 1).padStart(2, '0')
  const year = birthDate.getFullYear()

  return (
    <section>
      <p>מזל טוב! אתה בן {age}.</p>
      <p>תאריך הלידה שלך הוא: {day}/{month}/{year}</p>
    </section>
  )
}

export default BirthDate