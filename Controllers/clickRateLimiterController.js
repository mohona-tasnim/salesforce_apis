// Define the rate limiter (e.g., 1 request per 2 seconds)

const rateLimit = require('express-rate-limit');

const clickingRateLimiter = rateLimit({
  windowMs: 2 * 1000,       // 2 seconds window
  max: 1,                   // Limit each IP to 1 request per windowMs
  standardHeaders: true,    // Return rate limit info in the `RateLimit-*` headers

  // message: 'Too many requests, please try again later.',

  handler: (req, res) => {
    res.status(500).json({
      result: "Error",
      message: "Too many requests, please try again later!",
    });
  },
  keyGenerator: (req, res) => req.ip,
});

module.exports = clickingRateLimiter;