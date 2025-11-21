const express = require('express');
const path = require('path');
const db = require('./helpers/jsonDb');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));
function createCrudRoutes(resource) {
  app.get(`/api/${resource}`, (req, res) => {
    const items = db.read(resource);
    res.json(items);
  });

  app.get(`/api/${resource}/:id`, (req, res) => {
    const id = req.params.id;
    const items = db.read(resource);
    const found = items.find(i => i.id === id);
    if (!found) return res.status(404).json({ error: 'Not found' });
    res.json(found);
  });

  app.post(`/api/${resource}`, (req, res) => {
    const items = db.read(resource);
    const newItem = {
      id: Date.now().toString(),
      ...req.body
    };
    items.push(newItem);
    db.write(resource, items);
    res.status(201).json(newItem);
  });

  app.put(`/api/${resource}/:id`, (req, res) => {
    const id = req.params.id;
    const items = db.read(resource);
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    items[idx] = { ...items[idx], ...req.body };
    db.write(resource, items);
    res.json(items[idx]);
  });

  app.delete(`/api/${resource}/:id`, (req, res) => {
    const id = req.params.id;
    let items = db.read(resource);
    const exists = items.some(i => i.id === id);
    if (!exists) return res.status(404).json({ error: 'Not found' });
    items = items.filter(i => i.id !== id);
    db.write(resource, items);
    res.json({ success: true });
  });
}

['users', 'courses', 'rooms', 'schedules'].forEach(createCrudRoutes);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
