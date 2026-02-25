import Link from 'next/link'

const interests = [
  {
    emoji: '✍️',
    title: 'Technical Blogging',
    desc: 'I write about system design and software engineering on Medium.',
    link: 'https://medium.com/@shalvi.saxena97',
    linkLabel: 'Read on Medium ↗',
    external: true,
  },
  {
    emoji: '🏗️',
    title: 'System Design',
    desc: 'I enjoy studying large-scale distributed systems — from Nearby Friends to rate limiters.',
    link: '/blogs',
    linkLabel: 'See my articles →',
    external: false,
  },
  {
    emoji: '🧩',
    title: 'LeetCode',
    desc: 'Regularly solving problems to sharpen data structures and algorithm thinking.',
    link: 'https://leetcode.com/u/shalvi_saxena/',
    linkLabel: 'View Profile ↗',
    external: true,
  },
]

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>

      {/* Hero */}
      <div style={{ maxWidth: '640px', marginBottom: '72px' }}>
        <p className="fade-up d1" style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: 300 }}>
          Bonjour 👋
        </p>
        <p className="fade-up d1" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
          My Self
        </p>
        <h1
          className="fade-up d2"
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(2.8rem, 8vw, 5rem)',
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: 'var(--text)',
            marginBottom: '24px',
          }}
        >
          Shalvi Saxena
        </h1>

        <p className="fade-up d3" style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'var(--text-muted)', marginBottom: '14px' }}>
          A Software Developer 🧑‍💻, currently located in Toronto, Canada 🍁.
          I specialize in building scalable backend systems and cloud-native microservices.
        </p>
        <p className="fade-up d3" style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'var(--text-muted)', marginBottom: '32px' }}>
          With 6+ years across Java, Spring Boot, AWS, and Kubernetes — I turn complex
          engineering problems into clean, reliable solutions.
        </p>

        {/* <div className="fade-up d4" style={{ marginBottom: '32px' }}>
          <span className="badge">
            <span className="badge-dot" />
            Open to new opportunities
          </span>
        </div> */}

        <div className="fade-up d5" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/contact" className="btn btn-primary">Contact Me</Link>
          <Link href="/projects" className="btn btn-outline">View Projects</Link>
          <a
              href="https://drive.google.com/file/d/1_Wr7v8TPFghm07P0vWbL3mq4RPMx2DPq/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Resume ↗
            </a>
        </div>
      </div>

      {/* Interests */}
      <div className="fade-up d5">
        <p
          style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '16px',
          }}
        >
          Beyond Work
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '14px',
          }}
        >
          {interests.map((item) => (
            <div
              key={item.title}
              className="card"
              style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              <span style={{ fontSize: '1.4rem' }}>{item.emoji}</span>
              <p style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text)' }}>{item.title}</p>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</p>
              <a
                href={item.link}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--accent)',
                  fontWeight: 500,
                  marginTop: '4px',
                  display: 'inline-block',
                }}
              >
                {item.linkLabel}
              </a>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
