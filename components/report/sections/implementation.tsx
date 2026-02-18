"use client"

import { SectionWrapper } from "../section-wrapper"
import { SectionHeader } from "../section-header"
import { ContentRow } from "../content-row"
import { Prose } from "../prose"
import { ImplementationTimeline } from "../implementation-timeline"

export function ImplementationSection() {
  return (
    <SectionWrapper id="implementation" variant="alt">
      <SectionHeader
        sectionNumber="06"
        title="Implementation Roadmap"
        subtitle="Prioritized 90-day action plan with measurable success metrics across three phases."
      />

      <div className="mb-12">
        <ImplementationTimeline />
      </div>

      <ContentRow>
        <Prose>
          <h3>Phase 1: Immediate (0-30 days)</h3>
          <p>
            Update all client-facing materials with new messaging; develop Indonesian case study pipeline; formalize Jasa/Enterprise Packs. <strong>Metrics:</strong> 3 updated pitch decks, 5 case study leads identified.
          </p>

          <h3>Phase 2: Short-term (30-60 days)</h3>
          <p>
            Launch repositioned Foundation tier with Opportunity Score as lead magnet; train on new positioning; establish pricing validation research. <strong>Metrics:</strong> 10 Foundation completions, 30% Sprint conversion rate.
          </p>

          <h3>Phase 3: Medium-term (60-90 days)</h3>
          <p>
            Secure 2-3 Jakarta-based pilot clients; gather testimonials emphasizing trust/expertise; refine Activation Workshop based on feedback. <strong>Metrics:</strong> 2 Engine clients, NPS score {">"}50, 80% asset deployment rate.
          </p>
        </Prose>
      </ContentRow>
    </SectionWrapper>
  )
}
