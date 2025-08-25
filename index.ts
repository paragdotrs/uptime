import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: 'Hello from Express with Bun!', 
    timestamp: new Date().toISOString(),
    status: 'healthy'
  });
});

app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
});

app.post('/slack/actions', express.json(), (req: Request, res: Response) => {
    const payload = JSON.parse(req.body.payload);
    console.log('📨 Slack action received:', payload);
    res.status(200).send(); // Must respond quickly
});

app.get('/api/test', (req: Request, res: Response) => {
  res.json({
    message: 'Test endpoint working!',
    method: req.method,
    url: req.url,
    headers: req.headers
  });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// 404 handler - Fix the problematic '*' route
app.use((req: Request, res: Response) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Express server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`💚 Powered by Bun!`);
});

export default app;