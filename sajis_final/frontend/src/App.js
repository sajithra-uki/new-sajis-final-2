import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider }  from './context/AuthContext';
import { CartProvider }  from './context/CartContext';
import Navbar            from './components/Navbar';
import Footer            from './components/Footer';
import Home              from './pages/Home';
import Products          from './pages/Products';
import ProductDetail     from './pages/ProductDetail';
import Cart              from './pages/Cart';
import Login             from './pages/Login';
import Register          from './pages/Register';
import UserDashboard     from './pages/UserDashboard';
import BodyCarePage      from './pages/BodyCarePage';
import AdminPanel        from './pages/AdminPanel';
import './index.css';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/"              element={<Home />} />
                <Route path="/products"      element={<Products />} />
                <Route path="/products/:id"  element={<ProductDetail />} />
                <Route path="/cart"          element={<Cart />} />
                <Route path="/login"         element={<Login />} />
                <Route path="/register"      element={<Register />} />
                <Route path="/dashboard"     element={<UserDashboard />} />
                <Route path="/bodycare"      element={<BodyCarePage />} />
                <Route path="/admin"         element={<AdminPanel />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
