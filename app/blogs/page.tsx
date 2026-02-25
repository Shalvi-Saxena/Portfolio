import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blogs — Shalvi Saxena',
}

const posts = [
  {
    title: 'Nearby Friends',
    subtitle: 'System Design',
    desc: 'A deep-dive into the system design for an app that notifies users when their friends are nearby — covering geolocation, pub/sub messaging, privacy trade-offs, and scalability at millions of users.',
    tags: ['System Design', 'Geolocation', 'Pub/Sub', 'Scalability'],
    date: 'Feb 2025',
    readTime: '8 min read',
    href: 'https://medium.com/@shalvi.saxena97/nearby-friends-3f6441136fd8',
    pinned: true,
  },
]

const topics = [
  { emoji: '🏗️', label: 'System Design', desc: 'HLD/LLD walkthroughs of real-world systems' },
  { emoji: '☁️', label: 'Cloud & AWS', desc: 'Lessons from running services in production' },
  { emoji: '⚙️', label: 'Microservices', desc: 'Architecture patterns and pitfalls' },
  { emoji: '🗄️', label: 'Databases', desc: 'Sharding, replication, and query optimization' },
]

export default function Blogs() {
  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '80px' }}>

      {/* Header */}
      <div className="fade-up d1" style={{ marginBottom: '48px' }}>
        <p className="section-label">Writing</p>
        <h1 className="section-title">Blogs</h1>
        <p className="section-desc">
          I write about system design, backend engineering, and software architecture on Medium.
          Topics I care about: distributed systems, cloud infrastructure, and making complex ideas simple.
        </p>
        <a
          href="https://medium.com/@shalvi.saxena97"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
          style={{ marginTop: '20px', display: 'inline-flex' }}
        >
          Follow on Medium ↗
        </a>
      </div>

      {/* Topics I write about */}
      <div className="fade-up d2" style={{ marginBottom: '48px' }}>
        <p
          style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '14px',
          }}
        >
          Topics I write about
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
          {topics.map((t) => (
            <div
              key={t.label}
              className="card"
              style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '6px' }}
            >
              <span style={{ fontSize: '1.3rem' }}>{t.emoji}</span>
              <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)' }}>{t.label}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" style={{ margin: '0 0 40px' }} />

      {/* Articles */}
      <div className="fade-up d3">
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
          Articles
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <div
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  cursor: 'pointer',
                  borderColor: post.pinned ? 'var(--accent)' : 'var(--border)',
                  borderLeftWidth: post.pinned ? '3px' : '1px',
                }}
              >
                {/* Top row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--accent)',
                      }}
                    >
                      {post.subtitle}
                    </span>
                    {post.pinned && (
                      <span
                        style={{
                          fontSize: '0.68rem',
                          background: 'var(--accent-light)',
                          color: 'var(--accent)',
                          padding: '2px 8px',
                          borderRadius: '100px',
                          fontWeight: 500,
                        }}
                      >
                        📌 Pinned
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {post.date} · {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h2
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: '1.3rem',
                    color: 'var(--text)',
                    lineHeight: 1.3,
                  }}
                >
                  {post.title} ↗
                </h2>

                {/* Desc */}
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                  {post.desc}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                  {post.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* More coming soon */}
        <div
          className="card"
          style={{
            marginTop: '14px',
            padding: '20px 24px',
            textAlign: 'center',
            background: 'var(--bg2)',
            border: '1px dashed var(--border)',
            boxShadow: 'none',
          }}
        >
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            More articles coming soon. Follow on{' '}
            <a
              href="https://medium.com/@shalvi.saxena97"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent)', fontWeight: 500 }}
            >
              Medium
            </a>{' '}
            to stay updated.
          </p>
        </div>
      </div>
    </div>
  )
}
