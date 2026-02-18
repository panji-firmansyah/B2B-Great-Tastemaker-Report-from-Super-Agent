"use client"

import { SectionWrapper } from "../section-wrapper"
import { SectionHeader } from "../section-header"
import { ContentRow } from "../content-row"
import { MetricCard } from "../metric-card"
import { InsightBox } from "../insight-box"
import { Prose } from "../prose"
import { DigitalEconomyDashboard } from "../widgets/digital-economy-dashboard"
import { DemographicDistributionChart } from "../widgets/demographic-distribution-chart"

export function MarketLandscapeSection() {
  return (
    <SectionWrapper id="market-landscape" variant="alt">
      <SectionHeader
        sectionNumber="02"
        title="Indonesian Market Landscape & Customer Intelligence"
        subtitle="A compelling growth narrative for B2B service providers, driven by digital momentum and demographic advantages."
      />

      <ContentRow
        sidebar={
          <>
            <MetricCard
              metric="5.11%"
              description="Indonesia GDP growth in 2025"
              sentiment="good"
              variant="compact"
            />
            <MetricCard
              metric="92%"
              description="Workplace AI adoption rate — highest globally"
              sentiment="good"
              variant="compact"
            />
            <MetricCard
              metric="9M"
              description="Digital talent gap by 2030 — driving outsourced GTM demand"
              sentiment="warning"
              variant="compact"
            />
          </>
        }
      >
        <Prose>
          <h3>Economic Fundamentals & Digital Momentum</h3>
          <p>
            Indonesia{"'"}s economy presents a compelling growth narrative for B2B service providers. In 2025, the country achieved 5.11% GDP growth, with GDP at current market prices reaching IDR 23,821.1 trillion (approximately $1.53 trillion USD). As Southeast Asia{"'"}s largest economy and the world{"'"}s fourth most populous nation with over 270 million people, Indonesia commands significant market gravity.
          </p>
          <p>
            The digital economy is accelerating at remarkable velocity, projected to reach $130 billion by 2025. Internet penetration has surged to 79% as of 2024, with over 205 million internet users predominantly accessing via mobile devices. This digital infrastructure creates fertile ground for AI-powered services and cloud-based business solutions.
          </p>

          {/* Interactive digital economy statistics dashboard */}
          <DigitalEconomyDashboard />

          <h3>AI Adoption & Digital Transformation Urgency</h3>
          <p>
            Indonesia leads global AI adoption with a staggering 92% workplace integration rate&mdash;significantly outpacing international benchmarks. The AI market is projected to surge from $2.4 billion today to $10.88 billion by 2030, representing a 28.65% annual growth rate. Major technology investments underscore this momentum: Microsoft committed $1.7 billion to Indonesian cloud infrastructure, while NVIDIA partnered with local telcos to establish a $200 million AI center.
          </p>
        </Prose>
      </ContentRow>

      <InsightBox title="Digital Talent Gap as Market Catalyst">
        <p>
          Indonesia faces a critical shortage of 9 million digital professionals by 2030. This talent deficit creates immediate demand for outsourced GTM expertise&mdash;companies cannot build in-house capabilities fast enough to compete. The {'"'}AI engine with human taste{'"'} positioning directly addresses this market pain point.
        </p>
      </InsightBox>

      <div className="mt-10">
        <ContentRow>
          <Prose>
            <h3>Demographic Advantage & Market Segments</h3>
            <p>
              Indonesia{"'"}s demographic profile favors digital service adoption. The e-commerce user base skews young, with 46% aged 26-35 years&mdash;a cohort comfortable with AI tools and mobile-first workflows. The expanding middle class, projected to reach 141 million by 2030, drives B2B service consumption as companies scale operations to capture growing consumer demand.
            </p>

            {/* Demographic age distribution chart */}
            <DemographicDistributionChart />

            <p>
              Urbanization concentrates purchasing power: Java Island contributes 56.93% of national GDP, with Jakarta, Surabaya, and Bandung serving as primary B2B hubs. This geographic concentration enables targeted market entry strategies focused on major urban centers before expanding to secondary cities.
            </p>
          </Prose>
        </ContentRow>
      </div>
    </SectionWrapper>
  )
}
