// File: src/App.js
import React, { useEffect, useState } from 'react';
import './App.css';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';

function Ecommerce() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', description: '', price: '', imageUrl: '' });
  const [editMode, setEditMode] = useState(false);

  const fetchProducts = async () => {
    const res = await fetch('http://localhost:8080/api/products');
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editMode ? 'PUT' : 'POST';
    const url = editMode ? `http://localhost:8080/api/products/${form.id}` : 'http://localhost:8080/api/products';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        description: form.description,
        price: form.price,
        imageUrl: form.imageUrl,
      }),
    });

    setForm({ id: null, name: '', description: '', price: '', imageUrl: '' });
    setEditMode(false);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setForm(product);
    setEditMode(true);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8080/api/products/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  return (
    <div className="App">
      <h1>eCommerce Admin</h1>
      <ProductForm
        form={form}
        editMode={editMode}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />
      <ProductList
        products={products}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default Ecommerce;