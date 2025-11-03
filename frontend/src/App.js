import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState({ name: '', quantity: '', expiryDate: '', category: '' });

  useEffect(() => {
    axios.get('http://localhost:5000/api/inventory')
      .then(res => setInventory(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/inventory', form);
    setInventory([...inventory, res.data]);
    setForm({ name: '', quantity: '', expiryDate: '', category: '' });
  };

  return (
    <div className="container">
      <h1>Medical Inventory</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Quantity" type="number" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} />
        <input placeholder="Expiry Date" type="date" value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
        <button type="submit">Add Item</button>
      </form>

      <ul>
        {inventory.map(item => (
          <li key={item.id}>
            <span>{item.name}</span>
            <span>{item.quantity} units</span>
            <span>{item.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;