"use client"

import { useState } from "react"
import { FileText, Share2, Mail, FileImage, MessageSquare, BarChart, Users, Briefcase, TrendingUp, Target, Award, CheckCircle, Newspaper, BookOpen, Presentation, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface Asset {
  id: string
  name: string
  stage: "TOFU" | "MOFU" | "BOFU" | "SALES"
  icon: React.ComponentType<{ className?: string }>
  purpose: string
  sample: string
}

const PILLAR_1_ASSETS: Asset[] = [
  {
    id: "p1-tofu-1",
    name: "LinkedIn Carousel",
    stage: "TOFU",
    icon: Share2,
    purpose: "Visual thought leadership content to attract cold audiences and establish category authority",
    sample: "10-slide carousel breaking down 'The Hidden Cost of Manual GTM: Why Indonesian B2B Companies Need AI-Powered Engines'"
  },
  {
    id: "p1-tofu-2",
    name: "Social Post Series",
    stage: "TOFU",
    icon: MessageSquare,
    purpose: "Bite-sized insights designed for viral reach and brand awareness across LinkedIn and Twitter",
    sample: "Thread: '5 Signs Your GTM Strategy Is Costing You Millions in Lost Revenue'"
  },
  {
    id: "p1-mofu-1",
    name: "Long-Form Article",
    stage: "MOFU",
    icon: FileText,
    purpose: "Educational content demonstrating expertise while nurturing prospects through decision journey",
    sample: "2,500-word article: 'How Indonesian B2B Companies Can Launch GTM Campaigns in Days, Not Months'"
  },
  {
    id: "p1-mofu-2",
    name: "Case Study",
    stage: "MOFU",
    icon: BarChart,
    purpose: "Social proof content showcasing real results to build trust and address risk concerns",
    sample: "Client success story: 'How a Jakarta Consulting Firm Generated 47 Qualified Leads in 30 Days'"
  },
  {
    id: "p1-bofu-1",
    name: "Email Newsletter",
    stage: "BOFU",
    icon: Mail,
    purpose: "Direct nurture content for warm leads, positioning service as obvious solution",
    sample: "Newsletter: 'Why Speed Matters: Comparing GT Sprint vs Traditional Agency Timelines + Exclusive Offer'"
  },
  {
    id: "p1-bofu-2",
    name: "Landing Page Copy",
    stage: "BOFU",
    icon: Presentation,
    purpose: "Conversion-optimized page copy designed to move prospects from consideration to purchase",
    sample: "Sprint landing page with trust signals, ROI calculator, and WhatsApp CTA for Indonesian market"
  },
  {
    id: "p1-sales-1",
    name: "WhatsApp PDF",
    stage: "SALES",
    icon: FileImage,
    purpose: "Mobile-optimized proposal for WhatsApp negotiations, respecting Indonesian deal-closing norms",
    sample: "5-page visual proposal with pricing tiers, timeline, deliverables, and direct booking link"
  },
  {
    id: "p1-sales-2",
    name: "ROI Calculator",
    stage: "SALES",
    icon: DollarSign,
    purpose: "Interactive tool that quantifies value and justifies investment during final negotiations",
    sample: "Spreadsheet showing time savings, cost comparison vs hiring, and projected revenue impact"
  }
]

const PILLAR_2_ASSETS: Asset[] = [
  {
    id: "p2-tofu-1",
    name: "Thought Leadership Post",
    stage: "TOFU",
    icon: Newspaper,
    purpose: "Executive-level content targeting decision-makers with strategic market insights",
    sample: "LinkedIn post: 'Indonesia's 9M Digital Talent Gap: The Business Case for Outsourced GTM'"
  },
  {
    id: "p2-tofu-2",
    name: "Infographic",
    stage: "TOFU",
    icon: TrendingUp,
    purpose: "Data visualization designed for shareability and establishing analytical credibility",
    sample: "Visual breakdown: 'The Anatomy of a High-Converting B2B Funnel in Indonesian Market'"
  },
  {
    id: "p2-mofu-1",
    name: "Webinar Script",
    stage: "MOFU",
    icon: Users,
    purpose: "Educational presentation content that demonstrates expertise while capturing qualified leads",
    sample: "45-min webinar: 'Building Trust-First GTM Strategies for Indonesian B2B Buyers'"
  },
  {
    id: "p2-mofu-2",
    name: "Guide / Playbook",
    stage: "MOFU",
    icon: BookOpen,
    purpose: "High-value resource that positions brand as authority while nurturing mid-funnel prospects",
    sample: "PDF guide: 'The Complete GTM Playbook for B2B Services in Indonesia' (25 pages)"
  },
  {
    id: "p2-bofu-1",
    name: "Comparison Sheet",
    stage: "BOFU",
    icon: CheckCircle,
    purpose: "Direct competitive positioning tool for prospects evaluating multiple vendors",
    sample: "GT Sprint vs Traditional Agencies: Side-by-side comparison of timeline, cost, deliverables, flexibility"
  },
  {
    id: "p2-bofu-2",
    name: "Testimonial Video Script",
    stage: "BOFU",
    icon: Award,
    purpose: "Authentic client stories that overcome final objections through social proof",
    sample: "Script for client testimonial: 'How GT Helped Us Launch 3 Campaigns While Competitors Were Still Planning'"
  },
  {
    id: "p2-sales-1",
    name: "Proposal Template",
    stage: "SALES",
    icon: Briefcase,
    purpose: "Customizable deal document that accelerates closing by pre-empting common questions",
    sample: "Branded proposal with scope, timeline, deliverables, pricing, payment terms, and e-signature"
  },
  {
    id: "p2-sales-2",
    name: "Onboarding Sequence",
    stage: "SALES",
    icon: Target,
    purpose: "Post-sale communication ensuring smooth activation and reducing buyer's remorse",
    sample: "5-email welcome series with next steps, kickoff scheduling, and quick-win frameworks"
  }
]

const stageColors = {
  TOFU: "bg-[#003B7D] text-white",
  MOFU: "bg-[#0052AD] text-white",
  BOFU: "bg-[#2563EB] text-white",
  SALES: "bg-[#D4AF37] text-[#1A1F2E]"
}

const stageDescriptions = {
  TOFU: "Top of Funnel - Awareness & Attraction",
  MOFU: "Middle of Funnel - Education & Nurture",
  BOFU: "Bottom of Funnel - Conversion & Decision",
  SALES: "Sales Enablement - Closing & Activation"
}

export function SprintAssetMatrix() {
  const [expandedAsset, setExpandedAsset] = useState<string | null>(null)
  const [hoveredStage, setHoveredStage] = useState<string | null>(null)

  const handleAssetClick = (assetId: string) => {
    setExpandedAsset(expandedAsset === assetId ? null : assetId)
  }

  const renderAssetCard = (asset: Asset, pillarNum: number) => {
    const Icon = asset.icon
    const isExpanded = expandedAsset === asset.id

    return (
      <TooltipProvider key={asset.id} delayDuration={100}>
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              onClick={() => handleAssetClick(asset.id)}
              className={cn(
                "relative group cursor-pointer rounded-lg border-2 transition-all duration-300",
                "hover:shadow-lg hover:-translate-y-1",
                isExpanded 
                  ? "border-[var(--gold-accent)] bg-[var(--gold-accent-muted)]" 
                  : "border-[var(--border)] bg-white hover:border-[var(--royal-blue)]"
              )}
            >
              <div className={cn("p-4", isExpanded && "p-6")}>
                {/* Stage Badge */}
                <div className={cn(
                  "inline-block px-2 py-1 rounded text-xs font-semibold mb-3",
                  stageColors[asset.stage]
                )}>
                  {asset.stage}
                </div>

                {/* Icon */}
                <div className={cn(
                  "w-10 h-10 mb-3 rounded-lg flex items-center justify-center transition-colors",
                  isExpanded ? "bg-[var(--royal-blue)]" : "bg-[var(--secondary)] group-hover:bg-[var(--royal-blue-light)]"
                )}>
                  <Icon className={cn(
                    "w-5 h-5 transition-colors",
                    isExpanded ? "text-white" : "text-[var(--royal-blue)] group-hover:text-white"
                  )} />
                </div>

                {/* Asset Name */}
                <h4 className="font-semibold text-sm text-[var(--foreground)] mb-1">
                  {asset.name}
                </h4>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-3 animate-in fade-in duration-300">
                    <div>
                      <p className="text-xs font-semibold text-[var(--royal-blue)] mb-1">
                        Strategic Purpose:
                      </p>
                      <p className="text-sm text-[var(--muted-foreground)]">
                        {asset.purpose}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--royal-blue)] mb-1">
                        Sample Deliverable:
                      </p>
                      <p className="text-sm text-[var(--foreground)] italic">
                        "{asset.sample}"
                      </p>
                    </div>
                  </div>
                )}

                {/* Click indicator */}
                {!isExpanded && (
                  <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs text-[var(--muted-foreground)]">Click to expand</span>
                  </div>
                )}
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="max-w-xs">
            <p className="text-sm">{asset.purpose}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  return (
    <div className="my-12">
      {/* Stage Legend */}
      <div className="mb-8 p-6 bg-[var(--secondary)] rounded-lg">
        <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4">Funnel Stage Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {(Object.keys(stageDescriptions) as Array<keyof typeof stageDescriptions>).map((stage) => (
            <div
              key={stage}
              onMouseEnter={() => setHoveredStage(stage)}
              onMouseLeave={() => setHoveredStage(null)}
              className={cn(
                "p-3 rounded-lg transition-all duration-200 cursor-default",
                hoveredStage === stage ? "scale-105 shadow-md" : "hover:shadow-sm",
                stageColors[stage]
              )}
            >
              <div className="font-bold text-sm mb-1">{stage}</div>
              <div className="text-xs opacity-90">{stageDescriptions[stage]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Pillars */}
      <div className="space-y-10">
        {/* Pillar 1 */}
        <div>
          <div className="mb-6">
            <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">
              Content Pillar 1
            </h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              8 base assets covering the complete buyer journey from awareness to close
            </p>
          </div>
          <div className={cn(
            "grid gap-4",
            expandedAsset && PILLAR_1_ASSETS.some(a => a.id === expandedAsset)
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-2 md:grid-cols-4"
          )}>
            {PILLAR_1_ASSETS.map(asset => renderAssetCard(asset, 1))}
          </div>
        </div>

        {/* Pillar 2 */}
        <div>
          <div className="mb-6">
            <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">
              Content Pillar 2
            </h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              8 additional assets providing depth and supporting multiple buyer personas
            </p>
          </div>
          <div className={cn(
            "grid gap-4",
            expandedAsset && PILLAR_2_ASSETS.some(a => a.id === expandedAsset)
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-2 md:grid-cols-4"
          )}>
            {PILLAR_2_ASSETS.map(asset => renderAssetCard(asset, 2))}
          </div>
        </div>
      </div>

      {/* Summary Footer */}
      <div className="mt-10 p-6 bg-gradient-to-r from-[var(--royal-blue)] to-[var(--royal-blue-dark)] rounded-lg text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">16</div>
            <div className="text-sm opacity-90">Base Assets Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">14</div>
            <div className="text-sm opacity-90">Bonus Credits for Customization</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">4</div>
            <div className="text-sm opacity-90">Days to Complete Sprint</div>
          </div>
        </div>
      </div>
    </div>
  )
}
