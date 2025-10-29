// REST API for Playing Card Collection Using Express.js
// ------------------------------------------------------
// Objective:
// Build a RESTful API using Express.js to manage a playing card collection.
// Supports GET, POST, and DELETE operations with data stored in-memory.

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory array to store playing cards
let cards = [];
let nextId = 1; // Auto-incrementing ID for cards

// ------------------------------------------
// ROUTES
// ------------------------------------------

/**
 * GET /cards
 * List all playing cards
 */
app.get('/cards', (req, res) => {
  res.json({
    success: true,
    count: cards.length,
    data: cards
  });
});

/**
 * POST /cards
 * Add a new playing card (expects suit and value in body)
 */
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;

  if (!suit || !value) {
    return res.status(400).json({
      success: false,
      message: 'Both "suit" and "value" are required.'
    });
  }

  const newCard = {
    id: nextId++,
    suit,
    value
  };

  cards.push(newCard);

  res.status(201).json({
    success: true,
    message: 'Card added successfully.',
    data: newCard
  });
});

/**
 * GET /cards/:id
 * Retrieve a specific card by ID
 */
app.get('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const card = cards.find(c => c.id === id);

  if (!card) {
    return res.status(404).json({
      success: false,
      message: 'Card not found.'
    });
  }

  res.json({
    success: true,
    data: card
  });
});

/**
 * DELETE /cards/:id
 * Delete a specific card by ID
 */
app.delete('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = cards.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Card not found.'
    });
  }

  const removed = cards.splice(index, 1);

  res.json({
    success: true,
    message: 'Card deleted successfully.',
    data: removed[0]
  });
});

// ------------------------------------------
// SERVER START
// ------------------------------------------
app.listen(PORT, () => {
  console.log(`🃏 Playing Card API is running on http://localhost:${PORT}`);
});
