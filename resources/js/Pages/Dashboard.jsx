import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Check, ChevronDown,
  CircleHelp, Command, FileText, FolderKanban, LayoutDashboard,
  MoreHorizontal, Plus, Search, Settings2, ShieldCheck, Sparkles,
  Users, Zap, Menu, X
} from 'lucide-react';

const nav = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Projects', icon: FolderKanban },
  { label: 'Knowledge', icon: FileText },
  { label: 'Team', icon: Users },
];
const tools = [
  { label: 'Activity', icon: Activity },
  { label: 'Settings', icon: Settings2 },
];

export default function Dashboard({ workspace = 'Personal workspace', stats = [], projects = [] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [period, setPeriod] = useState('Last 30 days');

  return (
    <>
      <Head title="Overview" />
      <div className="app-shell">
        {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
        <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
          <div className="brand">
            <div className="brand-mark"><Command size={17} strokeWidth={2.3}/></div>
            <span>Aether<span className="brand-light">OS</span></span>
            <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={17}/></button>
          </div>
          <button className="workspace-switch">
            <div className="workspace-avatar">A</div>
            <span className="workspace-copy"><strong>{workspace}</strong><small>Free workspace</small></span>
            <ChevronDown size={15} className="muted"/>
          </button>
          <div className="nav-label">WORKSPACE</div>
          <nav className="nav-list">
            {nav.map(({ label, icon: Icon, active }) => (
              <a href="#" key={label} className={`nav-item ${active ? 'active' : ''}`} onClick={e => e.preventDefault()}>
                <Icon size={17}/><span>{label}</span>{label === 'Projects' && <span className="nav-count">8</span>}
              </a>
            ))}
          </nav>
          <div className="nav-label tools-label">PREFERENCES</div>
          <nav className="nav-list">
            {tools.map(({ label, icon: Icon }) => <a href="#" key={label} className="nav-item" onClick={e => e.preventDefault()}><Icon size={17}/><span>{label}</span></a>)}
          </nav>
          <div className="sidebar-bottom">
            <div className="plan-card"><div className="plan-icon"><Zap size={15}/></div><strong>Make space for more</strong><p>Your workspace is just getting started.</p><button>Explore workspace plans <ArrowUpRight size={13}/></button></div>
            <button className="profile-row"><div className="profile-avatar">MN</div><span><strong>Mahmud Nil</strong><small>Workspace owner</small></span><MoreHorizontal size={17} className="muted"/></button>
          </div>
        </aside>

        <main className="main-area">
          <header className="topbar">
            <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={19}/></button><span className="breadcrumb-muted">Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div>
            <div className="topbar-actions"><button className="search-trigger"><Search size={15}/><span>Search anything</span><kbd>⌘ K</kbd></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={17}/><i/></button><div className="topbar-divider"/><div className="mini-avatar">MN</div></div>
          </header>

          <div className="page-content">
            <section className="welcome-row">
              <div><div className="eyebrow"><span className="eyebrow-dot"/> MONDAY, DECEMBER 28, 2026</div><h1>Good evening, Mahmud<span className="wave">.</span></h1><p className="page-subtitle">Here's what's happening across your workspace today.</p></div>
              <button className="primary-button"><Plus size={16}/> New project</button>
            </section>

            <section className="stats-grid">
              {stats.map((stat, i) => (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-top"><span>{stat.label}</span><span className="stat-icon">{[<FolderKanban size={16}/>, <Activity size={16}/>, <Check size={16}/>, <Users size={16}/>][i]}</span></div>
                  <div className="stat-value">{stat.value}</div><div className="stat-foot"><span className="stat-change">{stat.change}</span></div>
                </article>
              ))}
            </section>

            <section className="content-grid">
              <div className="panel projects-panel">
                <div className="panel-header"><div><h2>Recent projects</h2><p>Your team's latest work</p></div><button className="text-button">View all <ArrowUpRight size={14}/></button></div>
                <div className="project-table">
                  <div className="table-head"><span>PROJECT</span><span>PROGRESS</span><span>STATUS</span><span>DUE DATE</span></div>
                  {projects.map((project, i) => <div className="project-row" key={project.name}><div className="project-name-cell"><div className={`project-symbol symbol-${i}`}>{project.name.slice(0,1)}</div><div><strong>{project.name}</strong><small>{project.category}</small></div></div><div className="progress-cell"><div className="progress-track"><div className="progress-fill" style={{width: `${project.progress}%`}}/></div><small>{project.progress}%</small></div><div><span className={`status-pill ${project.status.toLowerCase().replace(' ', '-')}`}><i/>{project.status}</span></div><span className="due-date">{project.due}</span></div>)}
                </div>
              </div>
              <div className="right-column">
                <section className="panel focus-panel"><div className="panel-header"><div><h2>Focus today</h2><p>A little progress goes a long way.</p></div><MoreHorizontal size={18} className="muted"/></div><div className="focus-score"><div className="score-ring"><span>72<small>%</small></span></div><div><strong>You're on track</strong><p>You've completed 5 of 7 daily priorities.</p></div></div><div className="focus-divider"/><div className="focus-task"><span className="task-check"><Check size={12}/></span><span>Review project milestones</span><span className="task-time">Done</span></div><div className="focus-task"><span className="task-check"><Check size={12}/></span><span>Update workspace notes</span><span className="task-time">Done</span></div><div className="focus-task"><span className="task-empty"/><span>Prepare weekly summary</span><span className="task-time">4:00 PM</span></div></section>
                <section className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17}/></div><h3>A calmer way to work.</h3><p>Keep your projects, notes and people connected in one thoughtful workspace.</p><button>Explore AetherOS <ArrowUpRight size={14}/></button><div className="upgrade-orbit orbit-one"/><div className="upgrade-orbit orbit-two"/></section>
              </div>
            </section>
            <footer className="footer"><span>© 2026 AetherOS</span><span><ShieldCheck size={13}/> Built for focused work</span><a href="#" onClick={e => e.preventDefault()}>Help center <CircleHelp size={13}/></a></footer>
          </div>
        </main>
      </div>
    </>
  );
}