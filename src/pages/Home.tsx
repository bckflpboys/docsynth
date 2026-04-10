import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-transition">
      <section className="hero-section">
        <div style={{ maxWidth: '800px', zIndex: 10 }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 16px',
            background: 'var(--emerald-dim)',
            color: 'var(--emerald-primary)',
            borderRadius: '100px',
            fontFamily: 'Outfit',
            fontWeight: 600,
            fontSize: '0.9rem',
            marginBottom: '24px',
            animation: 'fadeUp 1s ease-out backwards'
          }}>
            ✦ Available for new opportunities
          </div>
          <h1 className="heading-xl">Crafting Digital Nature.</h1>
          <p className="subtitle">
            I am a full-stack developer blending complex logic with organic, seamless user interfaces. I build immersive, high-performance web experiences that leave a lasting impact.
          </p>
          <div style={{ display: 'flex', gap: '20px', animation: 'fadeUp 1s ease-out 0.4s backwards' }}>
            <Link to="/projects" className="btn btn-primary">
              View The Forest
              <svg style={{ marginLeft: '8px', width: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Start a Project
            </Link>
          </div>
        </div>
        
        {/* Abstract decorative elements */}
        <div style={{
          position: 'absolute',
          right: '5%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, rgba(2,11,8,0) 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          zIndex: 0
        }}></div>
      </section>

      <section style={{ padding: '0 5%', marginTop: '40px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }}>Featured Expertise</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          {[
            { title: 'Frontend Architecture', desc: 'Building scalable, component-driven UIs using React, Next.js, and TypeScript.' },
            { title: 'Backend Systems', desc: 'Designing robust APIs and microservices with Node.js and scalable databases.' },
            { title: 'Immersive Design', desc: 'Crafting fluid animations and glassmorphism UI blending code and art.' }
          ].map((skill, i) => (
            <div key={i} className="glass-card" style={{ animation: `fadeUp 0.8s ease-out ${0.2 * i}s backwards` }}>
              <div style={{
                width: '50px', height: '50px', background: 'var(--emerald-dim)', borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px',
                color: 'var(--emerald-primary)'
              }}>
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{skill.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}