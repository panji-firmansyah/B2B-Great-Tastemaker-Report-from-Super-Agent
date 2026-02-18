"use client"

import { SectionWrapper } from "../section-wrapper"
import { SectionHeader } from "../section-header"
import { ContentRow } from "../content-row"
import { MetricCard } from "../metric-card"
import { Prose } from "../prose"
import { ServiceTierFunnel } from "../widgets/service-tier-funnel"
import { SprintAssetMatrix } from "../sprint-asset-matrix"
import { SpeedComparisonAnimator } from "../widgets/speed-comparison-animator"

export function ServiceArchitectureSection() {
  return (
    <SectionWrapper id="service-architecture" variant="white">
      <SectionHeader
        sectionNumber="01"
        title="Service Architecture & Offering"
        subtitle="GT operates as a comprehensive GTM engine for B2B companies, structured in three progressive tiers designed for natural client advancement and value demonstration."
      />

      {/* Interactive three-tier service funnel */}
      <ServiceTierFunnel />

      <ContentRow
        sidebar={
          <>
            <MetricCard
              metric="4 days"
              description="Sprint delivery timeline"
              sentiment="good"
              variant="compact"
            />
            <MetricCard
              metric="17%"
              description="Engine cost savings vs 2 separate Sprints"
              sentiment="good"
              variant="compact"
            />
          </>
        }
      >
        <Prose>
          <h3>Tier 1: GTM Foundation (Free Lead Magnet)</h3>
          <p>
            The Foundation tier serves as a sophisticated loss leader, delivering market research, competitive benchmarking, ICP analysis, positioning frameworks, and a proprietary Opportunity Score within 1-2 days. This free offering showcases GT{"'"}s analytical capabilities while qualifying leads through a guided AI-assisted onboarding process.
          </p>

          <h3>Tier 2: GTM Sprint (Rp 15 Million)</h3>
          <p>
            The Sprint delivers a complete GTM cycle in 4 days, producing 16 base assets across 2 content pillars plus 14 bonus credits for customization. Each pillar generates TOFU/MOFU/BOFU/SALES assets including LinkedIn carousels, social posts, long-form articles, email newsletters, and WhatsApp-ready PDFs&mdash;directly addressing Indonesia{"'"}s unique negotiation channels.
          </p>
        </Prose>
      </ContentRow>

      <SprintAssetMatrix />

      <ContentRow>
        <Prose>

          <h3>Tier 3: GTM Engine (Rp 25 Million/Month)</h3>
          <p>
            The Engine retainer provides 32 base assets monthly (2 Sprint cycles) plus 28 bonus credits, strategic review sessions, performance dashboards, and credit rollover. This tier offers 17% cost savings versus purchasing 2 separate Sprints while adding exclusive benefits like priority scheduling and incremental knowledge extraction.
          </p>
        </Prose>
      </ContentRow>

      <div className="mt-14 pt-10 border-t border-[var(--border)]">
        <ContentRow>
          <Prose>
            <h3>Core Value Proposition: Expert-Led Strategy at AI Speed</h3>
            <p>
              GT{"'"}s philosophy&mdash;{'"'}AI Engine with a Great Human Taste{'"'}&mdash;positions AI as the production workhorse while human expertise drives strategy, insight, and quality control. Speed emerges as the primary differentiator, not the AI technology itself, enabling 4-day Sprint delivery versus traditional agency timelines.
            </p>

            {/* Speed comparison visualization */}
            <SpeedComparisonAnimator />

            <h3>Target Market & Operational Model</h3>
            <p>
              GT explicitly targets B2B companies in two segments: services/consulting firms (agencies, professional services) and enterprise solution providers (high-ticket, complex sales). SaaS companies are intentionally excluded. The operational model leverages a lean one-person operation augmented by AI agents, utilizing Antigravity IDE, Claude Code, GitHub, and Vercel for premium deliverables.
            </p>
          </Prose>
        </ContentRow>
      </div>
    </SectionWrapper>
  )
}
