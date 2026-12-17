import Hero from './components/Hero'
import Goal from './components/Goal'
import Donate from './components/Donate'
import Tip from './components/Tip'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Goal />
        <Donate />
        <Tip />
      </main>
      <Footer />
    </>
  )
}
