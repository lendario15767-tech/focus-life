import React from 'react';
import { motion } from 'framer-motion';
import '../styles/LoadingScreen.css';

const LoadingScreen = ({ message = 'Carregando...' }) => {
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 1.5,
        repeat: Infinity,
      },
    },
  };

  return (
    <motion.div 
      className="loading-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div 
        className="loading-container"
        variants={containerVariants}
        animate="animate"
      >
        {/* Spinner circular minimalista */}
        <motion.div 
          className="loading-spinner"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear'
          }}
        >
          <div className="spinner-ring"></div>
        </motion.div>

        {/* Pontos animados */}
        <div className="loading-dots">
          <motion.span
            variants={itemVariants}
            animate="animate"
            className="dot"
          />
          <motion.span
            variants={itemVariants}
            animate="animate"
            transition={{ delay: 0.2 }}
            className="dot"
          />
          <motion.span
            variants={itemVariants}
            animate="animate"
            transition={{ delay: 0.4 }}
            className="dot"
          />
        </div>

        {/* Texto de carregamento */}
        <motion.p 
          className="loading-text"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          {message}
        </motion.p>
      </motion.div>

      {/* Progresso animado */}
      <motion.div 
        className="loading-progress"
        initial={{ width: 0 }}
        animate={{ width: '80%' }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: 'mirror'
        }}
      />
    </motion.div>
  );
};

export default LoadingScreen;
