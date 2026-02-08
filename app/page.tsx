import { FireParticles } from "@/components/fire-particles"
import { HeaderSection } from "@/components/header-section"
import { LeadCapture } from "@/components/lead-capture"
import { VendorsGrid } from "@/components/vendors-grid"
import { FooterSection } from "@/components/footer-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background bg-waves relative overflow-hidden">
      {/* Fire/Ember Particles */}
      <FireParticles />
      
      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80 pointer-events-none z-0" />
      
      {/* Content */}
      <div className="relative z-10">
        <HeaderSection />
        <LeadCapture />
        <VendorsGrid />
        <FooterSection />
      </div>
    </main>
  )
}
