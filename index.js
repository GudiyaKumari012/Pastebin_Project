const express = require('express');
const path = require('path');
const { nanoid } = require('nanoid');
const { savePaste, getPaste, incrementViews } = require('./db');

const app = express();
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

/* CREATE PASTE API */
app.post('/api/pastes', async (req, res) => {
  try {
    const { content, ttl_seconds = null, max_views = null } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const id = nanoid(8);
    const paste = {
      id,
      content,
      created_at: Date.now(),
      ttl_seconds,
      max_views
    };

    await savePaste(paste);

    res.json({
      id,
      url: `${req.protocol}://${req.get('host')}/${id}`
    });

  } catch (err) {
    console.error('Create paste error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

/* HOME PAGE */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/* VIEW PASTE */
app.get('/:id', async (req, res) => {
  try {
    const paste = await getPaste(req.params.id);
    
    if (!paste) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Paste Not Found</title>
          <style>
            body { font-family: sans-serif; text-align: center; padding: 50px; }
            h1 { color: #e74c3c; }
            a { color: #667eea; text-decoration: none; }
          </style>
        </head>
        <body>
          <h1>❌ Paste Not Found</h1>
          <p>This paste doesn't exist or has expired.</p>
          <a href="/">← Create a new paste</a>
        </body>
        </html>
      `);
    }

    // Check TTL expiration
    if (paste.ttl_seconds !== null) {
      const expiresAt = paste.created_at + (paste.ttl_seconds * 1000);
      if (Date.now() > expiresAt) {
        return res.send(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Paste Expired</title>
            <style>
              body { font-family: sans-serif; text-align: center; padding: 50px; }
              h1 { color: #e74c3c; }
              a { color: #667eea; text-decoration: none; }
            </style>
          </head>
          <body>
            <h1>⏰ Paste Expired</h1>
            <p>This paste has expired (time limit reached).</p>
            <a href="/">← Create a new paste</a>
          </body>
          </html>
        `);
      }
    }

    // Check view limit
    if (paste.max_views !== null) {
      const views = await incrementViews(paste.id);
      if (views > paste.max_views) {
        return res.send(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Paste Expired</title>
            <style>
              body { font-family: sans-serif; text-align: center; padding: 50px; }
              h1 { color: #e74c3c; }
              a { color: #667eea; text-decoration: none; }
            </style>
          </head>
          <body>
            <h1>👁️ Paste Expired</h1>
            <p>This paste has expired (view limit reached).</p>
            <a href="/">← Create a new paste</a>
          </body>
          </html>
        `);
      }
    }

    // Serve the paste
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Paste - ${paste.id}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Courier New', monospace;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
          }
          .container {
            max-width: 900px;
            margin: 0 auto;
          }
          .header {
            background: white;
            border-radius: 12px 12px 0 0;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          .header h2 {
            color: #667eea;
            font-size: 18px;
          }
          .btn {
            padding: 10px 20px;
            background: #667eea;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-size: 14px;
            transition: transform 0.2s;
          }
          .btn:hover {
            transform: translateY(-2px);
          }
          .content {
            background: white;
            border-radius: 0 0 12px 12px;
            padding: 30px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
          }
          pre {
            white-space: pre-wrap;
            word-wrap: break-word;
            line-height: 1.6;
            font-size: 14px;
            color: #333;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>📋 Paste ID: ${paste.id}</h2>
            <a href="/" class="btn">Create New Paste</a>
          </div>
          <div class="content">
            <pre>${paste.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
          </div>
        </div>
      </body>
      </html>
    `);

  } catch (err) {
    console.error('View paste error:', err);
    res.status(500).send('Server error');
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log('✅ Server running on port', PORT);
});
