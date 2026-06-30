import React, { useState } from 'react';
import { Trash2, Edit, DollarSign, ShoppingBag, Store, Archive } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../types';

export const Dashboard: React.FC = () => {
  const { products, orders, addProduct, editProduct, deleteProduct } = useApp();

  // Selected product for editing
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [image, setImage] = useState('');
  const [stock, setStock] = useState('');

  // Form feedback
  const [message, setMessage] = useState('');

  // Calculate quick metrics
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalItemsSold = orders.reduce(
    (sum, order) => sum + order.items.reduce((acc, item) => acc + item.quantity, 0),
    0
  );

  const startEdit = (prod: Product) => {
    setEditingId(prod.id);
    setTitle(prod.title);
    setDescription(prod.description);
    setPrice(String(prod.price));
    setDiscountPrice(prod.discountPrice ? String(prod.discountPrice) : '');
    setCategory(prod.category);
    setImage(prod.image);
    setStock(String(prod.stock));
    setMessage('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setPrice('');
    setDiscountPrice('');
    setCategory('Electronics');
    setImage('');
    setStock('');
    setMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !price || !image.trim() || !stock) return;

    const parsedPrice = parseFloat(price);
    const parsedDiscountPrice = discountPrice ? parseFloat(discountPrice) : undefined;
    const parsedStock = parseInt(stock, 10);

    if (editingId) {
      // Find original product to preserve reviews and rating
      const originalProduct = products.find(p => p.id === editingId);
      if (originalProduct) {
        editProduct({
          ...originalProduct,
          title: title.trim(),
          description: description.trim(),
          price: parsedPrice,
          discountPrice: parsedDiscountPrice,
          category,
          image: image.trim(),
          stock: parsedStock
        });
        setMessage('Product updated successfully!');
      }
    } else {
      addProduct({
        title: title.trim(),
        description: description.trim(),
        price: parsedPrice,
        discountPrice: parsedDiscountPrice,
        category,
        image: image.trim(),
        stock: parsedStock,
        featured: true
      });
      setMessage('New product added to catalog!');
    }

    // Reset Form
    cancelEdit();
    setTimeout(() => setMessage(''), 4000);
  };

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      <h1 style={{ margin: '40px 0 20px' }}>Merchant Dashboard</h1>

      {/* Metrics Banner */}
      <div className="stats-grid">
        <div className="stat-card glass">
          <div className="stat-icon">
            <DollarSign size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Revenue</h3>
            <p>${totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon">
            <ShoppingBag size={24} />
          </div>
          <div className="stat-details">
            <h3>Sales Quantity</h3>
            <p>{totalItemsSold} items</p>
          </div>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon">
            <Archive size={24} />
          </div>
          <div className="stat-details">
            <h3>Active Catalog</h3>
            <p>{products.length} products</p>
          </div>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon">
            <Store size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Orders</h3>
            <p>{orders.length} placed</p>
          </div>
        </div>
      </div>

      <div className="dashboard-split">
        {/* Left Column: Products List Table */}
        <div className="products-table-card glass">
          <h2 style={{ marginBottom: '20px', fontSize: '1.4rem' }}>Manage Catalog Items</h2>
          
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td>
                    <img src={prod.image} alt={prod.title} className="table-img" />
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {prod.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      ID: {prod.id}
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-accent" style={{ fontSize: '0.7rem' }}>
                      {prod.category}
                    </span>
                  </td>
                  <td>
                    {prod.discountPrice ? (
                      <span style={{ fontWeight: 600 }}>${prod.discountPrice} <span style={{ textDecoration: 'line-through', fontSize: '0.8rem', color: 'var(--text-muted)' }}>${prod.price}</span></span>
                    ) : (
                      <span style={{ fontWeight: 600 }}>${prod.price}</span>
                    )}
                  </td>
                  <td>
                    <span style={{ fontWeight: 500, color: prod.stock === 0 ? 'var(--danger)' : 'inherit' }}>
                      {prod.stock} units
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => startEdit(prod)} 
                        className="btn btn-secondary btn-icon" 
                        style={{ width: '32px', height: '32px' }}
                        title="Edit Product"
                      >
                        <Edit size={14} />
                      </button>
                      <button 
                        onClick={() => {
                          if(confirm('Are you sure you want to delete this product?')) {
                            deleteProduct(prod.id);
                          }
                        }} 
                        className="btn btn-ghost btn-icon" 
                        style={{ width: '32px', height: '32px', color: 'var(--danger)' }}
                        title="Delete Product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Column: Add/Edit Form */}
        <div className="glass" style={{ padding: '30px', borderRadius: '16px', alignSelf: 'start' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '1.4rem' }}>
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h2>

          {message && (
            <div 
              style={{ 
                padding: '12px', 
                backgroundColor: 'var(--success-glow)', 
                color: 'var(--success)', 
                borderRadius: '8px', 
                marginBottom: '20px',
                fontSize: '0.9rem',
                fontWeight: 500
              }}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="prod-title">Product Title</label>
              <input 
                type="text" 
                id="prod-title"
                className="form-input" 
                placeholder="Aura Pro Soundbar" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="prod-desc">Description</label>
              <textarea 
                id="prod-desc"
                className="form-input" 
                placeholder="Provide a detailed description of the product..." 
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-price">Price ($)</label>
                <input 
                  type="number" 
                  id="prod-price"
                  className="form-input" 
                  placeholder="99.99" 
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-sale">Sale Price ($)</label>
                <input 
                  type="number" 
                  id="prod-sale"
                  className="form-input" 
                  placeholder="Leave empty if none" 
                  step="0.01"
                  min="0"
                  value={discountPrice}
                  onChange={(e) => setDiscountPrice(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-cat">Category</label>
                <select
                  id="prod-cat"
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Jewelry">Jewelry</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-stock">Stock Quantity</label>
                <input 
                  type="number" 
                  id="prod-stock"
                  className="form-input" 
                  placeholder="50" 
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="prod-img">Image URL</label>
              <input 
                type="url" 
                id="prod-img"
                className="form-input" 
                placeholder="https://images.unsplash.com/..." 
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }}>
                {editingId ? 'Save Changes' : 'Create Product'}
              </button>
              {editingId && (
                <button type="button" onClick={cancelEdit} className="btn btn-secondary">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
