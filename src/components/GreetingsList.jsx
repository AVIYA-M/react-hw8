import GreetingCard from './GreetingCard'

function GreetingsList({ greetings }) {
  return (
    <section>
      {greetings.map((greeting, index) => (
        <GreetingCard key={index} greeting={greeting} />
      ))}
    </section>
  )
}

export default GreetingsList