import React from 'react'
import { getDeploymentMessage, getServiceState } from './status.js'

export default function App() {
  return <main className="shell">
    <header><span className="brand">CLOUD LAB</span><span className="badge">CI/CD PROJECT</span></header>
    <section className="hero"><p className="eyebrow">LIVE APPLICATION</p><h1>Cloud Project<br />Dashboard</h1><p>React frontend built, tested, published to Docker Hub, and deployed by Jenkins.</p></section>
    <section className="cards">
      <article><span className="dot" /><h2>Application health</h2><strong>{getServiceState(true)}</strong><p>Served from a production Nginx container.</p></article>
      <article><span className="dot blue" /><h2>Release status</h2><strong>{getDeploymentMessage('v2')}</strong><p>Change v1 to v2 in a commit to demonstrate automatic deployment.</p></article>
    </section>
    <footer>React · Vitest · Docker · Jenkins</footer>
  </main>
}
