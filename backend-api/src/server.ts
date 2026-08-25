import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { createSuccessResponse } from '@axivare/shared';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/v1/health', (_req, res) => {
  res.json(
    createSuccessResponse(
      { status: 'healthy', timestamp: new Date().toISOString() },
      'Axivare Backend API Service Healthy'
    )
  );
});

app.listen(port, () => {
  // Server initialized
});
