import Hero from "../components/homepageComponents/Hero"
import HowItWorks from "../components/homepageComponents/HowItWorks"
import JoinWaitlist from "../components/homepageComponents/JoinWaitlist"
import Services from "../components/homepageComponents/Services"

const Homepage = () => {
  return (
    <>
     <section>
        <Hero />
     </section>

     <section>
      <Services />
     </section>

     <section>
      <HowItWorks />
     </section>

     <section>
      <JoinWaitlist />
     </section>
    </>
  )
}

export default Homepage
