import type { ReactNode } from 'react'

type IconName = 'overview' | 'activity' | 'incident' | 'network' | 'vulnerability' | 'reports' | 'settings'

function Icon({ name, size = 18 }: { name: IconName | 'search' | 'bell' | 'arrow' | 'shield' | 'globe' | 'pulse' | 'check' | 'dots'; size?: number }) {
  const shared = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const }
  const paths: Record<string, ReactNode> = {
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4"/></>,
    incident: <><path d="M12 3 3.8 18a2 2 0 0 0 1.7 3h13a2 2 0 0 0 1.7-3L12 3Z"/><path d="M12 9v4m0 4h.01"/></>,
    network: <><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9"/></>,
    vulnerability: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M9 12h6m-3-3v6"/></>,
    reports: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.5v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 7.9 15a1.7 1.7 0 0 0-1.5-1H6v-2.5h.4a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L9.3 6.7l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2H15v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 20h4"/></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/></>,
    pulse: <><path d="M3 12h4l3-8 4 16 3-8h4"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
    dots: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  }
  return <svg {...shared}>{paths[name]}</svg>
}

const navigation: { label: string; icon: IconName }[] = [
  { label: 'Overview', icon: 'overview' },
  { label: 'Threat activity', icon: 'activity' },
  { label: 'Incidents', icon: 'incident' },
  { label: 'Network', icon: 'network' },
  { label: 'Vulnerabilities', icon: 'vulnerability' },
  { label: 'Reports', icon: 'reports' },
]

