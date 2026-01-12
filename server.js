const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');

function readStore() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (e) {
    return { images: [], config: {} };
  }
}

function writeStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
}

// Serve frontend and SDKs
app.use('/', express.static(path.join(__dirname)));
app.use('/_sdk', express.static(path.join(__dirname, '_sdk')));

// API: images
app.get('/api/images', (req, res) => {
  const store = readStore();
  const images = store.images.map(i => ({ ...i, __backendId: i.id }));
  res.json(images);
});

app.post('/api/images', (req, res) => {
  const store = readStore();
  const body = req.body || {};
  const item = {
    id: uuidv4(),
    course: body.course || 'TEA2201',
    image_url: body.image_url || '',
    caption: body.caption || '',
    order: typeof body.order === 'number' ? body.order : (store.images.length + 1),
    created_at: body.created_at || new Date().toISOString()
  };
  store.images.push(item);
  writeStore(store);
  res.json({ isOk: true, data: { ...item, __backendId: item.id } });
});

app.put('/api/images/:id', (req, res) => {
  const id = req.params.id;
  const store = readStore();
  const idx = store.images.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ isOk: false, error: 'not_found' });
  store.images[idx] = { ...store.images[idx], ...req.body };
  writeStore(store);
  res.json({ isOk: true, data: { ...store.images[idx], __backendId: store.images[idx].id } });
});

app.delete('/api/images/:id', (req, res) => {
  const id = req.params.id;
  const store = readStore();
  const idx = store.images.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ isOk: false, error: 'not_found' });
  store.images.splice(idx, 1);
  writeStore(store);
  res.json({ isOk: true });
});

// API: config
app.get('/api/config', (req, res) => {
  const store = readStore();
  res.json(store.config || {});
});

app.post('/api/config', (req, res) => {
  const store = readStore();
  store.config = { ...(store.config || {}), ...(req.body || {}) };
  writeStore(store);
  res.json({ isOk: true, data: store.config });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
