export default function Contact() {
  return (
    <div className="page-transition" style={{ padding: '40px 5%' }}>
      <div style={{ maxWidth: '800px', marginBottom: '60px' }}>
        <h1 className="heading-xl">Let's Connect.</h1>
        <p className="subtitle">
          Have a project in mind or want to collaborate? I'm currently accepting new freelance projects and open to discussing full-time roles.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '60px'
      }}>
        
        {/* Contact Form */}
        <div className="glass-card" style={{ animation: 'fadeUp 0.8s ease-out backwards' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Send a Message</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                style={{
                  width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)', borderRadius: '12px',
                  color: 'white', outline: 'none', fontFamily: 'inherit', fontSize: '1rem'
                }} 
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                style={{
                  width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)', borderRadius: '12px',
                  color: 'white', outline: 'none', fontFamily: 'inherit', fontSize: '1rem'
                }} 
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Message</label>
              <textarea 
                rows={5}
                placeholder="Tell me about your project..."
                style={{
                  width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)', borderRadius: '12px',
                  color: 'white', outline: 'none', fontFamily: 'inherit', fontSize: '1rem',
                  resize: 'vertical'
                }} 
              />
            </div>
            <button type="button" className="btn btn-primary" style={{ marginTop: '10px' }}>
              Send Transmission
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div style={{ animation: 'fadeUp 0.8s ease-out 0.2s backwards' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Direct Connect</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="glass-card" style={{ padding: '24px' }}>
              <h4 style={{ color: 'var(--text-muted)', marginBottom: '8px', fontSize: '0.9rem' }}>EMAIL</h4>
              <a href="mailto:hello@otn.dev" style={{ color: 'var(--emerald-primary)', textDecoration: 'none', fontSize: '1.2rem', fontWeight: 600 }}>
                hello@otn.dev
              </a>
            </div>
            
            <div className="glass-card" style={{ padding: '24px' }}>
              <h4 style={{ color: 'var(--text-muted)', marginBottom: '16px', fontSize: '0.9rem' }}>SOCIALS</h4>
              <div style={{ display: 'flex', gap: '16px' }}>
                {['GitHub', 'Twitter', 'LinkedIn'].map((platform, i) => (
                  <a key={i} href="#" style={{
                    padding: '10px 20px', background: 'var(--emerald-dim)', color: 'var(--text-main)',
                    textDecoration: 'none', borderRadius: '8px', fontSize: '0.9rem', transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'var(--emerald-primary)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'var(--emerald-dim)'}>
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}