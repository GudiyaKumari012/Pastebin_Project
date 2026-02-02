// Database module with KV and local fallback
let kv = null;
let useLocal = false;

// Try to load Vercel KV
try {
  const vercelKV = require('@vercel/kv');
  kv = vercelKV.kv;
  
  // Check if KV environment variables are present
  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    console.log('⚠️  Vercel KV not configured, using in-memory storage');
    useLocal = true;
  } else {
    console.log('✅ Vercel KV loaded');
  }
} catch (error) {
  console.log('⚠️  Vercel KV not available, using in-memory storage');
  useLocal = true;
}

// Local in-memory storage (fallback)
const store = new Map();
const viewCounts = new Map();

async function savePaste(paste) {
  if (useLocal) {
    store.set(paste.id, paste);
    if (paste.max_views !== null) {
      viewCounts.set(paste.id, 0);
    }
    return;
  }

  try {
    await kv.set(`paste:${paste.id}`, JSON.stringify(paste));
    if (paste.max_views !== null) {
      await kv.set(`views:${paste.id}`, 0);
    }
  } catch (error) {
    console.error('KV save error:', error);
    throw error;
  }
}

async function getPaste(id) {
  if (useLocal) {
    return store.get(id) || null;
  }

  try {
    const data = await kv.get(`paste:${id}`);
    if (!data) return null;
    return typeof data === 'string' ? JSON.parse(data) : data;
  } catch (error) {
    console.error('KV get error:', error);
    throw error;
  }
}

async function incrementViews(id) {
  if (useLocal) {
    const count = (viewCounts.get(id) || 0) + 1;
    viewCounts.set(id, count);
    return count;
  }

  try {
    return await kv.incr(`views:${id}`);
  } catch (error) {
    console.error('KV incr error:', error);
    throw error;
  }
}

async function checkHealth() {
  if (useLocal) return true;

  try {
    await kv.ping();
    return true;
  } catch (error) {
    console.error('KV health check failed:', error);
    return false;
  }
}

module.exports = {
  savePaste,
  getPaste,
  incrementViews,
  checkHealth
};