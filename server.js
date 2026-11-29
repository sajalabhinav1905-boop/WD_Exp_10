// server.js - Dynamic Application Server for Heroku / AWS EC2 Deployment
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.static('.'));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: "Healthy",
    service: "Dynamic Web Service",
    platform: process.env.HEROKU_APP_NAME ? "Heroku" : (process.env.AWS_REGION ? "AWS" : "Cloud Node Engine"),
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Dynamic web app live on port ${PORT}`);
});
