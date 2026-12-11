import type { MonthlyTarget } from '../../shared/contracts';

// Hoja DICIEMBRE del Flow. Las celdas de fecha dicen NOVIEMBRE por arrastre,
// pero el período de estas metas es diciembre. Se respetan los KPI confirmados
// por el usuario cuando no coinciden con presupuesto / costo objetivo. Las
// cuatro metas de 6,67 leads se leen como 7 en el Flow (formato entero).
export const decemberTargets: MonthlyTarget[] = [
  { projectId: 'pekin', month: '2026-12', channel: 'meta', objective: 'engagement', lineName: 'RECONOCIMIENTO', targetKpi: 200000 / 15, targetUnit: 'interacciones', budgetSpend: 200000, targetCostPerResult: 15 },
  { projectId: 'pekin', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'APARTAESTUDIOS INVERSIONISTA+VIVIENDA', targetKpi: 60, targetUnit: 'leads', budgetSpend: 1500000, targetCostPerResult: 25000 },
  { projectId: 'metriku', month: '2026-12', channel: 'meta', objective: 'engagement', lineName: 'INTERACCIÓN', targetKpi: 3044, targetUnit: 'interacciones', budgetSpend: 200000, targetCostPerResult: 5 },
  { projectId: 'metriku', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'PROPIETARIOS', targetKpi: 75, targetUnit: 'leads', budgetSpend: 750000, targetCostPerResult: 10000 },
  { projectId: 'metriku', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'ARRENDATARIOS APTO 601', targetKpi: 7, targetUnit: 'leads', budgetSpend: 200000, targetCostPerResult: 30000 },
  { projectId: 'metriku', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'ARRENDATARIOS APTO 6 MILLONES', targetKpi: 7, targetUnit: 'leads', budgetSpend: 200000, targetCostPerResult: 30000 },
  { projectId: 'metriku', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'FINCA VILLAVICENCIO', targetKpi: 7, targetUnit: 'leads', budgetSpend: 200000, targetCostPerResult: 30000 },
  { projectId: 'metriku', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'FINCA RANCHO GRANDE', targetKpi: 7, targetUnit: 'leads', budgetSpend: 200000, targetCostPerResult: 30000 },
  { projectId: 'skala', month: '2026-12', channel: 'meta', objective: 'engagement', lineName: 'RECONOCIMIENTO', targetKpi: 20000, targetUnit: 'interacciones', budgetSpend: 300000, targetCostPerResult: 15 },
  { projectId: 'skala', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'INVERSIÓN', targetKpi: 51, targetUnit: 'leads', budgetSpend: 600000, targetCostPerResult: 10000 },
  { projectId: 'skala', month: '2026-12', channel: 'meta', objective: 'leads', lineName: 'VIVIENDA', targetKpi: 65, targetUnit: 'leads', budgetSpend: 600000, targetCostPerResult: 10000 },
];
