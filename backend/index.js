import express from 'express';
import cors from 'cors';
import { processBfhlData } from './lib/processor.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body ?? {};

    if (!Array.isArray(data)) {
      return res.status(400).json({
        error: "Invalid request body: 'data' must be an array of strings.",
      });
    }

    if (!data.every((item) => typeof item === 'string')) {
      return res.status(400).json({
        error: "Invalid request body: 'data' must be an array of strings.",
      });
    }

    const result = processBfhlData(data);
    return res.status(200).json(result);
  } catch (err) {
    console.error('POST /bfhl error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
});

app.listen(PORT, () => {
  console.log(`BFHL API listening on port ${PORT}`);
});
