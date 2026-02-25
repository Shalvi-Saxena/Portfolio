'use client'
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'var(--white)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.9rem',
    color: 'var(--text)',
    outline: 'none',
    transition: 'border-color 0.15s',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: 500,
    color: 'var(--text)',
    marginBottom: '6px',
  }

  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '80px' }}>

      {/* Header */}
      <div className="fade-up d1" style={{ marginBottom: '48px' }}>
        <p className="section-label">Get in Touch</p>
        <h1 className="section-title">Contact Me</h1>
        <p className="section-desc">
          Whether you have a project in mind, a job opportunity, or just want to say hello — I&apos;d love to hear from you.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: '40px',
          alignItems: 'start',
        }}
      >
        {/* Left: contact links */}
        <div className="fade-up d2" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            {
              icon: '✉️',
              label: 'Email',
              value: 'shalvi.saxena97@live.com',
              href: 'mailto:shalvi.saxena97@live.com',
            },
            {
              icon: '📞',
              label: 'Phone',
              value: '+1 514 386 8691',
              href: 'tel:+15143868691',
            },
            {
              icon: '💼',
              label: 'LinkedIn',
              value: 'linkedin.com/in/shalvi-saxena',
              href: 'https://linkedin.com',
            },
            {
              icon: '🐙',
              label: 'GitHub',
              value: 'github.com/shalvi-saxena',
              href: 'https://github.com',
            },
            {
              icon: '🧩',
              label: 'LeetCode',
              value: 'shalvi_saxena',
              href: 'https://leetcode.com/u/shalvi_saxena/',
            },
            {
              icon: '📍',
              label: 'Location',
              value: 'Toronto, ON, Canada',
              href: null,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="card"
              style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}
            >
              <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
              <div>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '2px', fontWeight: 500 }}>
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.875rem', color: 'var(--accent)', fontWeight: 500 }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p style={{ fontSize: '0.875rem', color: 'var(--text)' }}>{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right: form */}
        <div className="fade-up d3">
          {sent ? (
            <div
              className="card"
              style={{ textAlign: 'center', padding: '48px 32px' }}
            >
              <p style={{ fontSize: '2rem', marginBottom: '12px' }}>🎉</p>
              <h2
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: '1.5rem',
                  marginBottom: '8px',
                }}
              >
                Message Sent!
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Thanks for reaching out — I&apos;ll get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = 'var(--accent)')}
                  onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = 'var(--border)')}
                />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = 'var(--accent)')}
                  onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = 'var(--border)')}
                />
              </div>
              <div>
                <label style={labelStyle}>Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="What's on your mind?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = 'var(--accent)')}
                  onBlur={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = 'var(--border)')}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
