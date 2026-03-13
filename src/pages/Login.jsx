import React, { useState } from 'react';
import './Login.css';
import { Mail, Lock, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email && password) {
      setLoading(true);
      try {
        await onLogin(
          isLogin ? { email, password } : { name, email, password }, 
          !isLogin
        );
      } catch (err) {
        // Error handled in App
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="login-container dark">
      <div className="bg-glow"></div>
      <div className="login-panel glass-panel animate-fade-in">
        <div className="login-header">
          <div className="logo-icon bg-success-dim text-success" style={{ margin: '0 auto 16px auto', width: '48px', height: '48px' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
          </div>
          <h1>Tredi<span className="text-brand">X</span></h1>
          <p className="text-muted">Welcome to the future of trading.</p>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <input 
                  type="text" 
                  className="input-field full-width" 
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                  style={{ paddingLeft: '14px' }}
                />
              </div>
            </div>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail className="input-icon text-muted" size={18} />
              <input 
                type="email" 
                className="input-field full-width" 
                placeholder="trader@tredix.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock className="input-icon text-muted" size={18} />
              <input 
                type="password" 
                className="input-field full-width" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary full-width login-btn" disabled={loading}>
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowRight size={18} />
          </button>
        </form>

        <div className="login-footer">
          <p className="text-muted">
            {isLogin ? "Don't have an account?" : "Already have an account?"} 
            <button className="text-brand btn-link" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
