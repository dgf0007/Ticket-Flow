// src/components/HomePage.jsx
import React, { useState, useEffect } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  LineChart, Line, XAxis, YAxis, ResponsiveContainer
} from 'recharts';
import styles from '../styles/HomePage.module.css';

function StatCard({ icon, label, value, onClick, selected }) {
  return (
    <div
      className={`${styles.card} ${selected ? styles.cardSelected : ''}`}
      onClick={onClick}
    >
      <i className={`fa ${icon}`} aria-hidden="true" />
      <div>
        <div className={styles.cardValue}>{value}</div>
        <div className={styles.cardLabel}>{label}</div>
      </div>
    </div>
  );
}

function DetailSection({ section, data }) {
  switch (section) {
    case 'assigned':
      return (
        <div className={styles.detailSection}>
          <h3>Tickets asignados a ti</h3>
          <table className={styles.detailTable}>
            <thead>
              <tr><th>ID</th><th>Título</th><th>Fecha</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {data.map(t => (
                <tr key={t.id}>
                  <td>#{t.id}</td>
                  <td>{t.title}</td>
                  <td>{t.date}</td>
                  <td>{t.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'open':
      return (
        <div className={styles.detailSection}>
          <h3>Tickets abiertos</h3>
          <table className={styles.detailTable}>
            <thead>
              <tr><th>ID</th><th>Título</th><th>Solicitante</th><th>Creado</th></tr>
            </thead>
            <tbody>
              {data.map(t => (
                <tr key={t.id}>
                  <td>#{t.id}</td>
                  <td>{t.title}</td>
                  <td>{t.requester}</td>
                  <td>{t.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'closed':
      return (
        <div className={styles.detailSection}>
          <h3>Tickets cerrados recientemente</h3>
          <table className={styles.detailTable}>
            <thead>
              <tr><th>ID</th><th>Título</th><th>Cerrado</th><th>Responsable</th></tr>
            </thead>
            <tbody>
              {data.map(t => (
                <tr key={t.id}>
                  <td>#{t.id}</td>
                  <td>{t.title}</td>
                  <td>{t.closed}</td>
                  <td>{t.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'last': {
      const t = data;
      return (
        <div className={styles.detailSection}>
          <h3>Detalle del último ticket</h3>
          <p><strong>ID:</strong> #{t.id}</p>
          <p><strong>Título:</strong> {t.title}</p>
          <p><strong>Descripción:</strong> {t.description}</p>
          <p><strong>Creado:</strong> {t.created}</p>
          <p><strong>Asignado a:</strong> {t.assignedTo}</p>
        </div>
      );
    }
    default:
      return null;
  }
}

export default function HomePage() {
  const [greeting, setGreeting] = useState('');
  const [stats, setStats] = useState({
    assigned: 0, open: 0, closed: 0, last: {}
  });
  const [details, setDetails] = useState({
    assigned: [], open: [], closed: [], last: {}
  });
  const [trendData, setTrendData] = useState([]);
  const [sla, setSla] = useState([]);
  const [selected, setSelected] = useState(null);
  const COLORS = ['#FFBB28', '#8884D8', '#00C49F'];

  useEffect(() => {
    // Saludo según hora Madrid
    const hour = parseInt(
      new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: 'numeric', hour12: false })
        .format(new Date()), 10
    );
    setGreeting(hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches');

    // Estadísticas simuladas
    setStats({
      assigned: 7, open: 23, closed: 15,
      last: { id: '125', title: 'Problema con impresión' }
    });
    setDetails({
      assigned: [
        { id: '124', title: 'Error en login', date: '2025-05-01', status: 'En Progreso' },
        { id: '126', title: 'Actualización software', date: '2025-05-02', status: 'Asignado' },
        { id: '128', title: 'Solicitud acceso VPN', date: '2025-05-03', status: 'Pendiente' },
      ],
      open: [
        { id: '129', title: 'Pantalla azul', requester: 'Ana', created: '2025-05-03' },
        { id: '130', title: 'No abre app móvil', requester: 'Luis', created: '2025-05-04' },
        { id: '131', title: 'Sincronización fallida', requester: 'Marta', created: '2025-05-04' },
      ],
      closed: [
        { id: '120', title: 'Configuración email', closed: '2025-04-30', owner: 'Carlos' },
        { id: '121', title: 'Bug en facturas', closed: '2025-05-01', owner: 'Laura' },
        { id: '122', title: 'Backup base de datos', closed: '2025-05-02', owner: 'Javier' },
      ],
      last: {
        id: '125', title: 'Problema con impresión',
        description: 'La impresora de la oficina central no responde desde las 10:00.',
        created: '2025-05-03', assignedTo: 'Tú'
      }
    });

    // Sparkline simulada (últimos 7 días)
    setTrendData([
      { date: '2025-04-28', closed: 3 },
      { date: '2025-04-29', closed: 5 },
      { date: '2025-04-30', closed: 4 },
      { date: '2025-05-01', closed: 2 },
      { date: '2025-05-02', closed: 6 },
      { date: '2025-05-03', closed: 7 },
      { date: '2025-05-04', closed: 3 },
    ]);

    // Próximos SLA simulados
    setSla([
      { id: '133', title: 'Revisión de seguridad', due: '2025-05-05', hoursLeft: 24 },
      { id: '134', title: 'Actualización servidor', due: '2025-05-06', hoursLeft: 48 },
      { id: '135', title: 'Prueba de backup', due: '2025-05-07', hoursLeft: 72 },
    ]);
  }, []);

  const pieData = [
    { name: 'Asignados', value: stats.assigned },
    { name: 'Abiertos', value: stats.open },
    { name: 'Cerrados', value: stats.closed },
  ];

  return (
    <div className={styles.container}>
      <h2 className={styles.subtitle}>{greeting}</h2>
      <h1 className={styles.title}>Bienvenido a TicketFlow</h1>
      <p className={styles.text}>Haz clic en cualquier sección del menú para profundizar.</p>

      <div className={styles.statsGrid}>
        <StatCard
          icon="fa-user-check" label="Tickets asignados" value={stats.assigned}
          onClick={() => setSelected('assigned')} selected={selected === 'assigned'}
        />
        <StatCard
          icon="fa-ticket-alt" label="Tickets abiertos" value={stats.open}
          onClick={() => setSelected('open')} selected={selected === 'open'}
        />
        <StatCard
          icon="fa-times-circle" label="Tickets cerrados" value={stats.closed}
          onClick={() => setSelected('closed')} selected={selected === 'closed'}
        />
        <StatCard
          icon="fa-clock" label="Último ticket" value={`#${stats.last.id}`}
          onClick={() => setSelected('last')} selected={selected === 'last'}
        />
      </div>

      {selected ? (
        <>
          <button
            className={styles.backButton}
            onClick={() => setSelected(null)}
          >
            ← Volver al Dashboard
          </button>
          <DetailSection section={selected} data={details[selected]} />
        </>
      ) : (
        <>
          <div className={styles.chartsGrid}>
            <div className={styles.chartCard}>
              <h3>Distribución de tickets</h3>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart margin={{ top: 40, right: 0, bottom: 0, left: 0 }}>
                  <Legend
                    verticalAlign="top"
                    align="center"
                    height={36}
                    wrapperStyle={{ paddingBottom: '8px' }}
                  />
                  <Pie
                    data={pieData}
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                    nameKey="name"
                    label
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className={styles.chartCard}>
              <h3>Tickets cerrados (últimos 7 días)</h3>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={trendData}>
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="closed"
                    stroke="#8884d8"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={styles.slaSection}>
            <h3>Próximos SLA a vencer</h3>
            <table className={styles.slaTable}>
              <thead>
                <tr>
                  <th>ID</th><th>Título</th><th>Vence</th><th>Horas restantes</th>
                </tr>
              </thead>
              <tbody>
                {sla.map(item => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td>{item.title}</td>
                    <td>{item.due}</td>
                    <td>{item.hoursLeft}h</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
