import { useMemo } from 'react';
import { usePreferences } from '../settings/PreferencesProvider';
import type { ChartConfiguration } from 'chart.js';
import type { Prediction } from '../../types';
import { useChart } from '../../hooks/useChart';
import { number } from '../../lib/format';
import { lineMotion } from '../../lib/chartMotion';
export default function PredictionChart({
  result,
  target,
}: {
  result: Prediction;
  target?: number;
}) {
  const { dark, reducedMotion } = usePreferences();
  const nextWeek = (result.historial.at(-1)?.semana ?? -1) + 1;
  const estimate =
    result.estado === 'estimado'
      ? result.proyeccion.find((point) => point.semana === nextWeek)
      : undefined;
  const config = useMemo<ChartConfiguration<'line'>>(
    () => ({
      type: 'line',
      data: {
        datasets: [
          {
            label: 'Carga registrada',
            data: result.historial.map((p) => ({ x: p.semana, y: p.carga_kg })),
            borderColor: dark ? '#deded9' : '#343430',
            backgroundColor: dark ? '#deded9' : '#343430',
            pointRadius: 4,
            borderWidth: 2,
            tension: 0,
          },
          {
            label: 'Estimación semanal',
            data: estimate ? [{ x: estimate.semana, y: estimate.carga_kg }] : [],
            borderColor: dark ? '#8c8c88' : '#73736e',
            backgroundColor: dark ? '#8c8c88' : '#73736e',
            pointStyle: 'triangle',
            pointRadius: 7,
            showLine: false,
          },
          ...(target != null
            ? [
                {
                  label: 'Meta (referencia)',
                  data: [
                    { x: result.historial[0]?.semana ?? 0, y: target },
                    {
                      x: Math.max(1, result.historial.at(-1)?.semana ?? 0, estimate?.semana ?? 0),
                      y: target,
                    },
                  ],
                  borderColor: dark ? '#b5b5b2' : '#62625f',
                  borderDash: [2, 5],
                  borderWidth: 1,
                  pointRadius: 0,
                },
              ]
            : []),
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        ...lineMotion(reducedMotion),
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => `Semana ${Number(items[0]?.parsed.x) + 1}`,
              label: (ctx) => `${ctx.dataset.label}: ${number(Number(ctx.parsed.y), 1)} kg`,
            },
          },
        },
        scales: {
          x: {
            type: 'linear',
            min: 0,
            grid: { display: false },
            border: { display: false },
            title: {
              display: true,
              text: 'Semanas transcurridas desde el primer registro',
              color: dark ? '#b5b5b2' : '#62625f',
              font: { size: 10 },
            },
            ticks: {
              stepSize: 1,
              color: dark ? '#b5b5b2' : '#62625f',
              font: { size: 10 },
              callback: (value) => String(Number(value) + 1),
              maxTicksLimit: 10,
            },
          },
          y: {
            beginAtZero: true,
            grid: { color: dark ? '#383838' : '#d6d6d0' },
            border: { display: false },
            ticks: { color: dark ? '#b5b5b2' : '#62625f', font: { size: 10 } },
            title: {
              display: true,
              text: 'Carga (kg)',
              color: dark ? '#b5b5b2' : '#62625f',
              font: { size: 10 },
            },
          },
        },
      },
    }),
    [result, target, estimate, dark, reducedMotion],
  );
  const ref = useChart(config);
  return (
    <figure style={{ margin: 0 }}>
      <div className="legend">
        <span className="legend-actual">Carga registrada</span>
        {estimate && <span className="legend-projection">Estimación semanal</span>}
        {target != null && <span className="legend-goal">Meta (referencia)</span>}
      </div>
      <div className="chart-container" style={{ marginTop: 20 }}>
        <canvas
          ref={ref}
          role="img"
          aria-label={`Historial de ${result.semanas_observadas} semanas${estimate ? ' y estimación semanal de carga' : ' sin predicción futura'}`}
        />
      </div>
      <figcaption className="chart-summary">
        <span className="chart-key-explanation">
          Continua: registros reales.{' '}
          {estimate && 'Triángulo: estimación para la semana siguiente al último registro. '}
          {target != null && 'Punteada horizontal: tu meta, no una predicción.'}
        </span>
        Las semanas sin registros conservan su separación temporal.
      </figcaption>
      <details className="chart-values">
        <summary>Ver valores del análisis</summary>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Semana</th>
                <th scope="col">Carga (kg)</th>
                <th scope="col">Tipo</th>
              </tr>
            </thead>
            <tbody>
              {result.historial.map((p, i) => (
                <tr key={`h-${i}`}>
                  <td>{p.semana + 1}</td>
                  <td>{number(p.carga_kg, 1)}</td>
                  <td>Registrada</td>
                </tr>
              ))}
              {estimate && (
                <tr>
                  <td>{estimate.semana + 1}</td>
                  <td>{number(estimate.carga_kg, 1)}</td>
                  <td>Estimación</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
