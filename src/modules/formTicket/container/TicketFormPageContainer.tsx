import { Form } from "../presentational/Form"
import { Hero } from "../presentational/Hero"

export const TicketFormPageContainer = () => {
  return (
    <>
      <section className="hero">
        <Hero />
      </section>
      <section className="formTicket">
        <Form />
      </section>
    </>
  )
}