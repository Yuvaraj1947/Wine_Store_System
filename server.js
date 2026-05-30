const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'store.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

const defaultData = {
  brands: [
    {id:1,brand:'ORC Whisky',ml:'750ml',ob:10,received:0,sale:0,rate:750},
    {id:2,brand:'ORC Whisky',ml:'180ml',ob:120,received:0,sale:2,rate:150},
    {id:3,brand:'ORC Whisky',ml:'90ml',ob:0,received:0,sale:0,rate:0},
    {id:4,brand:'WELLINGTON Whisky',ml:'180ml',ob:0,received:0,sale:0,rate:0},
    {id:5,brand:'WELLINGTON Whisky',ml:'90ml',ob:0,received:0,sale:0,rate:0},
    {id:6,brand:'O.T. Whisky',ml:'750ml',ob:0,received:26,sale:15,rate:0},
    {id:7,brand:'O.T. Whisky',ml:'375ml',ob:0,received:416,sale:0,rate:70},
    {id:8,brand:'O.T. Whisky',ml:'180ml',ob:0,received:0,sale:0,rate:0},
    {id:9,brand:'O.T. Whisky',ml:'90ml',ob:0,received:0,sale:0,rate:0},
    {id:10,brand:'B.P. Whisky',ml:'750ml',ob:0,received:0,sale:0,rate:0},
    {id:11,brand:'B.P. Whisky',ml:'180ml',ob:0,received:0,sale:0,rate:0},
    {id:12,brand:'B.P. Whisky',ml:'90ml',ob:0,received:0,sale:0,rate:0},
    {id:13,brand:'I.B. Whisky D&P',ml:'750ml',ob:0,received:0,sale:0,rate:0},
    {id:14,brand:'I.B. Whisky A-Dove',ml:'375ml',ob:0,received:0,sale:0,rate:0},
    {id:15,brand:'I.B. Whisky',ml:'180ml',ob:0,received:0,sale:0,rate:0},
    {id:16,brand:'I.B. Whisky',ml:'90ml',ob:0,received:0,sale:0,rate:0},
    {id:17,brand:'DSP PLANE Whisky',ml:'180ml',ob:0,received:0,sale:0,rate:0},
    {id:18,brand:'DSP BLACK Whisky',ml:'90ml',ob:0,received:0,sale:0,rate:0},
    {id:19,brand:'DSP BLACK Whisky',ml:'180ml',ob:0,received:0,sale:0,rate:0},
    {id:20,brand:'DSP BLACK Whisky',ml:'750ml',ob:0,received:0,sale:0,rate:0}
  ],
  sales: []
};

function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch(e) {}
  return JSON.parse(JSON.stringify(defaultData));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

if (!fs.existsSync(DATA_FILE)) writeData(defaultData);

app.get('/api/data', (req, res) => res.json(readData()));

app.put('/api/brands', (req, res) => {
  const data = readData();
  data.brands = req.body;
  writeData(data);
  res.json({ ok: true });
});

app.post('/api/brands', (req, res) => {
  const data = readData();
  const newId = Math.max(...data.brands.map(b => b.id), 0) + 1;
  const brand = { id: newId, ...req.body };
  data.brands.push(brand);
  writeData(data);
  res.json(brand);
});

app.put('/api/brands/:id', (req, res) => {
  const data = readData();
  const idx = data.brands.findIndex(b => b.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  data.brands[idx] = { ...data.brands[idx], ...req.body };
  writeData(data);
  res.json(data.brands[idx]);
});

app.delete('/api/brands/:id', (req, res) => {
  const data = readData();
  data.brands = data.brands.filter(b => b.id !== parseInt(req.params.id));
  writeData(data);
  res.json({ ok: true });
});

app.post('/api/sales', (req, res) => {
  const data = readData();
  const sale = { id: Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
  sale.items.forEach(item => {
    const brand = data.brands.find(b => b.id === item.brandId);
    if (brand) brand.sale = (brand.sale || 0) + item.qty;
  });
  data.sales.push(sale);
  writeData(data);
  res.json(sale);
});

app.post('/api/receive', (req, res) => {
  const data = readData();
  req.body.items.forEach(item => {
    const brand = data.brands.find(b => b.id === item.brandId);
    if (brand) brand.received = (brand.received || 0) + item.qty;
  });
  writeData(data);
  res.json({ ok: true });
});

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`Bar Management running on port ${PORT}`));
