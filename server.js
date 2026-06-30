const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const sessions = [
  { id: 1, label: 'Deep Work', minutes: 25 },
  { id: 2, label: 'Reading Sprint', minutes: 15 }
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'TimeRain' });
});

app.get('/sessions', (req, res) => {
  res.json(sessions);
});

app.post('/sessions', (req, res) => {
  const { label, minutes } = req.body;
  const session = {
    id: sessions.length + 1,
    label,
    minutes
  };
  sessions.push(session);
  res.status(201).json(session);
});

app.listen(port, () => {
  console.log(`TimeRain running on http://localhost:${port}`);
});
