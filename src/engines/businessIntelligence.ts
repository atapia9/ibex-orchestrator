import Anthropic from '@anthropic-ai/sdk';
import { Lead, LeadScore, BusinessMetrics, BusinessReport, IndustryStats } from '../types';
import { generateId, formatCurrency } from '../utils/helpers';
import { logger } from '../utils/logger';

const log = logger.child('BusinessIntelligence');

export class BusinessIntelligenceEngine {
  private client: Anthropic;
  private model: string;

  constructor(apiKey: string, model = 'claude-haiku-4-5-20251001') {
    this.client = new Anthropic({ apiKey });
    this.model = model;
  }

  computeMetrics(leads: Lead[], scoredLeads: LeadScore[], period: string): BusinessMetrics {
    log.info(`Computing metrics for period: ${period}`);

    const hot  = scoredLeads.filter(s => s.temperature === 'hot').length;
    const warm = scoredLeads.filter(s => s.temperature === 'warm').length;
    const cold = scoredLeads.filter(s => s.temperature === 'cold').length;

    const converted = leads.filter(l => l.daysToConversion !== undefined);
    const conversionRate = leads.length > 0 ? converted.length / leads.length : 0;

    const avgDealSize = 45_000; // placeholder — replace with real data
    const totalRevenue = converted.length * avgDealSize;

    const topIndustries = this.aggregateByIndustry(leads, scoredLeads);
    const growthRate = this.estimateGrowthRate(leads);

    return {
      period,
      totalLeads: leads.length,
      hotLeads: hot,
      warmLeads: warm,
      coldLeads: cold,
      conversionRate,
      avgDealSize,
      totalRevenue,
      topIndustries,
      growthRate,
    };
  }

  async generateReport(metrics: BusinessMetrics): Promise<BusinessReport> {
    log.info(`Generating AI report for ${metrics.period}`);

    const prompt = this.buildReportPrompt(metrics);
    const message = await this.client.messages.create({
      model: this.model,
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    });

    const raw = (message.content[0] as { type: string; text: string }).text;
    const { insights, recommendations } = this.parseInsights(raw);

    log.info(`Report generated: ${insights.length} insights, ${recommendations.length} recommendations`);

    return {
      id: generateId(),
      title: `Business Intelligence Report — ${metrics.period}`,
      period: metrics.period,
      metrics,
      insights,
      recommendations,
      generatedAt: new Date(),
    };
  }

  private aggregateByIndustry(leads: Lead[], scored: LeadScore[]): IndustryStats[] {
    const map = new Map<string, { leads: Lead[]; scores: LeadScore[] }>();

    leads.forEach(lead => {
      const industry = lead.industry ?? 'Unknown';
      if (!map.has(industry)) map.set(industry, { leads: [], scores: [] });
      map.get(industry)!.leads.push(lead);
    });

    scored.forEach(s => {
      const industry = s.lead.industry ?? 'Unknown';
      map.get(industry)?.scores.push(s);
    });

    return Array.from(map.entries())
      .map(([industry, { leads, scores }]) => {
        const converted = leads.filter(l => l.daysToConversion !== undefined).length;
        return {
          industry,
          leadCount: leads.length,
          conversionRate: leads.length > 0 ? converted / leads.length : 0,
          avgRevenue: converted * 45_000,
        };
      })
      .sort((a, b) => b.leadCount - a.leadCount)
      .slice(0, 5);
  }

  private estimateGrowthRate(leads: Lead[]): number {
    // Rough proxy: % of leads contacted in last 30 days vs 30-60 days ago
    const now = Date.now();
    const MS30 = 30 * 24 * 60 * 60 * 1000;
    const recent = leads.filter(l => now - l.lastContactDate.getTime() < MS30).length;
    const prior  = leads.filter(l => {
      const age = now - l.lastContactDate.getTime();
      return age >= MS30 && age < 2 * MS30;
    }).length;
    return prior > 0 ? ((recent - prior) / prior) * 100 : 0;
  }

  private buildReportPrompt(m: BusinessMetrics): string {
    return `You are a senior business analyst. Based on these metrics, provide 3-5 key insights and 3-5 actionable recommendations.

METRICS — ${m.period}:
- Total leads: ${m.totalLeads} (Hot: ${m.hotLeads}, Warm: ${m.warmLeads}, Cold: ${m.coldLeads})
- Conversion rate: ${(m.conversionRate * 100).toFixed(1)}%
- Total revenue: ${formatCurrency(m.totalRevenue)}
- Avg deal size: ${formatCurrency(m.avgDealSize)}
- MoM growth: ${m.growthRate.toFixed(1)}%
- Top industries: ${m.topIndustries.map(i => i.industry).join(', ')}

Format your response as:
INSIGHTS:
1. <insight>
2. <insight>
...

RECOMMENDATIONS:
1. <recommendation>
2. <recommendation>
...`;
  }

  private parseInsights(text: string): { insights: string[]; recommendations: string[] } {
    const insightBlock = text.match(/INSIGHTS:\n([\s\S]*?)(?:RECOMMENDATIONS:|$)/i)?.[1] ?? '';
    const recBlock     = text.match(/RECOMMENDATIONS:\n([\s\S]*?)$/i)?.[1] ?? '';

    const parse = (block: string) =>
      block.split('\n')
        .map(l => l.replace(/^\d+\.\s*/, '').trim())
        .filter(Boolean);

    return {
      insights:        parse(insightBlock),
      recommendations: parse(recBlock),
    };
  }
}
