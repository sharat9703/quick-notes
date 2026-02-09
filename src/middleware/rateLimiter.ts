import rateLimit from 'express-rate-limit';

// Rate limiter for POST /notes: 10 requests per minute per user
export const createNoteRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    // Rate limit per user (from auth middleware)
    return (req as any).userId || req.ip;
  },
  handler: (req, res) => {
    res.status(429).json({
      error: 'Rate limit exceeded. Maximum 10 notes per minute',
      retryAfter: '60 seconds'
    });
  }
});
