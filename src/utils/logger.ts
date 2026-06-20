type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVELS: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };

const COLORS: Record<LogLevel, string> = {
  debug: '\x1b[36m',  // cyan
  info:  '\x1b[32m',  // green
  warn:  '\x1b[33m',  // yellow
  error: '\x1b[31m',  // red
};
const RESET = '\x1b[0m';

class Logger {
  private minLevel: number;
  private context: string;

  constructor(context = 'IBEX', level: LogLevel = 'info') {
    this.context = context;
    this.minLevel = LEVELS[level];
  }

  private log(level: LogLevel, message: string, data?: unknown): void {
    if (LEVELS[level] < this.minLevel) return;
    const ts = new Date().toISOString();
    const color = COLORS[level];
    const prefix = `${color}[${level.toUpperCase()}]${RESET} ${ts} [${this.context}]`;
    if (data !== undefined) {
      console.log(`${prefix} ${message}`, data);
    } else {
      console.log(`${prefix} ${message}`);
    }
  }

  debug(msg: string, data?: unknown) { this.log('debug', msg, data); }
  info(msg: string, data?: unknown)  { this.log('info',  msg, data); }
  warn(msg: string, data?: unknown)  { this.log('warn',  msg, data); }
  error(msg: string, data?: unknown) { this.log('error', msg, data); }

  child(context: string): Logger {
    return new Logger(`${this.context}:${context}`, Object.keys(LEVELS)[this.minLevel] as LogLevel);
  }
}

export const logger = new Logger(
  'IBEX',
  (process.env.LOG_LEVEL as LogLevel) ?? 'info'
);
