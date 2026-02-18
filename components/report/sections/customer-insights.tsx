"use client"

import { SectionWrapper } from "../section-wrapper"
import { SectionHeader } from "../section-header"
import { ContentRow } from "../content-row"
import { Prose } from "../prose"
import { BuyerJourneyComparison } from "../buyer-journey-comparison"

export function CustomerInsightsSection() {
  return (
    <SectionWrapper id="customer-insights" variant="alt">
      <SectionHeader
        sectionNumber="04"
        title="Customer Insights & B2B Buyer Preferences"
        subtitle="Indonesian B2B decision-making reflects unique cultural dynamics that demand localized positioning strategies."
      />

      <ContentRow>
        <Prose>
          <h3>B2B Buyer Characteristics: The Indonesian Paradox</h3>
          <p>
            Indonesian B2B buyers operate within a <strong>trust-first framework</strong>&mdash;relationships precede transactions, requiring consensus-based approvals across stakeholder groups. WhatsApp dominates as the primary negotiation channel, with business deals often finalized through mobile messaging rather than formal platforms.
          </p>
        </Prose>
      </ContentRow>

      {/* Buyer journey comparison */}
      <BuyerJourneyComparison />

      <ContentRow>
        <Prose>
          <p>
            The market exhibits strong <strong>value-seeking behavior</strong> despite economic growth. Buyers demand clear ROI demonstration and display price sensitivity, particularly among SMEs. Yet this coexists with <strong>gengsi-driven consumption</strong>&mdash;the cultural imperative to maintain prestige and appearances. Companies will stretch budgets for solutions that enhance perceived market status or visible success indicators.
          </p>

          <h3>Target Customer Segments</h3>
          <p>
            GT explicitly targets two primary segments: <strong>B2B services/consulting firms</strong> (agencies, professional services, boutique consultancies) seeking to amplify their market presence, and <strong>enterprise solution providers</strong> (high-ticket, complex sales cycle businesses) requiring systematic GTM approaches. Both segments share a need for external expertise that bridges the 9 million digital talent gap while delivering premium-quality outputs that satisfy gengsi expectations.
          </p>

          <h3>Technology Adoption & Go-to-Market Channels</h3>
          <p>
            Indonesia{"'"}s mobile-first digital ecosystem means B2B buyers research and evaluate solutions predominantly through mobile devices. LinkedIn serves as the primary professional network for discovery, while WhatsApp groups function as informal referral networks. The rise of fintech and digital payments simplifies procurement for SMEs, reducing friction in the purchasing journey. AI adoption at 92% signals that buyers are comfortable with AI-augmented services&mdash;provided human expertise remains visible and accessible.
          </p>
        </Prose>
      </ContentRow>
    </SectionWrapper>
  )
}
