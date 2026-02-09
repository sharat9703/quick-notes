import rateLimit from 'express-rate-limit';

// Get rate limit configuration from environment variables with defaults
const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10);
const RATE_LIMIT_MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10);

// Rate limiter for POST /notes: configurable requests per window per user
export const createNoteRateLimiter = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MS,
  max: RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    // Rate limit per user (from auth middleware)
    return (req as any).userId || req.ip;
  },
  handler: (req, res) => {
    const windowSeconds = Math.ceil(RATE_LIMIT_WINDOW_MS / 1000);
    res.status(429).json({
      error: `Rate limit exceeded. Maximum ${RATE_LIMIT_MAX_REQUESTS} notes per ${windowSeconds} seconds`,
      retryAfter: `${windowSeconds} seconds`
    });
  }
});
