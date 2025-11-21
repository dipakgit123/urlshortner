const express = require('express');
const app = express();
const linksRoutes = require('./routes/links');
require('dotenv').config();
const cors = require('cors'); 

app.use(cors());                              
app.use(express.json());

// API
app.use('/api/links', linksRoutes);

// Healthcheck
app.get('/healthz', (req, res) => {
  res.status(200).json({ ok: true, version: '1.0' });
});

// Redirect endpoint
const Link = require('./models/Link');
app.get('/:code', async (req, res) => {
    const link = await Link.findOne({ where: { code: req.params.code } });
    if (!link) return res.status(404).send('Not Found');
    link.totalClicks += 1;
    link.lastClicked = new Date();
    await link.save();
    res.redirect(302, link.url);
});

module.exports = app;
