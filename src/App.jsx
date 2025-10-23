import React from 'react';
import './App.css';

function App() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">Login</h1>

        <label className="login-label">Usuario:</label>
        <input type="text" className="login-input" />

        <label className="login-label">Senha:</label>
        <input type="password" className="login-input" />

        <div className="options-row">
          <label className="checkbox-container">
            <input type="checkbox" />
            <span>salvar cadastro</span>
          </label>
          <a href="#" className="forgot-password">esqueceu a senha?</a>
        </div>

        <button className="login-button">ENTRAR</button>

        <div className="social-login">
          <p className="social-text">Logar com</p>
          <div className="icons">
            <img src="	https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" alt="Google" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="Facebook" />
            <img src="https://cdn.worldvectorlogo.com/logos/tiktok-1.svg" alt="Tiktok" />
          </div>
          <p className="signup-text">
            não tem conta? <a href="#" className="signup-link">cadastre-se</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
