import { NavLink, Outlet } from 'react-router-dom'
import './Layout.css'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/deletion', label: 'Data Deletion' },
]


function Layout() {
  return (
    <div className="site">
      <header className="site-header">
        <div className="site-header-top">
          <NavLink to="/" className="site-brand">
            <img
              src="/icon.png"
              alt="Sri Chaitanya Educational Institutions"
              className="brand-logo"
            />
            <div className="brand-text">
              <span className="brand-title">Sri Chaitanya</span>
              <span className="brand-subtitle">Educational Institutions</span>
            </div>
            <nav className="site-nav">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `site-nav-link${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

          </NavLink>


        </div>


      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          {/* <section>
            <h3>Quick Links</h3>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Courses</h3>
            <ul>
              {courses.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                </li>
              ))}
            </ul>
          </section> */}

          {/* <section>
            <h3>Institutes</h3>
            <ul>
              {institutes.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                </li>
              ))}
            </ul>
          </section> */}

          <div className="social-links">
            <span className="social-label">Connect With Us:</span>
            <a href="https://www.facebook.com/srichaitanya" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h2.5l.5-3H13v-2c0-.6.4-1 1-1z" fill="currentColor" /></svg>
            </a>
            <a href="https://www.instagram.com/srichaitanya" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.5A4.5 4.5 0 1 1 7.5 13 4.5 4.5 0 0 1 12 8.5zm0 2A2.5 2.5 0 1 0 14.5 13 2.5 2.5 0 0 0 12 10.5zm5.25-3.75a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" fill="currentColor" /></svg>
            </a>
            <a href="https://www.youtube.com/srichaitanya" target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C17.8 5 12 5 12 5s-5.8 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 9.2 2 12 2 12s0 2.8.4 4.8a2.5 2.5 0 0 0 1.8 1.8C6.2 19 12 19 12 19s5.8 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-2 .4-4.8.4-4.8s0-2.8-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" fill="currentColor" /></svg>
            </a>
          </div>

          <section>
            <h3>Contact Details</h3>
            <ul className="contact-list">
              <li>
                <span className="contact-icon" aria-hidden="true">📞</span>
                <div>
                  <a>040-66 06 06 06</a>
                  <p>Timing: 9:30 AM to 6:30 PM (Mon-Sat)</p>
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">📍</span>
                <address>
                  Plot # 304, Kasetty Heights,<br />
                  Sri Ayyappa Society, Madhapur,<br />
                  Hyderabad - 500081,<br />
                  Telangana, INDIA.
                </address>
              </li>
            </ul>
          </section>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Sri Chaitanya CRM. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
