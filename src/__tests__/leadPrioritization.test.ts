import { LeadPrioritizationEngine } from '../engines/leadPrioritization';
import { Lead } from '../types';

const engine = new LeadPrioritizationEngine();

const makeLead = (overrides: Partial<Lead> = {}): Lead => ({
  id: '1',
  name: 'Test Lead',
  email: 'test@example.com',
  lastContactDate: new Date(),
  contactFrequency: 5,
  engagementScore: 50,
  productDiversity: 2,
  ...overrides,
});

describe('LeadPrioritizationEngine', () => {
  describe('prioritize()', () => {
    it('returns scores sorted descending', () => {
      const leads = [
        makeLead({ id: '1', engagementScore: 20, contactFrequency: 1 }),
        makeLead({ id: '2', engagementScore: 95, contactFrequency: 10 }),
        makeLead({ id: '3', engagementScore: 60, contactFrequency: 5 }),
      ];
      const scores = engine.prioritize(leads);
      expect(scores[0].score).toBeGreaterThanOrEqual(scores[1].score);
      expect(scores[1].score).toBeGreaterThanOrEqual(scores[2].score);
    });

    it('returns same count as input', () => {
      const leads = [makeLead({ id: '1' }), makeLead({ id: '2' }), makeLead({ id: '3' })];
      expect(engine.prioritize(leads)).toHaveLength(3);
    });

    it('handles empty list', () => {
      expect(engine.prioritize([])).toEqual([]);
    });
  });

  describe('scoreLead() — temperature classification', () => {
    it('classifies hot when score >= 70', () => {
      const lead = makeLead({
        engagementScore: 95,
        contactFrequency: 10,
        productDiversity: 5,
        daysToConversion: 10,
        lastContactDate: new Date(),
      });
      const result = engine.scoreLead(lead);
      expect(result.temperature).toBe('hot');
      expect(result.score).toBeGreaterThanOrEqual(70);
    });

    it('classifies cold when score < 40', () => {
      const lead = makeLead({
        engagementScore: 5,
        contactFrequency: 0,
        productDiversity: 1,
        daysToConversion: 180,
        lastContactDate: new Date(Date.now() - 89 * 86400000),
      });
      const result = engine.scoreLead(lead);
      expect(result.temperature).toBe('cold');
      expect(result.score).toBeLessThan(40);
    });

    it('classifies warm for mid-range scores', () => {
      const lead = makeLead({
        engagementScore: 50,
        contactFrequency: 4,
        productDiversity: 2,
        daysToConversion: 90,
        lastContactDate: new Date(Date.now() - 30 * 86400000),
      });
      const result = engine.scoreLead(lead);
      expect(result.temperature).toBe('warm');
    });
  });

  describe('scoreLead() — recency factor', () => {
    it('scores higher for recent contact', () => {
      const recent = engine.scoreLead(makeLead({ lastContactDate: new Date() }));
      const old    = engine.scoreLead(makeLead({ lastContactDate: new Date(Date.now() - 89 * 86400000) }));
      expect(recent.score).toBeGreaterThan(old.score);
    });
  });

  describe('scoreLead() — frequency factor', () => {
    it('scores higher for more contacts', () => {
      const frequent = engine.scoreLead(makeLead({ contactFrequency: 10 }));
      const rare     = engine.scoreLead(makeLead({ contactFrequency: 1 }));
      expect(frequent.score).toBeGreaterThan(rare.score);
    });
  });

  describe('scoreLead() — engagement factor', () => {
    it('scores higher for high engagement', () => {
      const high = engine.scoreLead(makeLead({ engagementScore: 100 }));
      const low  = engine.scoreLead(makeLead({ engagementScore: 0 }));
      expect(high.score).toBeGreaterThan(low.score);
    });
  });

  describe('scoreLead() — output structure', () => {
    it('includes all required fields', () => {
      const result = engine.scoreLead(makeLead());
      expect(result).toHaveProperty('lead');
      expect(result).toHaveProperty('score');
      expect(result).toHaveProperty('temperature');
      expect(result).toHaveProperty('factors');
      expect(result).toHaveProperty('recommendation');
    });

    it('score is between 0 and 100', () => {
      const result = engine.scoreLead(makeLead({ engagementScore: 50, contactFrequency: 5 }));
      expect(result.score).toBeGreaterThanOrEqual(0);
      expect(result.score).toBeLessThanOrEqual(100);
    });

    it('recommendation is a non-empty string', () => {
      const result = engine.scoreLead(makeLead());
      expect(typeof result.recommendation).toBe('string');
      expect(result.recommendation.length).toBeGreaterThan(0);
    });

    it('includes all scoring factors', () => {
      const result = engine.scoreLead(makeLead());
      expect(result.factors).toHaveProperty('recency');
      expect(result.factors).toHaveProperty('frequency');
      expect(result.factors).toHaveProperty('engagement');
      expect(result.factors).toHaveProperty('diversity');
      expect(result.factors).toHaveProperty('conversionSpeed');
    });
  });

  describe('scoreLead() — missing optional fields', () => {
    it('handles missing daysToConversion gracefully', () => {
      const lead = makeLead({ daysToConversion: undefined });
      expect(() => engine.scoreLead(lead)).not.toThrow();
    });

    it('clamps engagementScore > 100 to 100', () => {
      const result = engine.scoreLead(makeLead({ engagementScore: 999 }));
      expect(result.factors.engagement).toBeLessThanOrEqual(100);
    });
  });
});
