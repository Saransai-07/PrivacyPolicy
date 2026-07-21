import { Link } from 'react-router-dom'
import './Pages.css'

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Sri Chaitanya CRM</h1>
        <p>
          A secure Customer Relationship Management application for internal organizational use.
          Manage customer relationships, track communications, and access call activity through
          integrated telecom services.
        </p>
      </section>

      <section className="content-card">
        <h2>About This Application</h2>
        <p>
          Sri Chaitanya CRM is designed for authorized users within registered organizations.
          The application helps teams manage leads, customer records, and call logs while maintaining
          strict access controls and data security.
        </p>
        <ul>
          <li>JWT-based authentication for secure user sessions</li>
          <li>Role-based access within your organization</li>
          <li>Call data integration via Airtel API</li>
          <li>Secure backend powered by Django</li>
        </ul>
      </section>

      <section className="link-cards">
        <article className="content-card">
          <h2>Privacy Policy</h2>
          <p>Learn how we collect, use, and protect your information.</p>
          <Link to="/privacy-policy" className="text-link">Read Privacy Policy →</Link>
        </article>

        <article className="content-card">
          <h2>Data Deletion</h2>
          <p>Request deletion of your account and associated data.</p>
          <Link to="/deletion" className="text-link">Request Data Deletion →</Link>
        </article>
      </section>
    </div>
  )
}

export default Home
