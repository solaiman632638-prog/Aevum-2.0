import { useEffect } from 'react'
import { BRAND } from './brand'
import { Footer } from './components/Footer'
import { Formula } from './components/Formula'
import { Hero } from './components/Hero'
import { Positioning } from './components/Positioning'
import { Waitlist } from './components/Waitlist'

export default function App() {
  useEffect(() => {
    document.title = BRAND.documentTitle
  }, [])

  return (
    <div className="site">
      <Hero />
      <main>
        <Positioning />
        <Formula />
        <Waitlist />
      </main>
      <Footer />
    </div>
  )
}
