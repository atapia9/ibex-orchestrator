// ─── Lead Types ─────────────────────────────────────────────────────────────

export interface Lead {
  id: string;
  name: string;
  email: string;
  company?: string;
  industry?: string;
  lastContactDate: Date;
  contactFrequency: number;    // contacts in last 90 days
  engagementScore: number;     // 0-100
  productDiversity: number;    // number of products interested in
  daysToConversion?: number;   // historical avg days to close
  tags?: string[];
  metadata?: Record<string, unknown>;
}

export type LeadTemperature = 'hot' | 'warm' | 'cold';

export interface LeadScore {
  lead: Lead;
  score: number;              // 0-100
  temperature: LeadTemperature;
  factors: ScoringFactors;
  recommendation: string;
}

export interface ScoringFactors {
  recency: number;
  frequency: number;
  engagement: number;
  diversity: number;
  conversionSpeed: number;
}

// ─── Content Types ──────────────────────────────────────────────────────────

export type ContentType = 'email' | 'social_post' | 'blog_article' | 'sales_pitch' | 'follow_up';
export type ContentTone = 'professional' | 'casual' | 'urgent' | 'friendly' | 'formal';

export interface ContentRequest {
  type: ContentType;
  tone: ContentTone;
  targetAudience: string;
  keyPoints: string[];
  leadContext?: Lead;
  maxLength?: number;
}

export interface GeneratedContent {
  id: string;
  type: ContentType;
  tone: ContentTone;
  content: string;
  subject?: string;      // for emails
  hashtags?: string[];   // for social posts
  wordCount: number;
  createdAt: Date;
}

// ─── Business Intelligence Types ────────────────────────────────────────────

export interface BusinessMetrics {
  period: string;
  totalLeads: number;
  hotLeads: number;
  warmLeads: number;
  coldLeads: number;
  conversionRate: number;       // 0-1
  avgDealSize: number;
  totalRevenue: number;
  topIndustries: IndustryStats[];
  growthRate: number;           // month-over-month %
}

export interface IndustryStats {
  industry: string;
  leadCount: number;
  conversionRate: number;
  avgRevenue: number;
}

export interface BusinessReport {
  id: string;
  title: string;
  period: string;
  metrics: BusinessMetrics;
  insights: string[];
  recommendations: string[];
  generatedAt: Date;
}

// ─── Opportunity Types ──────────────────────────────────────────────────────

export type OpportunityType = 'upsell' | 'cross_sell' | 'reactivation' | 'referral' | 'expansion';
export type OpportunityPriority = 'high' | 'medium' | 'low';

export interface Opportunity {
  id: string;
  type: OpportunityType;
  priority: OpportunityPriority;
  lead: Lead;
  estimatedValue: number;
  probability: number;        // 0-1
  description: string;
  suggestedActions: string[];
  deadline?: Date;
}

// ─── Orchestrator Types ─────────────────────────────────────────────────────

export interface OrchestratorResult {
  sessionId: string;
  timestamp: Date;
  leadScores?: LeadScore[];
  generatedContent?: GeneratedContent[];
  businessReport?: BusinessReport;
  opportunities?: Opportunity[];
  executionTimeMs: number;
}

export interface OrchestratorConfig {
  anthropicApiKey: string;
  model?: string;
  logLevel?: 'debug' | 'info' | 'warn' | 'error';
  maxRetries?: number;
}
