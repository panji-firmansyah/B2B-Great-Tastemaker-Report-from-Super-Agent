"use client"

import { SectionWrapper } from "../section-wrapper"
import { SectionHeader } from "../section-header"
import { TableOfContents } from "../table-of-contents"
import { Prose } from "../prose"

export function ExecutiveSummarySection() {
  return (
    <SectionWrapper id="executive-summary" variant="alt">
      <SectionHeader
        sectionNumber="00"
        title="Executive Summary"
        subtitle="Indonesia's B2B market presents a transformative opportunity for Great Tastemaker's AI-powered go-to-market engine."
      />

      <Prose>
        <p>
          With 92% workplace AI adoption, a $130 billion digital economy by 2025, and a 9 million digital talent shortage by 2030, the market urgently needs scalable GTM solutions. GT{"'"}s three-tier service model&mdash;Foundation (free), Sprint (Rp 15 million/$960), and Engine (Rp 25 million/$1,600/month)&mdash;delivers expert-led strategy at AI speed, directly addressing Indonesia{"'"}s trust-first B2B culture while capitalizing on critical talent gaps.
        </p>
      </Prose>

      {/* Table of Contents */}
      <div className="mt-12">
        <h3 className="text-lg font-semibold text-[var(--foreground)] mb-5">
          In This Report
        </h3>
        <TableOfContents />
      </div>
    </SectionWrapper>
  )
}
