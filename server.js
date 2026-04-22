const express = require('express');
const redis = require('redis');
const path = require('path');

const app = express();
const port = 8080;

// Connect to Redis Database
const client = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

client.on('error', (err) => console.log('Redis Client Error', err));

app.use(express.static('public'));

app.get('/api/visit', async (req, res) => {
    if (!client.isOpen) await client.connect();
    const visits = await client.incr('visits');
    res.json({ visits });
});

app.listen(port, () => {
    console.log(`App running on port ${port}`);
});