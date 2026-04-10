import React, { useState } from 'react';
import { authService } from '../services/api';

interface LoginPageProps {
  onLoginSuccess: (token: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const formData = new FormData();
        formData.append('username', email);
        formData.append('password', password);
        const res = await authService.login(formData);
        const token = res.data.access_token;
        localStorage.setItem('token', token);
        onLoginSuccess(token);
      } else {
        await authService.register({ email, password });
        alert('註冊成功！現在請登入。');
        setIsLogin(true);
      }
    } catch (e: any) {
      alert('Auth Error: ' + (e.response?.data?.detail || e.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw' }}>
      <div className="glass-card fade-in" style={{ width: '400px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 className="title-font" style={{ margin: 0, fontSize: '2rem', color: 'var(--primary)' }}>AI BIZ MATCH</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            {isLogin ? '歡迎回來，請登入帳號' : '加入我們，開啟商務對接'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="label">電子郵件 Email</label>
            <input 
              type="email" 
              className="input-base" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="input-group">
            <label className="label">密碼 Password</label>
            <input 
              type="password" 
              className="input-base" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '12px' }} disabled={loading}>
            {loading ? '處理中...' : (isLogin ? '登入 Sign In' : '註冊 Sign Up')}
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isLogin ? '還沒有帳號嗎？' : '已經有帳號了？'}
          </span>{' '}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
          >
            {isLogin ? '立即註冊' : '立即登入'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
