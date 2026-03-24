import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MdCheck, MdStar, MdVerified, MdEmojiEvents } from 'react-icons/md';
import { toast } from 'react-toastify';
import '../styles/Plans.css';

const Plans = () => {
  const navigate = useNavigate();
  const { buyPlan, userData } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: 'free',
      name: 'Gratuito',
      price: 'Grátis',
      icon: MdVerified,
      period: '7 dias',
      description: 'Teste tudo que oferecemos',
      features: [
        '✓ Até 5 tarefas',
        '✓ Até 3 hábitos',
        '✓ Pomodoro básico',
        '✓ Notas ilimitadas',
        '✗ Relatórios detalhados',
        '✗ Integração com calend.',
        '✗ Suporte prioritário'
      ],
      popular: false
    },
    {
      id: 'basic',
      name: 'Básico',
      price: 'R$ 9,90',
      icon: MdStar,
      period: '/mês',
      description: 'Para o usuário regular',
      features: [
        '✓ Tarefas ilimitadas',
        '✓ Hábitos ilimitados',
        '✓ Pomodoro avançado',
        '✓ Notas ilimitadas',
        '✓ Relatórios básicos',
        '✗ Integração com calend.',
        '✗ Suporte prioritário'
      ],
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 'R$ 19,90',
      icon: MdEmojiEvents,
      period: '/mês',
      description: 'Para usuários avançados',
      features: [
        '✓ Tudo do Básico',
        '✓ Relatórios detalhados',
        '✓ Integração com calend.',
        '✓ Estatísticas avançadas',
        '✓ Tema personalizável',
        '✓ Exportar dados (PDF)',
        '✗ Suporte prioritário'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 'R$ 29,90',
      icon: MdEmojiEvents,
      period: '/mês',
      description: 'Experiência completa',
      features: [
        '✓ Tudo do Pro',
        '✓ Suporte prioritário',
        '✓ Consultoria mensal',
        '✓ Acesso a beta features',
        '✓ API para integrações',
        '✓ Backup automático',
        '✓ Comunidade privada'
      ],
      popular: false
    }
  ];

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId);
  };

  const handleBuyPlan = async () => {
    if (!selectedPlan) {
      toast.warning('Selecione um plano primeiro!');
      return;
    }

    setLoading(true);
    try {
      const result = await buyPlan(selectedPlan);
      if (result.success) {
        toast.success(`Plano ${selectedPlan} ativado com sucesso!`);
        setTimeout(() => {
          navigate('/dashboard');
        }, 500);
      } else {
        toast.error(result.error || 'Erro ao processar compra');
      }
    } catch (error) {
      toast.error('Erro ao processar compra');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      className="plans-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <motion.div
        className="plans-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1>Escolha seu Plano</h1>
        <p>Selecione o plano perfeito para suas necessidades</p>
        {userData?.plan && (
          <div className="current-plan">
            <span>Plano atual: <strong>{userData.plan}</strong></span>
          </div>
        )}
      </motion.div>

      {/* Plans Grid */}
      <motion.div
        className="plans-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {plans.map((plan) => {
          const IconComponent = plan.icon;
          const isSelected = selectedPlan === plan.id;
          const isCurrentPlan = userData?.plan === plan.id;

          return (
            <motion.div
              key={plan.id}
              className={`plan-card ${isSelected ? 'selected' : ''} ${
                isCurrentPlan ? 'current' : ''
              } ${plan.popular ? 'popular' : ''}`}
              variants={itemVariants}
              onClick={() => handleSelectPlan(plan.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleSelectPlan(plan.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              {plan.popular && (
                <div className="popular-badge">
                  ⭐ Mais Popular
                </div>
              )}

              {isCurrentPlan && (
                <div className="current-badge">
                  ✓ Seu Plano
                </div>
              )}

              {/* Plan Icon */}
              <motion.div
                className="plan-icon"
                animate={isSelected ? { scale: 1.2 } : { scale: 1 }}
              >
                <IconComponent size={48} />
              </motion.div>

              {/* Plan Name */}
              <h2>{plan.name}</h2>

              {/* Plan Description */}
              <p className="plan-description">{plan.description}</p>

              {/* Price */}
              <div className="plan-price">
                <span className="amount">{plan.price}</span>
                {plan.period && <span className="period">{plan.period}</span>}
              </div>

              {/* Features List */}
              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <span className="feature-icon">
                      {feature.includes('✓') ? (
                        <MdCheck size={18} />
                      ) : (
                        <span className="x-icon">✕</span>
                      )}
                    </span>
                    {feature.replace(/^[✓✕]\s/, '')}
                  </motion.li>
                ))}
              </ul>

              {/* Select Button */}
              <motion.button
                className={`plan-button ${isSelected ? 'selected' : ''}`}
                onClick={(event) => {
                  event.stopPropagation();
                  handleSelectPlan(plan.id);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    event.stopPropagation();
                    handleSelectPlan(plan.id);
                  }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={isCurrentPlan}
                aria-pressed={isSelected || isCurrentPlan}
              >
                {isCurrentPlan ? '✓ Seu Plano Atual' : isSelected ? 'Selecionado' : 'Selecionar'}
              </motion.button>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="plans-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <button
          className="button button-secondary"
          onClick={() => navigate('/dashboard')}
          disabled={loading}
        >
          Pular por Agora
        </button>

        <button
          className="button button-primary"
          onClick={handleBuyPlan}
          disabled={!selectedPlan || loading || loading}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Processando...
            </>
          ) : (
            `Ativar ${selectedPlan ? selectedPlan.toUpperCase() : 'Plano'}`
          )}
        </button>
      </motion.div>

      {/* Footer Info */}
      <motion.div
        className="plans-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p>💳 Sem cartão de crédito necessário no plano gratuito</p>
        <p>🔒 Seus dados estão seguros e criptografados</p>
        <p>❌ Você pode cancelar qualquer momento</p>
      </motion.div>
    </motion.div>
  );
};

export default Plans;
