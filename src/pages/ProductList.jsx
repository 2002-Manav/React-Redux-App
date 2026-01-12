import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, deleteProduct } from '../features/products/product';
import { logout } from '../features/auth/auth';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Pencil, Trash2, Search } from 'lucide-react';
import Modal from '../components/ui/Modal';
import ProductForm from '../components/ProductForm';

const ProductList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading, error } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  if (loading && items.length === 0) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'var(--text-muted)' }}>
        Loading products...
      </div>
    );
  }

  return (
    <div>
      <header style={{ borderBottom: '1px solid var(--border)', backgroundColor: 'var(--surface)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Products Dashboard</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {user ? `Hello, ${user.firstName}` : 'Guest'}
            </span>
            <button onClick={handleLogout} className="btn" style={{ color: 'var(--text-muted)' }}>
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      <main className="container animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', marginTop: '2rem' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Total Products ({items.length} records)</p>
          </div>
          <button className="btn btn-primary" onClick={handleCreate}>
            <Plus size={18} style={{ marginRight: '0.5rem' }} />
            Add Product
          </button>
        </div>

        {error && (
            <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '1rem', borderRadius: 'var(--radius)', marginBottom: '1rem' }}>
              Error: {error}
            </div>
        )}

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
             <div style={{ position: 'relative', maxWidth: '300px' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="text" placeholder="Search products..." className="input" style={{ paddingLeft: '2.5rem' }} />
             </div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>ID</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((product) => (
                  <tr key={product.id}>
                    <td style={{ color: 'var(--text-muted)' }}>#{product.id}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '4px', overflow: 'hidden', backgroundColor: 'var(--background)' }}>
                           <img 
                             src={product.thumbnail || 'https://via.placeholder.com/40'} 
                             alt={product.title} 
                             style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                             onError={(e) => { e.target.src = 'https://via.placeholder.com/40?text=No+Image'; }}
                           />
                        </div>
                        <span style={{ fontWeight: 500 }}>{product.title}</span>
                      </div>
                    </td>
                    <td>
                      <span style={{ padding: '0.25rem 0.5rem', borderRadius: '1rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', fontSize: '0.75rem', textTransform: 'capitalize' }}>
                        {product.category}
                      </span>
                    </td>
                    <td style={{ fontWeight: 500 }}>${product.price}</td>
                    <td>
                      <span style={{ color: 'orange' }}>★</span> {product.rating}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                         className="btn" 
                         style={{ color: 'var(--text-muted)', padding: '0.5rem' }} 
                         title="Edit"
                         onClick={() => handleEdit(product)}
                      >
                        <Pencil size={18} />
                      </button>
                      <button 
                        className="btn" 
                        style={{ color: 'var(--danger)', padding: '0.5rem' }} 
                        title="Delete"
                        onClick={() => handleDelete(product.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
      >
        <ProductForm 
           product={editingProduct} 
           onClose={() => setIsModalOpen(false)} 
        />
      </Modal>
    </div>
  );
};

export default ProductList;
