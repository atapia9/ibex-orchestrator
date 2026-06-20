import { Lead, LeadScore, LeadTemperature, ScoringFactors } from '../types';
import { daysBetween, clamp, generateId } from '../utils/helpers';
import { logger } from '../utils/logger';

const log = logger.child('LeadPrioritization');

// Weights must sum to 1.0
const WEIGHTS = {
  recency:         0.30,
  frequency:       0.25,
  engagement:      0.25,
  diversity:       0.10,
  conversionSpeed: 0.10,
};

export class LeadPrioritizationEngine {
  /**
   * Score and rank a list of leads.
   * Returns leads sorted from highest to lowest score.
   */
  prioritize(leads: Lead[]): LeadScore[] {
    log.info(`Scoring ${leads.length} leads`);

    const scored = leads.map(lead => this.scoreLead(lead));
    scored.sort((a, b) => b.score - a.score);

    const hot  = scored.filter(s => s.temperature === 'hot').length;
    const warm = scored.filter(s => s.temperature === 'warm').length;
    const cold = scored.filter(s => s.temperature === 'cold').length;
    log.info(`Results — hot: ${hot}, warm: ${warm}, cold: ${cold}`);

    return scored;
  }

  scoreLead(lead: Lead): LeadScore {
    const factors = this.calculateFactors(lead);
    const score = this.weightedScore(factors);
    const temperature = this.classify(score);
    const recommendation = this.buildRecommendation(temperature, factors);

    log.debug(`Lead ${lead.id} scored ${score.toFixed(1)} (${temperature})`);

    return { lead, score, temperature, factors, recommendation };
  }

  private calculateFactors(lead: Lead): ScoringFactors {
    const daysSinceContact = daysBetween(lead.lastContactDate, new Date());

    // Recency: score drops linearly from 100 at day 0 to 0 at day 90
    const recency = clamp(100 - (daysSinceContact / 90) * 100, 0, 100);

    // Frequency: 10+ contacts in 90 days = 100
    const frequency = clamp((lead.contactFrequency / 10) * 100, 0, 100);

    // Engagement: direct 0-100 field
    const engagement = clamp(lead.engagementScore, 0, 100);

    // Diversity: 5+ different products = 100
    const diversity = clamp((lead.productDiversity / 5) * 100, 0, 100);

    // Conversion speed: faster is better; 0 days = 100, 180 days = 0
    const days = lead.daysToConversion ?? 90;
    const conversionSpeed = clamp(100 - (days / 180) * 100, 0, 100);

    return { recency, frequency, engagement, diversity, conversionSpeed };
  }

  private weightedScore(f: ScoringFactors): number {
    return (
      f.recency         * WEIGHTS.recency +
      f.frequency       * WEIGHTS.frequency +
      f.engagement      * WEIGHTS.engagement +
      f.diversity       * WEIGHTS.diversity +
      f.conversionSpeed * WEIGHTS.conversionSpeed
    );
  }

  private classify(score: number): LeadTemperature {
    if (score >= 70) return 'hot';
    if (score >= 40) return 'warm';
    return 'cold';
  }

  private buildRecommendation(temp: LeadTemperature, f: ScoringFactors): string {
    if (temp === 'hot') {
      return 'Priority contact — schedule a demo or direct sales call within 24 hours.';
    }
    if (temp === 'warm') {
      const weakest = this.weakestFactor(f);
      return `Nurture lead — focus on improving ${weakest} before escalating to sales.`;
    }
    return 'Long-term nurture — add to drip campaign and reassess in 30 days.';
  }

  private weakestFactor(f: ScoringFactors): string {
    const entries = Object.entries(f) as [keyof ScoringFactors, number][];
    return entries.reduce((min, cur) => cur[1] < min[1] ? cur : min)[0];
  }
}
