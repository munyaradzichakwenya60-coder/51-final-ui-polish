/**
 * Polished Design Tokens for KuvakaHub
 */

export const DesignTokens = {
  colors: {
    brand: {
      primary: '#10b981',      // Emerald 500
      primaryHover: '#059669', // Emerald 600
      accent: '#064e3b',       // Emerald 900
      surface: '#022c22',      // Emerald 950
    },
    neutral: {
      background: '#020617',   // Slate 950
      card: '#0f172a',         // Slate 900
      border: '#1e293b',       // Slate 800
      textPrimary: '#f8fafc',  // Slate 50
      textSecondary: '#94a3b8',// Slate 400
    },
    status: {
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6'
    }
  },
  borderRadius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem'
  },
  shadows: {
    glow: '0 0 25px -5px rgba(16, 185, 129, 0.25)',
    card: '0 10px 30px -10px rgba(0, 0, 0, 0.5)'
  },
  transitions: {
    smooth: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
  }
};

export default DesignTokens;
