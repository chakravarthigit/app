export const Colors = {
  primary: '#13c8ec',
  primaryBlue: '#2b6cee',
  primaryLight: '#309ce8',
  backgroundLight: '#f6f8f8',
  backgroundDark: '#101f22',
  textLight: '#0d191b',
  textDark: '#ffffff',
  slate400: '#94a3b8',
  slate500: '#64748b',
  emerald500: '#10b981',
  red500: '#ef4444',
  glassWhite: 'rgba(255, 255, 255, 0.7)',
  glassDark: 'rgba(16, 31, 34, 0.8)',
  glassBorder: 'rgba(255, 255, 255, 0.4)',
  glassBorderDark: 'rgba(255, 255, 255, 0.1)',
};

export const GlassStyles = {
  panel: {
    backgroundColor: Colors.glassWhite,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 5,
  },
  panelDark: {
    backgroundColor: Colors.glassDark,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.glassBorderDark,
  },
};
