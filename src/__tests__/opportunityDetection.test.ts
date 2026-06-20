import { OpportunityDetectionEngine } from '../engines/opportunityDetection';
import { LeadPrioritizationEngine } from '../engines/leadPrioritization';
import { Lead } from '../types';

const leadEngine = new LeadPrioritizationEngine();
const oppEngine  = new OpportunityDetectionEngine('fake-key');

const makeLead = (overrides: Partial<Lead> = {}): Lead => ({
  id: Math.random().toString(36).slice(2),
  name: 'Test Lead',
  email: 'test@example.com',
  company: 'TestCo',
  industry: 'Technology',
  lastContactDate: new Date(),
  contactFrequency: 5,
  engagementScore: 50,
  productDiversity: 2,
  ...overrides,
});

describe('OpportunityDetectionEngine', () => {
  it('returns an array', () => {
    const scored = leadEngine.prioritize([makeLead()]);
    expect(Array.isArray(oppEngine.detect(scored))).toBe(true);
  });

  it('handles empty scored list', () => {
    expect(oppEngine.detect([])).toEqual([]);
  });

  it('detects upsell for hot leads with low diversity', () => {
    const lead = makeLead({ engagementScore: 95, contactFrequency: 10, productDiversity: 1, daysToConversion: 10 });
    const scored = leadEngine.prioritize([lead]);
    const opps = oppEngine.detect(scored);
    expect(opps.some(o => o.type === 'upsell')).toBe(true);
  });

  it('detects reactivation for cold high-engagement leads', () => {
    const lead = makeLead({
      engagementScore: 72,
      contactFrequency: 1,
      productDiversity: 1,
      lastContactDate: new Date(Date.now() - 70 * 86400000),
    });
    const scored = leadEngine.prioritize([lead]);
    const opps = oppEngine.detect(scored);
    expect(opps.some(o => o.type === 'reactivation')).toBe(true);
  });

  it('sorts results by priority (high first)', () => {
    const leads = [
      makeLead({ engagementScore: 72, contactFrequency: 1, lastContactDate: new Date(Date.now() - 70 * 86400000) }),
      makeLead({ engagementScore: 95, contactFrequency: 10, productDiversity: 1, daysToConversion: 10 }),
    ];
    const scored = leadEngine.prioritize(leads);
    const opps = oppEngine.detect(scored);

    if (opps.length > 1) {
      const priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };
      expect(priorityOrder[opps[0].priority]).toBeLessThanOrEqual(priorityOrder[opps[1].priority]);
    }
  });

  it('each opportunity has required fields', () => {
    const lead = makeLead({ engagementScore: 95, contactFrequency: 10, productDiversity: 1, daysToConversion: 10 });
    const scored = leadEngine.prioritize([lead]);
    const opps = oppEngine.detect(scored);

    opps.forEach(opp => {
      expect(opp).toHaveProperty('id');
      expect(opp).toHaveProperty('type');
      expect(opp).toHaveProperty('priority');
      expect(opp).toHaveProperty('lead');
      expect(opp).toHaveProperty('estimatedValue');
      expect(opp).toHaveProperty('probability');
      expect(opp).toHaveProperty('description');
      expect(Array.isArray(opp.suggestedActions)).toBe(true);
    });
  });

  it('probability is between 0 and 1', () => {
    const lead = makeLead({ engagementScore: 90, contactFrequency: 9, productDiversity: 1, daysToConversion: 20 });
    const scored = leadEngine.prioritize([lead]);
    const opps = oppEngine.detect(scored);
    opps.forEach(opp => {
      expect(opp.probability).toBeGreaterThanOrEqual(0);
      expect(opp.probability).toBeLessThanOrEqual(1);
    });
  });
});
