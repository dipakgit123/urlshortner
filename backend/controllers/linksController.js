const Link = require('../models/Link');
const { Op } = require('sequelize');

exports.createLink = async (req, res) => {
    const { url, code } = req.body;
    // Basic URL & code validation
    if (!url || !/^https?:\/\/.+\..+/.test(url)) return res.status(400).json({ error: 'Invalid URL' });
    if (!code || !/^[A-Za-z0-9]{6,8}$/.test(code)) return res.status(400).json({ error: 'Invalid Code' });
    try {
        const existing = await Link.findOne({ where: { code } });
        if (existing) return res.status(409).json({ error: 'Code exists' });
        const link = await Link.create({ url, code });
        res.status(201).json(link);
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
};

exports.listLinks = async (req, res) => {
    const links = await Link.findAll();
    res.status(200).json(links);
};

exports.getLink = async (req, res) => {
    const link = await Link.findOne({ where: { code: req.params.code } });
    if (!link) return res.status(404).json({ error: 'Not Found' });
    res.json(link);
};

exports.deleteLink = async (req, res) => {
    const result = await Link.destroy({ where: { code: req.params.code } });
    if (result === 0) return res.status(404).json({ error: 'Not Found' });
    res.json({ ok: true });
};

exports.redirectLink = async (req, res) => {
    const link = await Link.findOne({ where: { code: req.params.code } });
    if (!link) return res.status(404).send('Not Found');
    link.totalClicks += 1;
    link.lastClicked = new Date();
    await link.save();
    res.redirect(302, link.url);
};

exports.healthz = (req, res) => {
    res.json({ ok: true, version: '1.0' });
};
