import { HeroSection } from "@/components/report/hero-section"
import { StickyNav } from "@/components/report/sticky-nav"
import { ExecutiveSummarySection } from "@/components/report/sections/executive-summary"
import { ServiceArchitectureSection } from "@/components/report/sections/service-architecture"
import { MarketLandscapeSection } from "@/components/report/sections/market-landscape"
import { CompetitiveDynamicsSection } from "@/components/report/sections/competitive-dynamics"
import { CustomerInsightsSection } from "@/components/report/sections/customer-insights"
import { StrategicRecommendationsSection } from "@/components/report/sections/strategic-recommendations"
import { ImplementationSection } from "@/components/report/sections/implementation"
import { Footer } from "@/components/report/footer"

export default function Page() {
  return (
    <main>
      <StickyNav />
      <HeroSection />
      <ExecutiveSummarySection />
      <ServiceArchitectureSection />
      <MarketLandscapeSection />
      <CompetitiveDynamicsSection />
      <CustomerInsightsSection />
      <StrategicRecommendationsSection />
      <ImplementationSection />
      <Footer />
    </main>
  )
}
