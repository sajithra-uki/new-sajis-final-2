import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

let logo = null;
try { logo = require('../assets/loogoo.png'); } catch (e) { logo = null; }

export default function Register() {
  const [form, setForm]       = useState({ name: '', email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { register }          = useAuth();
  

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setError(''); setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
    
  return (
    <div className="auth-page">
      <div className="card auth-card">
        <div className="auth-logo">
          {logo ? <img src={logo} alt="SAJIS" /> : null}
          <div className="auth-title">Create Account </div>
          <div className="auth-sub">Join SAJIS and start eating better</div>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { key: 'name',     label: 'Full Name', type: 'text',     ph: 'kamaln Sasi' },
            { key: 'email',    label: 'Email',     type: 'email',    ph: 'sajis@food.com' },
            { key: 'password', label: 'Password',  type: 'password', ph: 'Min. 6 characters' },
          ].map(({ key, label, type, ph }) => (
            <div className="form-group" key={key}>
              <label className="form-label">{label}</label>
              <input className="form-control" type={type} value={form[key]}
                onChange={set(key)} placeholder={ph} required />
            </div>
          ))}
          <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
