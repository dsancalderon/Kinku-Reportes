import assert from 'node:assert/strict';
import test from 'node:test';
import { pekinHubspotOctober, pekinHubspotNovember, pekinHubspotDecember } from '../src/lib/hubspotSnapshot';

test('el cierre de HubSpot al 31 de octubre reconcilia ambas gráficas de 121 contactos', () => {
  const data = pekinHubspotOctober;
  assert.equal(data.through, '2026-10-31');
  assert.equal(data.totalContacts, 121);
  assert.equal(data.lifecycle.reduce((total, item) => total + item.count, 0), data.totalContacts);
  assert.equal(data.contactStatus.reduce((total, item) => total + item.count, 0), data.totalContacts);
  assert.deepEqual(data.lifecycle.map(item => item.count), [68, 34, 11, 8]);
  assert.deepEqual(data.contactStatus.map(item => item.count), [57, 22, 17, 15, 7, 2, 1]);
  assert.equal(data.contactStatus.at(-1)?.label, 'Cita efectiva');
});

test('el cierre de HubSpot al 30 de noviembre reconcilia ambas gráficas de 70 contactos', () => {
  const data = pekinHubspotNovember;
  assert.equal(data.through, '2026-11-30');
  assert.equal(data.totalContacts, 70);
  assert.equal(data.lifecycle.reduce((total, item) => total + item.count, 0), 70);
  assert.equal(data.contactStatus.reduce((total, item) => total + item.count, 0), 70);
  assert.deepEqual(data.lifecycle.map(item => item.count), [36, 27, 6, 1]);
  assert.deepEqual(data.contactStatus.map(item => item.count), [47, 9, 6, 5, 2, 1]);
});

test('el primer corte de diciembre reconcilia ambas gráficas de 13 contactos', () => {
  const data = pekinHubspotDecember;
  assert.equal(data.through, '2026-12-11');
  assert.equal(data.totalContacts, 13);
  assert.equal(data.lifecycle.reduce((total, item) => total + item.count, 0), 13);
  assert.equal(data.contactStatus.reduce((total, item) => total + item.count, 0), 13);
  assert.deepEqual(data.lifecycle.map(item => item.count), [12, 1]);
  assert.deepEqual(data.contactStatus.map(item => item.count), [5, 4, 3, 1]);
});
