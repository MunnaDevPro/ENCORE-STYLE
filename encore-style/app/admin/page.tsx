'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import defaultProducts from '@/data/products.json';
import { Product, Order, Customer } from '@/types';

const ADMIN_PASSWORD = 'tayfulibrahim';

type AdminPage = 'dashboard' | 'products' | 'orders' | 'customers';

// ─── Invoice Modal ───────────────────────────────────────────────
function InvoiceModal({ order, onClose }: { order: Order; onClose: () => void }) {
  return (
    <>
      <div className="invoice-modal-overlay" onClick={onClose} />
      <div className="invoice-modal">
        <div className="invoice-header">
          <span>🧾 INVOICE</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
        </div>
        <div className="invoice-body">
          <div style={{ borderBottom: '2px dashed #E31E24', paddingBottom: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ color: '#E31E24', fontFamily: 'Playfair Display,serif' }}>ENCORE STYLE</h2>
                <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Premium Fashion House</p>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.9rem' }}>
                <strong>Invoice #{order.orderNumber}</strong><br />
                <span style={{ color: '#64748b' }}>{order.date}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.2rem', fontSize: '0.9rem' }}>
            <div>
              <strong>Bill To:</strong><br />
              {order.customerName}<br />
              {order.customerAddress}<br />
              📞 {order.customerPhone}<br />
              ✉️ {order.customerEmail}
            </div>
            <div>
              <strong>Delivery:</strong> {order.deliveryType}<br />
              <strong>Payment:</strong> {order.paymentMethod}<br />
              <strong>Status:</strong>{' '}
              <span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span>
            </div>
          </div>

          <table className="invoice-table">
            <thead>
              <tr>
                <th>Item</th><th>Qty</th><th>Price</th><th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, i) => (
                <tr key={i}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>৳{item.price}</td>
                  <td>৳{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td colSpan={3} style={{ textAlign: 'right' }}><strong>Subtotal</strong></td><td>৳{order.subtotal}</td></tr>
              <tr><td colSpan={3} style={{ textAlign: 'right' }}><strong>Delivery</strong></td><td>৳{order.deliveryCharge}</td></tr>
              <tr style={{ borderTop: '2px solid #E31E24' }}>
                <td colSpan={3} style={{ textAlign: 'right', fontWeight: 800 }}>Grand Total</td>
                <td style={{ fontWeight: 800, color: '#E31E24' }}>৳{order.total}</td>
              </tr>
            </tfoot>
          </table>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <p style={{ color: '#64748b', marginBottom: '0.8rem' }}>Thank you for choosing Encore Style!</p>
            <button className="btn-primary" onClick={() => window.print()}>🖨️ Print Invoice</button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Dashboard ───────────────────────────────────────────────────
function Dashboard({ products, orders, customers }: { products: Product[]; orders: Order[]; customers: Customer[] }) {
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  return (
    <>
      <h2>Analytics Dashboard</h2>
      <div className="stats-grid">
        {[
          { label: 'Products', value: products.length, icon: '📦' },
          { label: 'Orders', value: orders.length, icon: '🛒' },
          { label: 'Customers', value: customers.length, icon: '👥' },
          { label: 'Revenue', value: `৳${revenue.toLocaleString()}`, icon: '📈' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div>
              <h3>{s.label}</h3>
              <h2>{s.value}</h2>
            </div>
            <span className="stat-icon">{s.icon}</span>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h3>Recent Orders</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {orders.slice(0, 5).map(o => (
                <tr key={o.id}>
                  <td>{o.orderNumber}</td>
                  <td>{o.customerName}</td>
                  <td>৳{o.total}</td>
                  <td><span className={`status-badge status-${o.status.toLowerCase()}`}>{o.status}</span></td>
                  <td style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{o.date}</td>
                </tr>
              ))}
              {orders.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', color: '#64748b' }}>No orders yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// ─── Products Manager ─────────────────────────────────────────────
function ProductsManager({ products, setProducts, showToast }: {
  products: Product[];
  setProducts: (p: Product[]) => void;
  showToast: (m: string, e?: boolean) => void;
}) {
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({ name: '', price: '', discountPrice: '', image: '', category: 'Men', stock: '', featured: false });

  const resetForm = () => { setForm({ name: '', price: '', discountPrice: '', image: '', category: 'Men', stock: '', featured: false }); setEditing(null); };

  const handleEdit = (p: Product) => {
    setEditing(p);
    setForm({ name: p.name, price: String(p.price), discountPrice: String(p.discountPrice || ''), image: p.image, category: p.category, stock: String(p.stock), featured: p.featured });
  };

  const handleSave = () => {
    if (!form.name || !form.price) { showToast('Name & price required', true); return; }
    let updated: Product[];
    if (editing) {
      updated = products.map(p => p.id === editing.id ? { ...p, name: form.name, price: Number(form.price), discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined, image: form.image || 'https://via.placeholder.com/400', category: form.category, stock: Number(form.stock) || 0, featured: form.featured } : p);
      showToast('Product updated ✓');
    } else {
      const newProd: Product = { id: Date.now(), name: form.name, price: Number(form.price), discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined, image: form.image || 'https://via.placeholder.com/400', category: form.category, stock: Number(form.stock) || 0, featured: form.featured };
      updated = [...products, newProd];
      showToast('Product added ✓');
    }
    setProducts(updated);
    localStorage.setItem('products', JSON.stringify(updated));
    resetForm();
  };

  const handleDelete = (id: number) => {
    if (!confirm('Delete this product?')) return;
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem('products', JSON.stringify(updated));
    showToast('Product deleted');
  };

  return (
    <>
      <h2>Product Inventory</h2>
      <div className="admin-card">
        <h3>{editing ? '✏️ Edit Product' : '➕ Add New Product'}</h3>
        <div className="admin-form-grid">
          {[
            { key: 'name', placeholder: 'Product Name' },
            { key: 'price', placeholder: 'Price (৳)', type: 'number' },
            { key: 'discountPrice', placeholder: 'Discount Price (optional)', type: 'number' },
            { key: 'image', placeholder: 'Image URL' },
            { key: 'stock', placeholder: 'Stock Quantity', type: 'number' },
          ].map(f => (
            <input key={f.key} type={f.type || 'text'} placeholder={f.placeholder} className="admin-input"
              value={(form as Record<string, string | boolean>)[f.key] as string}
              onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} />
          ))}
          <select className="admin-input admin-select" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
            <option>Men</option><option>Women</option><option>Accessories</option>
          </select>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '1rem 0', color: '#cbd5e1', cursor: 'pointer' }}>
          <input type="checkbox" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} />
          Mark as Featured
        </label>
        <button className="btn-add-product" onClick={handleSave}>{editing ? 'Update Product' : 'Add Product'}</button>
        {editing && <button className="btn-cancel-edit" onClick={resetForm}>Cancel</button>}
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td><img src={p.image} alt={p.name} onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48'; }} /></td>
                <td>{p.name}</td>
                <td><span style={{ background: '#334155', padding: '3px 10px', borderRadius: '20px', fontSize: '0.8rem' }}>{p.category}</span></td>
                <td>৳{p.discountPrice || p.price} {p.discountPrice && <span style={{ textDecoration: 'line-through', color: '#64748b', fontSize: '0.8rem', marginLeft: '4px' }}>৳{p.price}</span>}</td>
                <td>{p.stock}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn-delete-row" onClick={() => handleDelete(p.id)}>Del</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ─── Orders Manager ───────────────────────────────────────────────
function OrdersManager({ orders, setOrders, showToast }: {
  orders: Order[];
  setOrders: (o: Order[]) => void;
  showToast: (m: string, e?: boolean) => void;
}) {
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  const updateStatus = (idx: number, status: Order['status']) => {
    const updated = orders.map((o, i) => i === idx ? { ...o, status } : o);
    setOrders(updated);
    localStorage.setItem('orders', JSON.stringify(updated));
    showToast(`Status updated to ${status}`);
  };

  const deleteOrder = (idx: number) => {
    if (!confirm('Delete this order?')) return;
    const updated = orders.filter((_, i) => i !== idx);
    setOrders(updated);
    localStorage.setItem('orders', JSON.stringify(updated));
    showToast('Order deleted');
  };

  return (
    <>
      <h2>Order Management</h2>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Invoice</th><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {orders.map((o, idx) => (
              <tr key={o.id}>
                <td><button className="btn-invoice" onClick={() => setInvoiceOrder(o)}>🧾</button></td>
                <td style={{ fontSize: '0.8rem' }}>{o.orderNumber}</td>
                <td>{o.customerName}</td>
                <td>৳{o.total}</td>
                <td>
                  <select className="order-status-select" value={o.status} onChange={e => updateStatus(idx, e.target.value as Order['status'])}>
                    <option>Pending</option><option>Processing</option><option>Delivered</option><option>Cancelled</option>
                  </select>
                </td>
                <td><button className="btn-delete-row" onClick={() => deleteOrder(idx)}>Delete</button></td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', color: '#64748b' }}>No orders yet</td></tr>}
          </tbody>
        </table>
      </div>
      {invoiceOrder && <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />}
    </>
  );
}

// ─── Customers Manager ────────────────────────────────────────────
function CustomersManager({ customers }: { customers: Customer[] }) {
  return (
    <>
      <h2>Customer Directory</h2>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Orders</th><th>Total Spent</th></tr></thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.orders}</td>
                <td>৳{c.totalSpent.toLocaleString()}</td>
              </tr>
            ))}
            {customers.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', color: '#64748b' }}>No customers yet</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────
export default function AdminPage() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [activePage, setActivePage] = useState<AdminPage>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [toast, setToast] = useState<{ msg: string; err: boolean } | null>(null);

  useEffect(() => {
    if (localStorage.getItem('adminLoggedIn') === 'true') setIsLoggedIn(true);
    const saved = localStorage.getItem('products');
    setProducts(saved ? JSON.parse(saved) : defaultProducts);
    setOrders(JSON.parse(localStorage.getItem('orders') || '[]'));
    setCustomers(JSON.parse(localStorage.getItem('customers') || '[]'));
  }, []);

  const showToast = (msg: string, err = false) => {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 2600);
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('adminLoggedIn', 'true');
      setIsLoggedIn(true);
      showToast('Welcome, Admin! 👑');
    } else showToast('Wrong password', true);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    setIsLoggedIn(false);
    router.push('/');
  };

  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#0B1120,#111827)', padding: '2rem' }}>
        <div style={{ background: '#1e293b', borderRadius: '32px', padding: '2.5rem', width: '360px', textAlign: 'center', border: '1px solid #334155' }}>
          <h2 style={{ color: 'white', fontFamily: 'Playfair Display,serif', fontSize: '1.6rem', marginBottom: '0.4rem' }}>
            <span style={{ color: '#E31E24' }}>ENCORE</span> ADMIN
          </h2>
          <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Secure access panel</p>
          <input type="password" placeholder="Enter admin password" value={password} onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={{ width: '100%', padding: '0.9rem', borderRadius: '50px', border: '1.5px solid #334155', background: '#0f172a', color: 'white', marginBottom: '1rem', textAlign: 'center', fontSize: '1rem', outline: 'none', fontFamily: 'Inter,sans-serif' }} />
          <button className="btn-primary" style={{ width: '100%' }} onClick={handleLogin}>🔐 Access Panel</button>
          <button onClick={() => router.push('/')} style={{ marginTop: '1rem', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.9rem' }}>← Back to Store</button>
        </div>
        {toast && <div className={`toast${toast.err ? ' error' : ''}`}>{toast.msg}</div>}
      </div>
    );
  }

  const navItems: { page: AdminPage; icon: string; label: string }[] = [
    { page: 'dashboard', icon: '📊', label: 'Dashboard' },
    { page: 'products', icon: '👕', label: 'Products' },
    { page: 'orders', icon: '🚚', label: 'Orders' },
    { page: 'customers', icon: '👥', label: 'Customers' },
  ];

  return (
    <div className="admin-wrap">
      <aside className="admin-sidebar">
        <div className="admin-logo">ENCORE<span style={{ color: '#E31E24' }}>STYLE</span><br /><small style={{ fontSize: '10px', opacity: 0.6 }}>MANAGEMENT</small></div>
        {navItems.map(n => (
          <button key={n.page} className={`admin-nav-link${activePage === n.page ? ' active' : ''}`} onClick={() => setActivePage(n.page)}>
            <span>{n.icon}</span> {n.label}
          </button>
        ))}
        <button className="admin-nav-link" onClick={handleLogout} style={{ marginTop: 'auto' }}>🔒 Logout</button>
      </aside>

      <div className="admin-content">
        {activePage === 'dashboard' && <Dashboard products={products} orders={orders} customers={customers} />}
        {activePage === 'products' && <ProductsManager products={products} setProducts={setProducts} showToast={showToast} />}
        {activePage === 'orders' && <OrdersManager orders={orders} setOrders={setOrders} showToast={showToast} />}
        {activePage === 'customers' && <CustomersManager customers={customers} />}
      </div>

      <button className="admin-back-btn" onClick={() => router.push('/')}>🏪 Back to Store</button>
      {toast && <div className={`toast${toast.err ? ' error' : ''}`}>{toast.msg}</div>}
    </div>
  );
}
