import assert from 'node:assert/strict';
import test from 'node:test';
import { decemberTargets } from '../data/flows/diciembre-2026';
import { resolveCampaignLine } from '../server/overview';

test('diciembre conserva las once metas del Flow y los KPI confirmados', () => {
  assert.equal(decemberTargets.length, 11);
  assert.ok(decemberTargets.every(target => target.month === '2026-12' && target.channel === 'meta'));
  const metrikuInteraction = decemberTargets.find(target => target.projectId === 'metriku' && target.objective === 'engagement');
  assert.equal(metrikuInteraction?.targetKpi, 3044);
  assert.equal(metrikuInteraction?.budgetSpend, 200000);
  assert.deepEqual(decemberTargets.filter(target => target.projectId === 'metriku' && (target.lineName.startsWith('ARRENDATARIOS') || target.lineName.startsWith('FINCA'))).map(target => target.targetKpi), [7, 7, 7, 7]);
  assert.deepEqual(decemberTargets.filter(target => target.projectId === 'skala' && target.objective === 'leads').map(target => target.targetKpi), [51, 65]);
  assert.deepEqual(decemberTargets.filter(target => target.lineName === 'RECONOCIMIENTO').map(target => target.targetUnit), ['interacciones', 'interacciones']);
  assert.equal(decemberTargets.find(target => target.projectId === 'pekin' && target.objective === 'leads')?.targetKpi, 60);
});

test('diciembre agrupa las campañas de apartaestudios de Pekín en una meta y separa las de Métriku', () => {
  const pekin = [
    'TICTAC| KINKU|CAMPAÑA PEKIN| APARTAESTUDIOS| VIVIENDA',
    'TICTAC| KINKU|CAMPAÑA PEKIN| APARTAESTUDIOS| INVERSIONISTA - Copia',
    'TIC TAC| PEKIN| CAMPAÑA NUEVA| INVERSIONISTA Y VIVIENDA',
  ];
  assert.ok(pekin.every(name => resolveCampaignLine('pekin', { name, provider: 'meta' }, decemberTargets) === 'APARTAESTUDIOS INVERSIONISTA+VIVIENDA'));
  assert.equal(resolveCampaignLine('pekin', { name: 'CAMPAÑA AWARENNES PEKIN| INTERACCION AON', provider: 'meta' }, decemberTargets), 'RECONOCIMIENTO');
  assert.equal(resolveCampaignLine('metriku', { name: 'TIC TAC| CAMPAÑA METRIKU| B2C| ARRENDATARIO| APTO 601', provider: 'meta' }, decemberTargets), 'ARRENDATARIOS APTO 601');
  assert.equal(resolveCampaignLine('metriku', { name: 'TIC TAC| CAMPAÑA METRIKU| B2C| ARRENDATARIO| APTO 6 MILLONES', provider: 'meta' }, decemberTargets), 'ARRENDATARIOS APTO 6 MILLONES');
  assert.equal(resolveCampaignLine('metriku', { name: 'TIC TAC| CAMPAÑA METRIKU| VENTA FINCA LA BETICA', provider: 'meta' }, decemberTargets), 'FINCA VILLAVICENCIO');
});
