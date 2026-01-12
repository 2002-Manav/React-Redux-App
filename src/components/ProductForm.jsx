import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, updateProduct } from '../features/products/product';

const ProductForm = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    rating: '',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || '',
        price: product.price || '',
        category: product.category || '',
        rating: product.rating || '',
      });
    } else {
        setFormData({ title: '', price: '', category: '', rating: '' });
    }
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (product) {
      dispatch(updateProduct({ id: product.id, data: formData }));
      alert('Product updated successfully!');
    } else {
      const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
      const newProduct = {
        ...formData,
        id: maxId + 1,
        thumbnail: `https://via.placeholder.com/150?text=${encodeURIComponent(formData.title.substring(0, 10))}`
      };
      dispatch(addProduct(newProduct));
      alert('Product created successfully!');
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Product Title</label>
        <input
          type="text"
          className="input"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Price ($)</label>
        <input
          type="number"
          className="input"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Category</label>
        <input
          type="text"
          className="input"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Rating (0-5)</label>
        <input
          type="number"
          className="input"
          value={formData.rating}
          onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
          min="0"
          max="5"
          step="0.1"
          required
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
        <button type="button" className="btn" style={{ border: '1px solid var(--border)' }} onClick={onClose}>
            Cancel
        </button>
        <button type="submit" className="btn btn-primary">
            {product ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
