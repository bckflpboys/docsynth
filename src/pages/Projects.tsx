export default function Projects() {
  const projects = [
    {
      title: 'Echo Commerce',
      category: 'E-Commerce',
      desc: 'A premium, high-conversion headless Shopify storefront built with React and Framer Motion.',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      stack: ['React', 'TypeScript', 'Tailwind']
    },
    {
      title: 'Neural Dashboard',
      category: 'SaaS Platform',
      desc: 'Real-time data visualization interface with custom D3.js charting and a dark glass UI.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      stack: ['Next.js', 'D3.js', 'Node.js']
    },
    {
      title: 'Verdant API',
      category: 'Backend System',
      desc: 'High-performance Go and Node microservices handling thousands of requests for a logistics network.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      stack: ['Node', 'PostgreSQL', 'Redis']
    },
    {
      title: 'Aura Social',
      category: 'Mobile App',
      desc: 'React Native application connecting artists and musicians with real-time chat architecture.',
      image: 'https://images.unsplash.com/photo-1618477388954-7m82f5041a87?auto=format&fit=crop&w=800&q=80',
      stack: ['React Native', 'WebSockets', 'Firebase']
    }
  ];

  return (
    <div className="page-transition" style={{ padding: '40px 5%' }}>
      <div style={{ maxWidth: '800px', marginBottom: '60px' }}>
        <h1 className="heading-xl">Selected Work.</h1>
        <p className="subtitle">
          A showcase of systems, interfaces, and applications I've built. Focusing on performance, scalability, and pixel-perfect design.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '40px'
      }}>
        {projects.map((project, index) => (
          <div key={index} className="glass-card" style={{ padding: '20px', animation: `fadeUp 0.8s ease-out ${0.1 * index}s backwards` }}>
            <div className="image-container">
              <span className="tag">{project.category}</span>
              <img src={project.image} alt={project.title} />
            </div>
            <h3 style={{ fontSize: '1.8rem', marginTop: '20px' }}>{project.title}</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '12px' }}>{project.desc}</p>
            <div className="badge-wrapper">
              {project.stack.map((tech, i) => (
                <span key={i} className="badge">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}