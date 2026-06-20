import Anthropic from '@anthropic-ai/sdk';
import { Lead, LeadScore, Opportunity, OpportunityType, OpportunityPriority } from '../types';
import { generateId, daysBetween } from '../utils/helpers';
import { logger } from '../utils/logger';

const log = logger.child('OpportunityDetection');

export class OpportunityDetectionEngine {
  private client: Anthropic;
  private model: string;

  constructor(apiKey: string, model = 'claude-haiku-4-5-20251001') {
    this.client = new Anthropic({ apiKey });
    this.model = model;
  }

  detect(scoredLeads: LeadScore[]): Opportunity[] {
    log.info(`Detecting opportunities from ${scoredLeads.length} scored leads`);

    const opportunities: Opportunity[] = [];

    for (const scored of scoredLeads) {
      const detected = this.analyzeForOpportunities(scored);
      opportunities.push(...detected);
    }

    opportunities.sort((a, b) => {
      const priorityOrder: Record<OpportunityPriority, number> = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority] ||
             b.estimatedValue - a.estimatedValue;
    });

    log.info(`Detected ${opportunities.length} opportunities`);
    return opportunities;
  }

  async enrichWithAI(opportunities: Opportunity[]): Promise<Opportunity[]> {
    log.info(`Enriching ${opportunities.length} opportunities with AI`);

    const enriched = await Promise.all(
      opportunities.slice(0, 5).map(opp => this.enrichOpportunity(opp))
    );

    return [...enriched, ...opportunities.slice(5)];
  }

  private analyzeForOpportunities(scored: LeadScore): Opportunity[] {
    const { lead, score, temperature } = scored;
    const opportunities: Opportunity[] = [];
    const now = new Date();

    // Upsell — hot leads with low product diversity
    if (temperature === 'hot' && lead.productDiversity < 3) {
      opportunities.push(this.createOpportunity('upsell', lead, {
        priority: 'high',
        estimatedValue: 25_000,
        probability: 0.7,
        description: `${lead.name} is highly engaged but only using ${lead.productDiversity} product(s). Upsell opportunity.`,
        suggestedActions: [
          'Schedule product demo for additional modules',
          'Send personalized case studies',
          'Offer bundle discount',
        ],
      }));
    }

    // Cross-sell — warm leads in specific industries
    if (temperature === 'warm' && lead.productDiversity >= 2) {
      opportunities.push(this.createOpportunity('cross_sell', lead, {
        priority: 'medium',
        estimatedValue: 15_000,
        probability: 0.5,
        description: `${lead.name} is engaged across ${lead.productDiversity} products — good candidate for complementary solutions.`,
        suggestedActions: [
          'Map current product usage to identify gaps',
          'Propose complementary solution',
          'Introduce to solutions consultant',
        ],
      }));
    }

    // Reactivation — cold leads with past high engagement
    if (temperature === 'cold' && lead.engagementScore > 60) {
      const daysSilent = daysBetween(lead.lastContactDate, now);
      opportunities.push(this.createOpportunity('reactivation', lead, {
        priority: daysSilent > 60 ? 'high' : 'medium',
        estimatedValue: 10_000,
        probability: 0.3,
        description: `${lead.name} was highly engaged (score: ${lead.engagementScore}) but has gone silent for ${daysSilent} days.`,
        suggestedActions: [
          'Send re-engagement email with new value proposition',
          'Share relevant industry insights',
          'Offer free consultation or audit',
        ],
        deadline: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
      }));
    }

    // Referral — high scorers with good conversion history
    if (score >= 75 && (lead.daysToConversion ?? 999) < 45) {
      opportunities.push(this.createOpportunity('referral', lead, {
        priority: 'medium',
        estimatedValue: 20_000,
        probability: 0.4,
        description: `${lead.name} converts quickly — strong referral candidate.`,
        suggestedActions: [
          'Invite to customer advisory board',
          'Request case study or testimonial',
          'Launch referral incentive program',
        ],
      }));
    }

    return opportunities;
  }

  private createOpportunity(
    type: OpportunityType,
    lead: Lead,
    opts: Omit<Opportunity, 'id' | 'type' | 'lead'>
  ): Opportunity {
    return { id: generateId(), type, lead, ...opts };
  }

  private async enrichOpportunity(opp: Opportunity): Promise<Opportunity> {
    const prompt = `You are a B2B sales strategist. Improve the following opportunity's suggested actions to be more specific and actionable.

Opportunity type: ${opp.type}
Lead: ${opp.lead.name}, ${opp.lead.company ?? 'unknown company'}, industry: ${opp.lead.industry ?? 'unknown'}
Description: ${opp.description}
Current actions:
${opp.suggestedActions.map((a, i) => `${i + 1}. ${a}`).join('\n')}

Return ONLY a numbered list of 3 improved actions, no preamble.`;

    try {
      const message = await this.client.messages.create({
        model: this.model,
        max_tokens: 512,
        messages: [{ role: 'user', content: prompt }],
      });
      const raw = (message.content[0] as { type: string; text: string }).text;
      const improved = raw.split('\n')
        .map(l => l.replace(/^\d+\.\s*/, '').trim())
        .filter(Boolean);

      return { ...opp, suggestedActions: improved.length ? improved : opp.suggestedActions };
    } catch {
      log.warn(`Could not enrich opportunity ${opp.id} — using original actions`);
      return opp;
    }
  }
}
