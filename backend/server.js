const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const inventoryRoutes = require('./routes/inventoryRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/inventory', inventoryRoutes);

sequelize.sync().then(() => {
  app.listen(5000, () => console.log('Server running on port 5000'));
});

app.get('/', (req, res) => {
  res.send('Medical Inventory API is running 🚑');
});