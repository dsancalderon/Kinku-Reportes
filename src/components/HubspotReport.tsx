import { pekinHubspotOctober, pekinHubspotNovember, pekinHubspotDecember } from '../lib/hubspotSnapshot';
import { number } from '../lib/historical';
import { AnimatedValue } from './AnimatedValue';

export function HubspotReport({ projectName, month, onNavigate }: { projectName: string; month: string; onNavigate: () => void }) {
  const data: HubspotSnapshot | null = month === pekinHubspotOctober.month ? pekinHubspotOctober : month === pekinHubspotNovember.month ? pekinHubspotNovember : month === pekinHubspotDecember.month ? pekinHubspotDecember : null;
  if (!data) return <section className="panel empty">
    <div className="provider-icon">H</div>
    <h2>HubSpot · {projectName}</h2>
    <p>{month === '2026-12' ? 'Pendiente el primer corte de diciembre. Comparte las gráficas de etapa de ciclo de vida y estado del contacto para añadir los indicadores y la lectura ejecutiva comercial.' : 'Por ahora no se ha recibido un corte de HubSpot para este período.'}</p>
    <span className="mini-tag">{month === '2026-12' ? 'DICIEMBRE 2026 · PENDIENTE' : 'SIN DATOS'}</span>
    <button className="primary" onClick={onNavigate}>Ver conexiones ↗</button>
  </section>;

  const hotLeads = data.contactStatus.find(item => item.label === 'Lead Caliente')?.count || 0;
  const effectiveAppointments = data.contactStatus.find(item => item.label === 'Cita efectiva')?.count || 0;
  const scheduledAppointments = data.contactStatus.find(item => item.label === 'Cita Programada')?.count || 0;
  const unhelpful = data.contactStatus.find(item => item.label === 'No útil')?.count || 0;
  const unclassified = data.contactStatus.find(item => item.label === '(Sin valor)')?.count || 0;
  const pending = data.contactStatus.filter(item => item.label === 'Marcar de nuevo' || item.label === 'Seguimiento').reduce((sum, item) => sum + item.count, 0);
  const mql = data.lifecycle.find(item => item.label === 'Lead calificado por marketing')?.count || 0;
  const sql = data.lifecycle.find(item => item.label === 'Lead calificado por ventas')?.count || 0;
  const clients = data.lifecycle.find(item => item.label === 'Cliente')?.count || 0;
  const cutoffDay = Number(data.through.slice(-2));
  const pendingNovemberClose = data.month === '2026-11' && cutoffDay < 30;
  const monthName = data.month === '2026-10' ? 'octubre' : data.month === '2026-11' ? 'noviembre' : 'diciembre';
  const monthAbbreviation = data.month === '2026-10' ? 'OCT' : data.month === '2026-11' ? 'NOV' : 'DIC';
  const axisStep = Math.max(2, Math.ceil(Math.max(...data.contactStatus.map(item => item.count)) / 12) * 2);
  const axisMax = axisStep * 6;
  return <section className="hubspot-report" aria-label={`HubSpot de ${projectName}`}>
    <div className="hubspot-heading">
      <div><p className="eyebrow">GESTIÓN COMERCIAL / HUBSPOT</p><h2>Contactos de {data.owner}</h2></div>
      <span className="mini-tag">CORTE 01–{cutoffDay} {monthAbbreviation} 2026</span>
    </div>
    <p className="subtle hubspot-intro">Pekín · Datos compartidos desde HubSpot para el 1 al {cutoffDay} de {monthName} de 2026. Ambas gráficas describen los mismos {data.totalContacts} contactos.</p>
    {pendingNovemberClose && <div className="panel hubspot-pending" role="status"><strong>Pendiente: cierre de HubSpot del 1 al 30 de noviembre</strong><span>Estas cifras y su lectura corresponden al corte parcial del día {cutoffDay}. Cuando recibamos las dos gráficas finales, este espacio mostrará el cierre comercial del mes.</span></div>}

    <div className="hubspot-kpis">
      <div className="panel"><span>Contactos</span><strong><AnimatedValue text={number(data.totalContacts)} /></strong><small>Base de las dos gráficas</small></div>
      <div className="panel"><span>Leads calientes</span><strong><AnimatedValue text={number(hotLeads)} /></strong><small>Estado del contacto</small></div>
      <div className="panel"><span>{effectiveAppointments ? 'Citas efectivas' : scheduledAppointments ? 'Citas programadas' : 'Sin estado asignado'}</span><strong><AnimatedValue text={number(effectiveAppointments || scheduledAppointments || unclassified)} /></strong><small>Estado del contacto</small></div>
    </div>

    <div className="hubspot-charts">
      <article className="panel hubspot-chart-card">
        <div className="panel-heading"><h3>Etapa de ciclo de vida</h3><span className="mini-tag">{data.totalContacts} CONTACTOS</span></div>
        <p className="subtle">Distribución de los contactos de {data.owner}</p>
        <LifecycleDonut data={data} />
        <div className="hubspot-legend">{data.lifecycle.map(item => <div key={item.label}><i style={{ background: item.color }} /><span>{item.label}</span><strong>{number(item.count)} · {percentage(item.count, data.totalContacts)}%</strong></div>)}</div>
      </article>

      <article className="panel hubspot-chart-card">
        <div className="panel-heading"><h3>Estado del contacto</h3><span className="mini-tag">{data.totalContacts} CONTACTOS</span></div>
        <p className="subtle">Cantidad de leads según el estado registrado</p>
        <div className="hubspot-status-chart" role="img" aria-label={data.contactStatus.map(item => `${item.label}: ${item.count}`).join('; ')}>
          {data.contactStatus.map(item => <div className="hubspot-status-row" key={item.label} aria-hidden="true">
            <span>{item.label}</span>
            <div className="hubspot-status-track"><i style={{ width: `${item.count / axisMax * 100}%` }} /></div>
            <strong>{number(item.count)}</strong>
          </div>)}
          <div className="hubspot-status-axis" aria-hidden="true">{Array.from({ length: 7 }, (_, index) => <span key={index}>{index * axisStep}</span>)}</div>
        </div>
      </article>
    </div>
    <article className="panel hubspot-executive">
      <div className="panel-heading"><h3>Lectura ejecutiva · {data.month === '2026-10' ? 'cierre de octubre' : data.month === '2026-11' ? pendingNovemberClose ? 'avance de noviembre' : 'cierre de noviembre' : 'avance de diciembre'}</h3><span className="mini-tag">{pendingNovemberClose || data.month === '2026-12' ? 'CORTE PARCIAL DE HUBSPOT' : 'CORTE DE HUBSPOT'}</span></div>
      <p>De los {data.totalContacts} contactos de {data.owner}, {mql} tienen la etapa de lead calificado por marketing y {sql} la de lead calificado por ventas{clients ? `; ${clients} ${clients === 1 ? 'figura como cliente' : 'figuran como clientes'}` : '; no figuran clientes en esta captura'}. Por estado, {unclassified ? `${unclassified} no tienen estado asignado, ` : ''}{unhelpful} son no útiles y {pending} requieren nueva llamada o seguimiento; el estado Lead Caliente registra {hotLeads}. {scheduledAppointments || effectiveAppointments ? `Hay ${scheduledAppointments} citas programadas y ${effectiveAppointments} efectivas.` : 'No hay citas programadas ni efectivas registradas.'} Las etapas y los estados describen los mismos contactos; este corte no permite calcular una tasa de conversión entre ellos.</p>
      <div className="hubspot-insights">
        <div><strong>{number(pending)} en gestión pendiente</strong><span>Marcar de nuevo y seguimiento reúnen {percentage(pending, data.totalContacts)}% del corte. Cada caso necesita próxima acción y fecha.</span></div>
        <div><strong>{number(unclassified || unhelpful)} {unclassified ? 'sin estado' : 'no útiles'}</strong><span>Representan {percentage(unclassified || unhelpful, data.totalContacts)}%. {unclassified ? 'Completar el estado permite evaluar la calidad de estos contactos.' : 'Conviene revisar el motivo de descarte antes de cambiar la segmentación.'}</span></div>
        <div><strong>{number(hotLeads)} {hotLeads === 1 ? 'lead caliente' : 'leads calientes'}</strong><span>Representan {percentage(hotLeads, data.totalContacts)}% del corte. Conviene priorizar su siguiente contacto y registrar el resultado.</span></div>
      </div>
      <h4>{pendingNovemberClose || data.month === '2026-12' ? 'Recomendaciones para este corte parcial' : 'Recomendaciones para el siguiente período'}</h4>
      <ol>
        {unclassified > 0 && <li>Completar el estado de los {unclassified} contactos sin valor antes de evaluar la calidad del corte.</li>}
        <li>Priorizar {hotLeads === 1 ? 'el lead caliente' : `los ${hotLeads} leads calientes`}{scheduledAppointments ? ` y confirmar las ${scheduledAppointments} citas programadas` : ' y documentar si se agenda una cita'}{effectiveAppointments ? `; registrar el resultado comercial de ${effectiveAppointments} ${effectiveAppointments === 1 ? 'cita efectiva' : 'citas efectivas'}.` : '.'}</li>
        <li>Asignar responsable y fecha a los {pending} casos de seguimiento o nueva llamada.</li>
        <li>Clasificar el motivo de los {unhelpful} contactos no útiles; cruzar los descartes con su campaña de origen cuando ese dato esté disponible.</li>
        <li>Revisar con ventas los criterios de avance de los {mql} MQL y {sql} SQL{clients ? `, y documentar el origen de ${clients === 1 ? '1 cliente' : `${clients} clientes`}` : ''}, sin inferir tasas de conversión de este corte.</li>
      </ol>
    </article>
  </section>;
}

function percentage(count: number, total: number): string {
  return new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(count / total * 100);
}

type HubspotSnapshot = typeof pekinHubspotOctober | typeof pekinHubspotNovember | typeof pekinHubspotDecember;

function LifecycleDonut({ data }: { data: HubspotSnapshot }) {
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  return <svg className="hubspot-donut" viewBox="0 0 250 250" role="img" aria-label={data.lifecycle.map(item => `${item.label}: ${item.count} contactos, ${percentage(item.count, data.totalContacts)} por ciento`).join('; ')}>
    <circle cx="125" cy="125" r={radius} fill="none" stroke="#28413d" strokeWidth="43" />
    {data.lifecycle.map(item => {
      const length = item.count / data.totalContacts * circumference;
      const segment = <circle key={item.label} cx="125" cy="125" r={radius} fill="none" stroke={item.color} strokeWidth="43" strokeDasharray={`${length} ${circumference - length}`} strokeDashoffset={-offset} transform="rotate(-90 125 125)" />;
      offset += length;
      return segment;
    })}
    <text x="125" y="119" textAnchor="middle" className="hubspot-donut-total">{data.totalContacts}</text>
    <text x="125" y="141" textAnchor="middle" className="hubspot-donut-caption">contactos</text>
  </svg>;
}
