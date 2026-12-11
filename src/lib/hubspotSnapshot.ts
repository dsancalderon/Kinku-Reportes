// Corte transcrito de las dos gráficas de HubSpot compartidas por el usuario.
// Ambas representan los mismos contactos con dimensiones distintas.
export const pekinHubspotOctober = {
  projectId: 'pekin',
  month: '2026-10',
  owner: 'Sofía Prias',
  from: '2026-10-01',
  through: '2026-10-31',
  totalContacts: 121,
  lifecycle: [
    { label: 'Lead calificado por marketing', count: 68, color: '#c74192' },
    { label: 'Lead', count: 34, color: '#86c9d4' },
    { label: 'Lead calificado por ventas', count: 11, color: '#f18fbf' },
    { label: 'Cliente', count: 8, color: '#00656a' },
  ],
  contactStatus: [
    { label: 'No útil', count: 57 },
    { label: 'Marcar de nuevo', count: 22 },
    { label: 'Seguimiento', count: 17 },
    { label: 'Lead Caliente', count: 15 },
    { label: 'Cita Programada', count: 7 },
    { label: '(Sin valor)', count: 2 },
    { label: 'Cita efectiva', count: 1 },
  ],
} as const;

export const pekinHubspotNovember = {
  projectId: 'pekin',
  month: '2026-11',
  owner: 'Sofía Prias',
  from: '2026-11-01',
  through: '2026-11-30',
  totalContacts: 70,
  lifecycle: [
    { label: 'Lead calificado por marketing', count: 36, color: '#c74192' },
    { label: 'Lead', count: 27, color: '#86c9d4' },
    { label: 'Lead calificado por ventas', count: 6, color: '#f18fbf' },
    { label: 'Cliente', count: 1, color: '#00656a' },
  ],
  contactStatus: [
    { label: 'No útil', count: 47 },
    { label: 'Marcar de nuevo', count: 9 },
    { label: 'Lead Caliente', count: 6 },
    { label: 'Seguimiento', count: 5 },
    { label: 'Cita Programada', count: 2 },
    { label: 'Cita efectiva', count: 1 },
  ],
} as const;

export const pekinHubspotDecember = {
  projectId: 'pekin',
  month: '2026-12',
  owner: 'Sofía Prias',
  from: '2026-12-01',
  through: '2026-12-11',
  totalContacts: 13,
  lifecycle: [
    { label: 'Lead', count: 12, color: '#00656a' },
    { label: 'Lead calificado por marketing', count: 1, color: '#86c9d4' },
  ],
  contactStatus: [
    { label: '(Sin valor)', count: 5 },
    { label: 'Marcar de nuevo', count: 4 },
    { label: 'No útil', count: 3 },
    { label: 'Lead Caliente', count: 1 },
  ],
} as const;
