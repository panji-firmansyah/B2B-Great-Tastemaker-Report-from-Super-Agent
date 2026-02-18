"use client"

import { SectionWrapper } from "../section-wrapper"
import { SectionHeader } from "../section-header"
import { ContentRow } from "../content-row"
import { MetricCard } from "../metric-card"
import { InsightBox } from "../insight-box"
import { Prose } from "../prose"
import { CompetitorPositioningMatrix } from "../widgets/competitor-positioning-matrix"

export function CompetitiveDynamicsSection() {
  return (
    <SectionWrapper id="competitive-dynamics" variant="white">
      <SectionHeader
        sectionNumber="03"
        title="Competitive Dynamics & Market Positioning Analysis"
        subtitle="The competitive landscape reveals both challenges and opportunities for Great Tastemaker's entry into Indonesia's B2B marketing services sector."
      />

      <ContentRow
        sidebar={
          <>
            <MetricCard
              metric="6-12 mo"
              description="Standard retainer contract length in Indonesian B2B market"
              sentiment="neutral"
              variant="compact"
            />
            <MetricCard
              metric="17,000+"
              description="Indonesian islands creating distribution complexity"
              sentiment="warning"
              variant="compact"
            />
          </>
        }
      >
        <Prose>
          <h3>The B2B Marketing Services Landscape</h3>
          <p>
            Indonesia{"'"}s B2B marketing services sector comprises a diverse mix of global agencies, regional players, and local specialists, each competing for share in a market projected to expand alongside the $130B digital economy. Leading agencies like Hashmeta (HubSpot Platinum Partner serving 1,000+ brands), Callbox (multi-touch lead generation across SEA), and YCP Group (strategic GTM consulting) dominate with comprehensive service portfolios spanning SEO, content marketing, paid media, and consulting.
          </p>

          {/* Competitor positioning matrix */}
          <CompetitorPositioningMatrix />

          <h3>Service Models & Pricing Dynamics</h3>
          <p>
            The market exhibits a clear preference for retainer relationships over project work, with 6-12 month retainers representing the dominant engagement model. Agencies favor retainers for predictable revenue and deeper client integration, typically offering 30-day termination clauses after initial lock-in periods. Project-based work exists primarily for specialized needs (technical audits, website migrations) or for clients testing agency capabilities before committing.
          </p>

          <h3>Distribution & Go-to-Market Complexity</h3>
          <p>
            Indonesia{"'"}s archipelagic geography presents unique distribution challenges that shape B2B service delivery models. Foreign companies entering the market must appoint local agents or distributors per MOT Regulation No. 24/2021, creating a mandatory partner ecosystem. Traditional channels still dominate FMCG, while B2B services increasingly leverage digital channels, with 64% of Indonesians preferring digital solutions for convenience.
          </p>
        </Prose>
      </ContentRow>

      <InsightBox title="Critical Market Dynamic">
        <p>
          Indonesian B2B buyers operate in a trust-first culture where relationships precede transactions. The emphasis on <em>gengsi</em> (social status/prestige) means buyers seek solutions that enhance their standing, not just solve problems. WhatsApp-based negotiations and extended decision cycles are norm, not exception.
        </p>
      </InsightBox>

      <div className="mt-10">
        <ContentRow>
          <Prose>
            <h3>Great Tastemaker{"'"}s Positioning Gaps & Opportunities</h3>
            <p>
              <strong>Positioning Gaps:</strong> GT{"'"}s speed-first messaging ({'"'}21x faster than competitors{'"'}) risks appearing impersonal in a trust-first market. The AI engine emphasis, while technologically advanced, may trigger skepticism in a culture valuing human relationships and status signals. Without local case studies or visible partnerships, GT faces a credibility hurdle against established players with decade-long Indonesian presences.
            </p>
            <p>
              <strong>Strategic Opportunities:</strong> GT{"'"}s free Foundation tier serves as a powerful trust-builder, allowing prospects to evaluate quality before commitment&mdash;addressing Indonesian buyers{"'"} risk aversion. The {'"'}Human Taste{'"'} positioning differentiates from commodity AI tools, aligning with gengsi expectations. GT{"'"}s speed advantage directly addresses digital transformation urgency (92% AI adoption rate), while the lean operational model solves Indonesia{"'"}s acute digital talent gap.
            </p>
          </Prose>
        </ContentRow>
      </div>
    </SectionWrapper>
  )
}
