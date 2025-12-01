const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ⭐ FIX: remove deprecated options
mongoose.connect('mongodb://127.0.0.1:27017/notesdb')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use('/api/notes', require('./routes/notes'));

app.listen(5000, () => console.log('Server running on port 5000'));
