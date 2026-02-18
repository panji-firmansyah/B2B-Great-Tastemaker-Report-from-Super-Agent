"use client"

import { SectionWrapper } from "../section-wrapper"
import { SectionHeader } from "../section-header"
import { ContentRow } from "../content-row"
import { MetricCard } from "../metric-card"
import { Prose } from "../prose"
import { StrategicPriorityMatrix } from "../widgets/strategic-priority-matrix"
import { MessagingTransformationAnimator } from "../widgets/messaging-transformation-animator"

export function StrategicRecommendationsSection() {
  return (
    <SectionWrapper id="strategic-recommendations" variant="white">
      <SectionHeader
        sectionNumber="05"
        title="Strategic Recommendations"
        subtitle="Based on comprehensive market analysis, Great Tastemaker must recalibrate its positioning to resonate with Indonesian B2B buyers while leveraging unique competitive advantages."
      />

      {/* Strategic priority matrix */}
      <div id="widget-priority-matrix" className="my-8 scroll-fade-in">
        <StrategicPriorityMatrix />
      </div>

      <ContentRow
        sidebar={
          <MetricCard
            metric="92%"
            description="AI adoption rate in Indonesian workplaces — validate tech approach"
            sentiment="good"
            variant="compact"
          />
        }
      >
        <Prose>
          <h3>Priority 1: Messaging Transformation</h3>
          <p>
            <strong>Primary Message Shift:</strong> Transition from {'"'}AI Engine with a Great Human Taste{'"'} to <strong>{'"'}Expert-Led GTM Strategy, Delivered at AI Speed.{'"'}</strong> This repositioning addresses Indonesia{"'"}s trust-first culture by foregrounding human expertise while retaining the speed differentiator.
          </p>
          <p>
            <strong>Local Context Integration:</strong> All client-facing materials must explicitly state: {'"'}Our GTM strategies are designed for the Indonesian B2B landscape, where trust is paramount and negotiations happen on WhatsApp.{'"'} This demonstrates understanding of unique market dynamics including consensus-based decision-making and relationship-driven sales.
          </p>
          <p>
            <strong>Gengsi Appeal:</strong> Frame GTM outputs as status markers with messaging like {'"'}Dominate your category with relentless market presence{'"'} and {'"'}Build credibility assets that win high-ticket deals in Indonesia.{'"'} This taps into gengsi-driven consumption patterns where business decisions project success.
          </p>

          {/* Messaging comparison widget */}
          <MessagingTransformationAnimator />
        </Prose>
      </ContentRow>

      <div className="mt-10 pt-10 border-t border-[var(--border)]">
        <ContentRow
          sidebar={
            <MetricCard
              metric="Rp 5M"
              description="Monthly savings vs 2 separate Sprints with Engine model"
              sentiment="good"
              variant="compact"
            />
          }
        >
          <Prose>
            <h3>Priority 2: Differentiation Tactics</h3>
            <p>
              <strong>Elevate the Operator Role:</strong> Rebrand the {'"'}one-person operator{'"'} as <strong>{'"'}Principal GTM Consultant{'"'}</strong> or <strong>{'"'}Fractional Head of GTM{'"'}</strong> to position as senior strategic resource rather than solo freelancer.
            </p>
            <p>
              <strong>Demonstrate Strategic Rigor:</strong> In all deliverables, explain the strategic rationale behind each asset type mapped to funnel stages (TOFU/MOFU/BOFU/SALES). This showcases intellectual depth beyond automated production.
            </p>
            <p>
              <strong>Tech Stack as Quality Signal:</strong> Actively market custom-coded landing pages (Antigravity IDE, Vercel deployment) as superior to DIY platforms, appealing to clients valuing professionalism and performance.
            </p>

            {/* Funnel stage breakdown */}
            <div className="my-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { stage: "TOFU", label: "Awareness", assets: "Carousels, Social Posts, Infographics", color: "#003B7D" },
                { stage: "MOFU", label: "Nurture", assets: "Articles, Case Studies, Webinars", color: "#0052AD" },
                { stage: "BOFU", label: "Convert", assets: "Newsletters, Landing Pages, Comparisons", color: "#2563EB" },
                { stage: "SALES", label: "Close", assets: "WhatsApp PDFs, Proposals, ROI Tools", color: "#D4AF37" },
              ].map((s) => (
                <div
                  key={s.stage}
                  className="rounded-lg border border-[var(--border)] overflow-hidden"
                >
                  <div className="px-3 py-2 text-xs font-bold text-white" style={{ backgroundColor: s.color }}>
                    {s.stage}
                  </div>
                  <div className="px-3 py-3">
                    <span className="text-xs font-semibold text-[var(--foreground)] block">{s.label}</span>
                    <span className="text-xs text-[var(--muted-foreground)] mt-1 block leading-relaxed">{s.assets}</span>
                  </div>
                </div>
              ))}
            </div>

            <h3>Priority 3: Product Enhancements</h3>
            <p>
              <strong>Activation Workshop Integration:</strong> Make the Rp 3M Activation Workshop a strongly recommended component of Sprint packages to mitigate asset deployment risk and improve Engine conversion rates.
            </p>
            <p>
              <strong>Formalize Vertical Packs:</strong> Transform internal {'"'}Jasa Pack{'"'} and {'"'}Enterprise Pack{'"'} concepts into client-facing offerings demonstrating specialization and market understanding.
            </p>
          </Prose>
        </ContentRow>
      </div>

      <div className="mt-10 pt-10 border-t border-[var(--border)]">
        <ContentRow>
          <Prose>
            <h3>Competitive Risk Mitigation</h3>
            <p>
              <strong>Foundation Tier as Proof Point:</strong> Leverage free GTM Foundation (with Opportunity Score) as ultimate credibility builder before purchase, overcoming {'"'}commodity AI content{'"'} perception.
            </p>
            <p>
              <strong>Speed Positioning vs Agencies:</strong> Frame traditional agencies as slow and bureaucratic. Use value comparison: {'"'}Two Sprints cost Rp 30M; Engine delivers same output plus strategic oversight for Rp 25M.{'"'}
            </p>
            <p>
              <strong>Address Execution Gap:</strong> Activation Workshop plus deployment SOPs ensure clients can actually use produced assets, reducing churn risk.
            </p>
          </Prose>
        </ContentRow>
      </div>
    </SectionWrapper>
  )
}
