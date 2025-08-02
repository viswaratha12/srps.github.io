"use client"

import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import MissionVision from "@/components/mission-vision"
import Programs from "@/components/programs"
import WhySrips from "@/components/why-srips"
import CareerOpportunities from "@/components/career-opportunities"
import Facilities from "@/components/facilities"
import Faculty from "@/components/faculty"
import Admissions from "@/components/admissions"
import Placements from "@/components/placements"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <MissionVision />
      <Programs />
      <WhySrips />
      <CareerOpportunities />
      <Facilities />
      <Faculty />
      <Admissions />
      <Placements />
      <Contact />
      <Footer />
    </main>
  )
}
