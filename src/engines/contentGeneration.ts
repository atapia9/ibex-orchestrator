import Anthropic from '@anthropic-ai/sdk';
import { ContentRequest, GeneratedContent, ContentType } from '../types';
import { generateId, truncate } from '../utils/helpers';
import { logger } from '../utils/logger';

const log = logger.child('ContentGeneration');

const MAX_LENGTHS: Record<ContentType, number> = {
  email:        800,
  social_post:  280,
  blog_article: 2000,
  sales_pitch:  600,
  follow_up:    400,
};

export class ContentGenerationEngine {
  private client: Anthropic;
  private model: string;

  constructor(apiKey: string, model = 'claude-haiku-4-5-20251001') {
    this.client = new Anthropic({ apiKey });
    this.model = model;
  }

  async generate(request: ContentRequest): Promise<GeneratedContent> {
    log.info(`Generating ${request.type} (${request.tone})`);

    const prompt = this.buildPrompt(request);
    const maxLen = request.maxLength ?? MAX_LENGTHS[request.type];

    const message = await this.client.messages.create({
      model: this.model,
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const raw = (message.content[0] as { type: string; text: string }).text;
    const content = truncate(raw.trim(), maxLen);
    const wordCount = content.split(/\s+/).filter(Boolean).length;

    log.info(`Generated ${wordCount} words for ${request.type}`);

    return {
      id: generateId(),
      type: request.type,
      tone: request.tone,
      content,
      subject:   request.type === 'email'       ? this.extractSubject(content) : undefined,
      hashtags:  request.type === 'social_post'  ? this.extractHashtags(content) : undefined,
      wordCount,
      createdAt: new Date(),
    };
  }

  async generateBatch(requests: ContentRequest[]): Promise<GeneratedContent[]> {
    log.info(`Generating batch of ${requests.length} pieces`);
    return Promise.all(requests.map(r => this.generate(r)));
  }

  private buildPrompt(req: ContentRequest): string {
    const leadCtx = req.leadContext
      ? `\nTarget lead: ${req.leadContext.name} from ${req.leadContext.company ?? 'unknown company'}, industry: ${req.leadContext.industry ?? 'unknown'}.`
      : '';

    return [
      `You are an expert business copywriter.`,
      `Write a ${req.type.replace('_', ' ')} with a ${req.tone} tone for the following audience: ${req.targetAudience}.${leadCtx}`,
      `Key points to include:\n${req.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}`,
      `Keep it concise and impactful. Output only the content itself, no meta-commentary.`,
      req.type === 'email' ? `Start with "Subject: <subject line>" on the first line.` : '',
      req.type === 'social_post' ? `End with relevant hashtags.` : '',
    ].filter(Boolean).join('\n\n');
  }

  private extractSubject(content: string): string {
    const match = content.match(/^Subject:\s*(.+)/im);
    return match ? match[1].trim() : 'No subject';
  }

  private extractHashtags(content: string): string[] {
    return (content.match(/#\w+/g) ?? []);
  }
}
