/**
 * Interactive demo — shows all 4 engines without requiring an API key
 * for the lead scoring engine (pure math), and uses the API for the rest.
 *
 * Usage: npm run demo
 */
import 'dotenv/config';
import { LeadPrioritizationEngine } from './engines/leadPrioritization';
import { ContentGenerationEngine } from './engines/contentGeneration';
import { BusinessIntelligenceEngine } from './engines/businessIntelligence';
import { OpportunityDetectionEngine } from './engines/opportunityDetection';
import { Lead, ContentRequest } from './types';
import { logger } from './utils/logger';
import { formatCurrency } from './utils/helpers';

const log = logger.child('Demo');

const SAMPLE_LEADS: Lead[] = [
  {
    id: '1', name: 'María Rodríguez', email: 'maria@innovatech.mx',
    company: 'InnovaTech', industry: 'Technology',
    lastContactDate: new Date(Date.now() - 2 * 86400000),
    contactFrequency: 9, engagementScore: 90, productDiversity: 4, daysToConversion: 25,
    tags: ['enterprise', 'hot'],
  },
  {
    id: '2', name: 'Roberto Sánchez', email: 'roberto@construmax.mx',
    company: 'ConstruMax', industry: 'Construction',
    lastContactDate: new Date(Date.now() - 20 * 86400000),
    contactFrequency: 5, engagementScore: 55, productDiversity: 2, daysToConversion: 75,
  },
  {
    id: '3', name: 'Sofía Martínez', email: 'sofia@saludplus.mx',
    company: 'SaludPlus', industry: 'Healthcare',
    lastContactDate: new Date(Date.now() - 70 * 86400000),
    contactFrequency: 1, engagementScore: 72, productDiversity: 1,
  },
  {
    id: '4', name: 'Javier Torres', email: 'javier@edulearn.mx',
    company: 'EduLearn', industry: 'Education',
    lastContactDate: new Date(Date.now() - 5 * 86400000),
    contactFrequency: 7, engagementScore: 78, productDiversity: 3, daysToConversion: 40,
  },
  {
    id: '5', name: 'Lucía Hernández', email: 'lucia@retailmx.mx',
    company: 'RetailMX', industry: 'Retail',
    lastContactDate: new Date(Date.now() - 85 * 86400000),
    contactFrequency: 2, engagementScore: 30, productDiversity: 1,
  },
];

function divider(title: string) {
  const line = '─'.repeat(60);
  console.log(`\n${line}`);
  console.log(`  ${title}`);
  console.log(line);
}

async function runDemo() {
  console.log('\n════════════════════════════════════════════════════════════');
  console.log('  🤖  IBEX AI Business Orchestrator — Live Demo');
  console.log('════════════════════════════════════════════════════════════\n');

  // ── 1. Lead Prioritization (no API key needed) ───────────────────────────
  divider('ENGINE 1 · Lead Prioritization');
  const leadEngine = new LeadPrioritizationEngine();
  const scored = leadEngine.prioritize(SAMPLE_LEADS);

  scored.forEach(s => {
    const icon = s.temperature === 'hot' ? '🔥' : s.temperature === 'warm' ? '🌤️' : '❄️';
    console.log(`  ${icon}  ${s.lead.name.padEnd(25)} score: ${s.score.toFixed(1).padStart(5)}  [${s.temperature.toUpperCase()}]`);
    console.log(`      → ${s.recommendation}`);
  });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    log.warn('ANTHROPIC_API_KEY not set — skipping AI-powered engines (Content, BI, Opportunities)');
    console.log('\n  Set ANTHROPIC_API_KEY in .env to unlock all engines.\n');
    return;
  }

  // ── 2. Content Generation ────────────────────────────────────────────────
  divider('ENGINE 2 · Content Generation');
  const contentEngine = new ContentGenerationEngine(apiKey);
  const hotLead = scored.find(s => s.temperature === 'hot')?.lead ?? SAMPLE_LEADS[0];

  const request: ContentRequest = {
    type: 'email',
    tone: 'professional',
    targetAudience: 'B2B decision makers in technology',
    keyPoints: ['ROI improvement of 40%', 'Quick 2-week implementation', 'Dedicated support team'],
    leadContext: hotLead,
  };

  const content = await contentEngine.generate(request);
  console.log(`\n  Generated ${content.type} for ${hotLead.name} (${content.wordCount} words):`);
  if (content.subject) console.log(`  Subject: ${content.subject}`);
  console.log('\n' + content.content.split('\n').map(l => `  ${l}`).join('\n'));

  // ── 3. Business Intelligence ─────────────────────────────────────────────
  divider('ENGINE 3 · Business Intelligence');
  const biEngine = new BusinessIntelligenceEngine(apiKey);
  const metrics = biEngine.computeMetrics(SAMPLE_LEADS, scored, 'June 2026');
  const report = await biEngine.generateReport(metrics);

  console.log(`\n  📊  ${report.title}`);
  console.log(`  Total leads : ${metrics.totalLeads}  (🔥 ${metrics.hotLeads}  🌤️ ${metrics.warmLeads}  ❄️ ${metrics.coldLeads})`);
  console.log(`  Conversion  : ${(metrics.conversionRate * 100).toFixed(1)}%`);
  console.log(`  Revenue     : ${formatCurrency(metrics.totalRevenue)}`);
  console.log(`  Growth MoM  : ${metrics.growthRate.toFixed(1)}%`);
  console.log('\n  Key Insights:');
  report.insights.forEach((insight, i) => console.log(`    ${i + 1}. ${insight}`));
  console.log('\n  Recommendations:');
  report.recommendations.forEach((rec, i) => console.log(`    ${i + 1}. ${rec}`));

  // ── 4. Opportunity Detection ─────────────────────────────────────────────
  divider('ENGINE 4 · Opportunity Detection');
  const oppEngine = new OpportunityDetectionEngine(apiKey);
  const opportunities = oppEngine.detect(scored);

  console.log(`\n  Detected ${opportunities.length} opportunities:\n`);
  opportunities.forEach(opp => {
    const icon = opp.priority === 'high' ? '🎯' : opp.priority === 'medium' ? '📌' : '💡';
    console.log(`  ${icon}  [${opp.priority.toUpperCase()}] ${opp.type.replace('_', ' ').toUpperCase()} — ${opp.lead.name}`);
    console.log(`      Est. value: ${formatCurrency(opp.estimatedValue)} | Probability: ${(opp.probability * 100).toFixed(0)}%`);
    console.log(`      ${opp.description}`);
    opp.suggestedActions.slice(0, 2).forEach(a => console.log(`        • ${a}`));
    console.log();
  });

  console.log('════════════════════════════════════════════════════════════');
  console.log('  ✅  Demo complete! All 4 engines executed successfully.');
  console.log('════════════════════════════════════════════════════════════\n');
}

runDemo().catch(err => {
  logger.error('Demo failed', err);
  process.exit(1);
});
