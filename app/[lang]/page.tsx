import { getDictionary } from "@/dictionaries"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Marquee from "@/components/Marquee"
import About from "@/components/About"
import Services from "@/components/Services"
import Philosophy from "@/components/Philosophy"
import Cases from "@/components/Cases"
import Portfolio from "@/components/Portfolio"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import WhatsAppBubble from "@/components/WhatsAppBubble"

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)
  return (
    <>
      <Navbar dict={dict} />
      <main>
        <Hero dict={dict} />
        <Marquee dict={dict} />
        <About dict={dict} />
        <Services dict={dict} />
        <Philosophy dict={dict} />
        <Cases dict={dict} />
        <Portfolio dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
      <WhatsAppBubble dict={dict} />
    </>
  )
}