const events = [
  { time: '10:42:18', title: 'Suspicious PowerShell execution', source: 'WS-ENG-042 · 10.24.8.42', severity: 'Critical', type: 'critical' },
  { time: '10:38:51', title: 'Multiple failed login attempts', source: 'auth-gateway · 172.16.4.21', severity: 'High', type: 'high' },
  { time: '10:31:06', title: 'Unusual outbound data transfer', source: 'DB-PROD-03 · 10.24.2.18', severity: 'Medium', type: 'medium' },
  { time: '10:24:39', title: 'Endpoint protection updated', source: 'LAP-FIN-118 · 10.24.6.91', severity: 'Low', type: 'low' },
]

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="BOSHTAG Security Command home">
          <span className="brand-mark"><Icon name="shield" size={21} /></span>
          <span className="brand-copy"><strong>BOSHTAG</strong><small>SECURITY COMMAND</small></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-select"><span className="workspace-dot"/> <span>Acme Corporation</span><span className="chevron">⌄</span></div>
        <div className="nav-label">COMMAND</div>
        <nav className="nav-list" aria-label="Main navigation">
          {navigation.map((item, index) => <a key={item.label} className={`nav-item ${index === 0 ? 'active' : ''}`} href={`#${item.label.toLowerCase().replaceAll(' ', '-')}`}><Icon name={item.icon}/><span>{item.label}</span>{item.label === 'Incidents' && <span className="nav-count">4</span>}</a>)}
        </nav>
        <div className="sidebar-bottom">
          <a className="nav-item" href="#settings"><Icon name="settings"/><span>Settings</span></a>
          <div className="sidebar-status"><span className="status-pulse"/><span>All systems operational</span></div>
          <div className="profile"><div className="avatar">JD</div><div className="profile-copy"><strong>Jordan Davis</strong><small>Security Analyst</small></div><button className="icon-button profile-menu" aria-label="Profile options"><Icon name="dots"/></button></div>
        </div>
      </aside>

      <main className="main-area" id="overview">
        <header className="topbar">
          <div className="breadcrumb"><span>Command</span><span className="breadcrumb-slash">/</span><strong>Overview</strong></div>
          <div className="topbar-actions"><div className="live-indicator"><span className="status-pulse"/> LIVE MONITORING</div><button className="icon-button search-button" aria-label="Search"><Icon name="search"/></button><button className="icon-button notification-button" aria-label="Notifications"><Icon name="bell"/><i/></button><div className="topbar-divider"/><span className="topbar-date">MON, OCT 21, 2024</span></div>
        </header>

        <div className="content">
          <section className="page-heading"><div><div className="eyebrow">SECURITY OPERATIONS CENTER <span className="eyebrow-line"/></div><h1>Good morning, Jordan <span className="wave">✳</span></h1><p>Here’s your organization's security posture at a glance.</p></div><button className="date-filter">Last 24 hours <span className="chevron">⌄</span></button></section>

          <section className="metrics-grid" aria-label="Security metrics">
            <article className="metric-card"><div className="metric-top"><span>THREATS DETECTED</span><span className="metric-icon cyan"><Icon name="activity"/></span></div><div className="metric-value">1,284</div><div className="metric-foot"><span className="trend up">↗ 12.8%</span><span>vs. previous period</span><div className="sparkline cyan-line"><i/><i/><i/><i/><i/><i/><i/><i/></div></div></article>
            <article className="metric-card"><div className="metric-top"><span>OPEN INCIDENTS</span><span className="metric-icon amber"><Icon name="incident"/></span></div><div className="metric-value">12 <small className="value-context">of 18</small></div><div className="metric-foot"><span className="trend down">↘ 4.2%</span><span>vs. previous period</span><div className="sparkline amber-line"><i/><i/><i/><i/><i/><i/><i/><i/></div></div></article>
            <article className="metric-card"><div className="metric-top"><span>ASSETS PROTECTED</span><span className="metric-icon green"><Icon name="shield"/></span></div><div className="metric-value">98.6<span className="value-unit">%</span></div><div className="metric-foot"><span className="trend up">↗ 1.3%</span><span>vs. previous period</span><div className="sparkline green-line"><i/><i/><i/><i/><i/><i/><i/><i/></div></div></article>
            <article className="metric-card"><div className="metric-top"><span>RISK SCORE</span><span className="metric-icon purple"><Icon name="pulse"/></span></div><div className="metric-value">24<span className="value-context risk-label">LOW RISK</span></div><div className="risk-bar"><i/></div><div className="risk-labels"><span>LOW</span><span>MODERATE</span><span>HIGH</span><span>CRITICAL</span></div></article>
          </section>

          <section className="middle-grid">
            <article className="panel threat-panel"><div className="panel-heading"><div><h2>Threat activity</h2><p>Detection volume across your environment</p></div><button className="select-control">7 days <span className="chevron">⌄</span></button></div><div className="chart-summary"><div><strong>8,642</strong><span>Total events</span></div><div className="chart-legend"><span><i className="legend-dot cyan-dot"/> Detected</span><span><i className="legend-dot muted-dot"/> Resolved</span></div></div><div className="chart-wrap"><div className="chart-y-labels"><span>2k</span><span>1.5k</span><span>1k</span><span>500</span><span>0</span></div><div className="chart"><div className="chart-grid-lines"><i/><i/><i/><i/><i/></div><svg className="chart-svg" viewBox="0 0 700 180" preserveAspectRatio="none" role="img" aria-label="Threat activity line chart for the past seven days"><defs><linearGradient id="fillCyan" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#29d8e6" stopOpacity=".23"/><stop offset="100%" stopColor="#29d8e6" stopOpacity="0"/></linearGradient></defs><path d="M0 128 C35 117 50 103 80 110 S130 138 165 119 S210 91 245 101 S285 126 325 92 S370 80 405 97 S450 119 490 76 S535 68 570 88 S620 113 650 55 S680 49 700 38 L700 180 L0 180 Z" fill="url(#fillCyan)"/><path d="M0 128 C35 117 50 103 80 110 S130 138 165 119 S210 91 245 101 S285 126 325 92 S370 80 405 97 S450 119 490 76 S535 68 570 88 S620 113 650 55 S680 49 700 38" fill="none" stroke="#29d8e6" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/><path d="M0 150 C40 148 45 132 80 140 S130 155 165 143 S210 129 245 138 S290 147 325 129 S375 119 405 133 S450 146 490 124 S535 111 570 127 S620 143 650 112 S680 108 700 100" fill="none" stroke="#667684" strokeWidth="1.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke"/></svg><div className="chart-x-labels"><span>Oct 15</span><span>Oct 16</span><span>Oct 17</span><span>Oct 18</span><span>Oct 19</span><span>Oct 20</span><span>Oct 21</span></div></div></div></article>

            <article className="panel posture-panel"><div className="panel-heading"><div><h2>Security posture</h2><p>Environment health overview</p></div><button className="icon-button subtle-button" aria-label="More posture options"><Icon name="dots"/></button></div><div className="posture-score"><div className="score-ring"><div className="score-inner"><strong>86</strong><span>/ 100</span></div></div><div className="score-copy"><strong>Strong posture</strong><span>↑ 3 points this month</span></div></div><div className="posture-items"><div className="posture-item"><span className="posture-icon green"><Icon name="check" size={15}/></span><span>Endpoint protection</span><strong>98%</strong></div><div className="posture-item"><span className="posture-icon green"><Icon name="check" size={15}/></span><span>Identity security</span><strong>92%</strong></div><div className="posture-item"><span className="posture-icon amber"><Icon name="incident" size={15}/></span><span>Cloud configuration</span><strong>74%</strong></div><div className="posture-item"><span className="posture-icon green"><Icon name="check" size={15}/></span><span>Network security</span><strong>89%</strong></div></div></article>
          </section>

          <section className="bottom-grid">
            <article className="panel events-panel"><div className="panel-heading"><div><h2>Recent security events</h2><p>Latest activity detected across your environment</p></div><a className="text-link" href="#threat-activity">View all <Icon name="arrow" size={14}/></a></div><div className="table-wrap"><table><thead><tr><th>TIME</th><th>EVENT</th><th>SOURCE</th><th>SEVERITY</th><th></th></tr></thead><tbody>{events.map((event) => <tr key={event.time}><td className="event-time">{event.time}</td><td className="event-title">{event.title}</td><td className="event-source">{event.source}</td><td><span className={`severity ${event.type}`}><i/>{event.severity}</span></td><td><button className="icon-button row-menu" aria-label={`More details for ${event.title}`}><Icon name="dots" size={16}/></button></td></tr>)}</tbody></table></div></article>
            <article className="panel network-panel"><div className="panel-heading"><div><h2>Network overview</h2><p>Connected assets and traffic</p></div><a className="text-link" href="#network">Details <Icon name="arrow" size={14}/></a></div><div className="network-stat"><div className="network-globe"><Icon name="globe" size={24}/></div><div><strong>2,481</strong><span>Active assets</span></div><span className="network-change">+18 today</span></div><div className="network-meter"><span><i/></span><small>98.6% monitored</small></div><div className="network-foot"><span><i className="legend-dot cyan-dot"/> Healthy <strong>2,448</strong></span><span><i className="legend-dot amber-dot"/> At risk <strong>33</strong></span></div></article>
          </section>
          <footer className="page-footer"><span><span className="status-pulse"/> Data refreshed just now</span><span>Sample SOC dashboard · BOSHTAG Security Command</span></footer>
        </div>
      </main>
    </div>
  )
}

export default App
