const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
let items = [
    { id: 1, name: 'Sample Item', description: 'This is a sample item' }
];
let nextId = 2;

// Routes

// GET all items
app.get('/items', (req, res) => {
    res.json(items);
});

// GET single item by ID
app.get('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);
    
    if (!item) {
        return res.status(404).json({ message: 'Item not found' });
    }
    
    res.json(item);
});

// POST create new item
app.post('/items', (req, res) => {
    const { name, description } = req.body;
    
    if (!name) {
        return res.status(400).json({ message: 'Name is required' });
    }
    
    const newItem = {
        id: nextId++,
        name,
        description: description || ''
    };
    
    items.push(newItem);
    res.status(201).json(newItem);
});

// PUT update item
app.put('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;
    
    const index = items.findIndex(i => i.id === id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }
    
    items[index] = {
        ...items[index],
        name: name || items[index].name,
        description: description || items[index].description
    };
    
    res.json(items[index]);
});

// DELETE item
app.delete('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }
    
    const deletedItem = items.splice(index, 1);
    res.json(deletedItem[0]);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
