import 'dotenv/config';
import { IBEXOrchestrator } from './core/orchestrator';
import { Lead } from './types';
import { logger } from './utils/logger';

export { IBEXOrchestrator } from './core/orchestrator';
export { LeadPrioritizationEngine } from './engines/leadPrioritization';
export { ContentGenerationEngine } from './engines/contentGeneration';
export { BusinessIntelligenceEngine } from './engines/businessIntelligence';
export { OpportunityDetectionEngine } from './engines/opportunityDetection';
export * from './types';

// ─── Quick sanity-check when run directly ───────────────────────────────────

if (require.main === module) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    logger.error('ANTHROPIC_API_KEY not set. Create a .env file or export the variable.');
    process.exit(1);
  }

  const orchestrator = new IBEXOrchestrator({ anthropicApiKey: apiKey });

  const sampleLeads: Lead[] = [
    {
      id: '1', name: 'Ana García', email: 'ana@techcorp.mx',
      company: 'TechCorp', industry: 'Technology',
      lastContactDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      contactFrequency: 8, engagementScore: 85, productDiversity: 2, daysToConversion: 30,
    },
    {
      id: '2', name: 'Carlos López', email: 'carlos@financegroup.mx',
      company: 'Finance Group', industry: 'Finance',
      lastContactDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
      contactFrequency: 3, engagementScore: 40, productDiversity: 1,
    },
  ];

  orchestrator.runFullPipeline(sampleLeads, 'June 2026').then(result => {
    logger.info('Pipeline result', {
      session: result.sessionId,
      leads: result.leadScores?.length,
      opportunities: result.opportunities?.length,
      executionMs: result.executionTimeMs,
    });
  });
}
