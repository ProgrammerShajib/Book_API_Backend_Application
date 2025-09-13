require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/authorRoutes');
const bookRoutes = require('./routes/bookRoutes');
const promClient = require('prom-client');

const app = express();
app.use(express.json());

// Prometheus registry
const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });

// Custom counter metric
const httpRequestCounter = new promClient.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "router", "status"],
});
register.registerMetric(httpRequestCounter);


// Middleware to count requests
app.use((req, res, next) => {
  res.on("finish", () => {
    httpRequestCounter.inc({
      method: req.method,
      router: req.route ? req.route.path : req.path,
      status: res.statusCode,
    });
  });
  next();
});

// Expose /metrics endpoint for Prometheus
app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (err) {
    res.status(500).end(err.message);
  }
});

// API routes
app.use('/api/author', authRoutes);
app.use('/api/book', bookRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is now running at port ${PORT}`));