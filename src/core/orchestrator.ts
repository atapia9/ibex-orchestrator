import { Lead, ContentRequest, OrchestratorResult, OrchestratorConfig } from '../types';
import { LeadPrioritizationEngine } from '../engines/leadPrioritization';
import { ContentGenerationEngine } from '../engines/contentGeneration';
import { BusinessIntelligenceEngine } from '../engines/businessIntelligence';
import { OpportunityDetectionEngine } from '../engines/opportunityDetection';
import { generateId } from '../utils/helpers';
import { logger } from '../utils/logger';

const log = logger.child('Orchestrator');

export class IBEXOrchestrator {
  private leadEngine: LeadPrioritizationEngine;
  private contentEngine: ContentGenerationEngine;
  private biEngine: BusinessIntelligenceEngine;
  private opportunityEngine: OpportunityDetectionEngine;

  constructor(private config: OrchestratorConfig) {
    const { anthropicApiKey, model } = config;
    this.leadEngine        = new LeadPrioritizationEngine();
    this.contentEngine     = new ContentGenerationEngine(anthropicApiKey, model);
    this.biEngine          = new BusinessIntelligenceEngine(anthropicApiKey, model);
    this.opportunityEngine = new OpportunityDetectionEngine(anthropicApiKey, model);
    log.info('IBEX Orchestrator initialized');
  }

  /**
   * Full pipeline: score leads → detect opportunities → generate report.
   */
  async runFullPipeline(leads: Lead[], period = 'Current Period'): Promise<OrchestratorResult> {
    const start = Date.now();
    const sessionId = generateId();
    log.info(`Starting full pipeline [session: ${sessionId}]`);

    const leadScores = this.leadEngine.prioritize(leads);
    const opportunities = this.opportunityEngine.detect(leadScores);
    const metrics = this.biEngine.computeMetrics(leads, leadScores, period);
    const businessReport = await this.biEngine.generateReport(metrics);

    const result: OrchestratorResult = {
      sessionId,
      timestamp: new Date(),
      leadScores,
      opportunities,
      businessReport,
      executionTimeMs: Date.now() - start,
    };

    log.info(`Pipeline complete in ${result.executionTimeMs}ms`);
    return result;
  }

  /**
   * Score leads only (no API calls — instant).
   */
  scoreLeads(leads: Lead[]) {
    return this.leadEngine.prioritize(leads);
  }

  /**
   * Generate content pieces for a list of requests.
   */
  async generateContent(requests: ContentRequest[]) {
    return this.contentEngine.generateBatch(requests);
  }

  /**
   * Generate a BI report for already-scored leads.
   */
  async buildReport(leads: Lead[], period: string) {
    const scored = this.leadEngine.prioritize(leads);
    const metrics = this.biEngine.computeMetrics(leads, scored, period);
    return this.biEngine.generateReport(metrics);
  }

  /**
   * Detect and AI-enrich sales opportunities.
   */
  async detectOpportunities(leads: Lead[], enrich = false) {
    const scored = this.leadEngine.prioritize(leads);
    const opps = this.opportunityEngine.detect(scored);
    return enrich ? this.opportunityEngine.enrichWithAI(opps) : opps;
  }
}
