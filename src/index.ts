import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    message: '서버가 잘 작동 중입니다!',
    timestamp: new Date()
  });
});

app.get('/api/hello', (req: Request, res: Response) => {
  res.json({
    message: 'Hello, B2B Matching Platform!',
    version: '1.0.0'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 서버 시작: http://localhost:${PORT}`);
  console.log(`✅ API 테스트: http://localhost:${PORT}/api/health`);
});