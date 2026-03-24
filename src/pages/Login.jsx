import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MdEmail, MdLock, MdPerson, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { toast } from 'react-toastify';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    displayName: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      toast.error('Por favor, preencha todos os campos!');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Email inválido!');
      return false;
    }

    if (formData.password.length < 6) {
      toast.error('Senha deve ter pelo menos 6 caracteres!');
      return false;
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      toast.error('As senhas não conferem!');
      return false;
    }

    if (!isLogin && !formData.displayName) {
      toast.error('Por favor, insira seu nome!');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      let result;

      if (isLogin) {
        result = await login(formData.email, formData.password);
      } else {
        result = await register(formData.email, formData.password, formData.displayName);
      }

      if (result.success) {
        toast.success(isLogin ? 'Login realizado com sucesso!' : 'Conta criada com sucesso!');
        setTimeout(() => {
          navigate('/plans');
        }, 500);
      } else {
        toast.error(result.error || 'Erro ao processar solicitação');
      }
    } catch (error) {
      toast.error('Erro ao processar solicitação');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="login-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div 
        className="login-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="login-header" variants={itemVariants}>
          <h1>Focus Life</h1>
          <p>Transforme sua vida em 28 dias</p>
        </motion.div>

        {/* Tabs */}
        <motion.div className="login-tabs" variants={itemVariants}>
          <button
            className={`tab ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Entrar
          </button>
          <button
            className={`tab ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Cadastro
          </button>
        </motion.div>

        {/* Form */}
        <motion.form onSubmit={handleSubmit} variants={containerVariants}>
          {/* Display Name (Registro) */}
          {!isLogin && (
            <motion.div className="form-group" variants={itemVariants}>
              <label htmlFor="displayName">
                <MdPerson /> Nome Completo
              </label>
              <input
                type="text"
                id="displayName"
                name="displayName"
                value={formData.displayName}
                onChange={handleChange}
                placeholder="João Silva"
                disabled={loading}
              />
            </motion.div>
          )}

          {/* Email */}
          <motion.div className="form-group" variants={itemVariants}>
            <label htmlFor="email">
              <MdEmail /> Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="seu@email.com"
              disabled={loading}
            />
          </motion.div>

          {/* Password */}
          <motion.div className="form-group" variants={itemVariants}>
            <label htmlFor="password">
              <MdLock /> Senha
            </label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                disabled={loading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
              </button>
            </div>
          </motion.div>

          {/* Confirm Password (Registro) */}
          {!isLogin && (
            <motion.div className="form-group" variants={itemVariants}>
              <label htmlFor="confirmPassword">
                <MdLock /> Confirmar Senha
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                disabled={loading}
              />
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="login-button"
            disabled={loading}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Processando...
              </>
            ) : (
              isLogin ? 'Entrar' : 'Criar Conta'
            )}
          </motion.button>
        </motion.form>

        {/* Footer */}
        <motion.div className="login-footer" variants={itemVariants}>
          {isLogin ? (
            <>
              <p>Novo por aqui? <button 
                type="button"
                className="link-button"
                onClick={() => setIsLogin(false)}
              >
                Criar conta
              </button></p>
            </>
          ) : (
            <>
              <p>Já tem conta? <button 
                type="button"
                className="link-button"
                onClick={() => setIsLogin(true)}
              >
                Faça login
              </button></p>
            </>
          )}
        </motion.div>

        {/* Demo Info */}
        <motion.div className="demo-info" variants={itemVariants}>
          <p>📧 Demo: <code>test@example.com</code> | 🔑 Senha: <code>123456</code></p>
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div 
        className="decoration decoration-1"
        animate={{
          y: [0, -30, 0],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div 
        className="decoration decoration-2"
        animate={{
          y: [0, 30, 0],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </motion.div>
  );
};

export default Login;
