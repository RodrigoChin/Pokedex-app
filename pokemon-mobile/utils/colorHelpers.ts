import { TYPE_COLORS, STAT_COLORS } from '../constants/theme';

/**
 * Obtiene el color hexadecimal para un tipo de Pokémon específico
 */
export const getTypeColor = (type: string): string => {
  return TYPE_COLORS[type] || '#999';
};

/**
 * Obtiene el color de la barra de estadísticas basado en el valor
 */
export const getStatColor = (value: number): string => {
  if (value >= 100) return STAT_COLORS.excellent;
  if (value >= 75) return STAT_COLORS.good;
  if (value >= 50) return STAT_COLORS.fair;
  return STAT_COLORS.poor;
};
