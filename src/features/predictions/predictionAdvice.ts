import type { Prediction } from '../../types';
export function predictionAdvice(result: Prediction) {
  switch (result.estado) {
    case 'no_estimable':
      return {
        titulo: 'Los datos no permiten estimar',
        parrafos: ['Consulta las cargas registradas y revisa si faltan sesiones comparables.'],
      };
    case 'historial_insuficiente':
      return {
        titulo: 'Faltan semanas comparables',
        parrafos: [
          `Semanas con registros comparables: ${result.semanas_observadas}.`,
          'La estimación requiere cuatro semanas del mismo ejercicio con las mismas repeticiones.',
        ],
      };
    case 'meta_alcanzada':
      return {
        titulo: 'Tu historial alcanza la meta',
        parrafos: [
          'El historial comparable incluye una carga igual o mayor que la meta seleccionada.',
        ],
      };
    case 'sin_tendencia_positiva':
      return {
        titulo: 'La carga no muestra una tendencia ascendente',
        parrafos: [
          'El gráfico conserva las cargas registradas para que puedas revisar su evolución.',
        ],
      };
    case 'estimado':
      return {
        titulo: 'Estimación para la semana siguiente',
        parrafos: [
          'El valor se obtiene ajustando una línea a las cargas semanales comparables.',
          'La estimación describe el historial. Consulta la meta por separado para revisar tu avance observado.',
        ],
      };
  }
}
