import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects — Shalvi Saxena',
}

const projects = [
  {
    title: 'Microservices Re-Architecture @ EXFO',
    category: 'Cloud · Backend',
    year: '2024',
    description:
      'Re-architected AWS Lambda–based services into RESTful microservices, reducing JVM memory consumption by 50%. Implemented autoscaling policies and CI/CD-integrated unit and integration tests, improving scalability and production stability.',
    highlights: ['50% reduction in JVM memory', 'Autoscaling + CI/CD integration', 'Improved production stability'],
    tech: ['Java', 'Spring Boot', 'AWS Lambda', 'PostgreSQL', 'MongoDB'],
    link: null,
  },
  {
    title: 'Real-Time Feedback Ranking System @ OYO',
    category: 'Distributed Systems · Backend',
    year: '2022',
    description:
      'Designed a real-time User Feedback Ranking algorithm with O(1) time complexity via database sharding and partitioning. Deployed via Kubernetes with full CI/CD integration.',
    highlights: ['O(1) time complexity', '70% reduction in microservice latency', '30% infrastructure cost savings'],
    tech: ['Java 8', 'Spring Boot', 'PostgreSQL', 'Apache Kafka', 'Kubernetes'],
    link: null,
  },
  {
    title: 'SageMaker ML Pipeline Orchestration @ Intact',
    category: 'AI / ML · Cloud',
    year: '2023',
    description:
      'Designed and implemented a backend orchestration service to automate AWS SageMaker ML pipeline deployments end-to-end. Optimized ResNet18 model integration, reducing model debugging time by 40% and resource consumption by 50%.',
    highlights: ['End-to-end ML pipeline automation', '40% reduction in debugging time', '50% resource savings'],
    tech: ['Python', 'FastAPI', 'AWS SageMaker', 'PyTorch', 'Docker'],
    link: null,
  },
  {
    title: 'ASL Image Classification',
    category: 'ML Research · Computer Vision',
    year: '2023',
    description:
      'Benchmarked three CNN architectures — ResNet18, MobileNetV3, and ShuffleNetV2 — on ASL image data using precision, accuracy, and F1-score. Achieved 94%+ top-1 accuracy with MobileNetV3, and produced a comparative analysis of pretrained vs. from-scratch training strategies.',
    highlights: ['94%+ top-1 accuracy with MobileNetV3', 'Benchmarked 3 CNN architectures', 'Comparative pretrained vs. scratch analysis'],
    tech: ['Python', 'PyTorch', 'Scikit-learn', 'Matplotlib', 'Jupyter'],
    link: 'https://github.com',
  },
  {
    title: 'Homepage SSR Optimization @ OYO',
    category: 'Full Stack · Performance',
    year: '2019',
    description:
      'Improved homepage load time from 15s to 10s using server-side rendering and lazy loading. Implemented i18n features across the React + Redux frontend and Node.js microservices, enabling multilingual support and SEO-optimized URL routing.',
    highlights: ['15s → 10s load time improvement', 'Multilingual support via i18n', 'SEO-optimized URL routing'],
    tech: ['React', 'Redux', 'Node.js', 'SSR', 'i18n'],
    link: null,
  },
  {
    title: 'Real-Time Customer Service Chatbot @ OYO',
    category: 'Full Stack · Real-Time',
    year: '2019',
    description:
      'Built a real-time customer service chatbot using WebSockets, increasing support responsiveness and reducing average customer wait time significantly.',
    highlights: ['WebSocket-based real-time comms', 'Reduced average customer wait time', 'Integrated with support ticketing'],
    tech: ['Node.js', 'WebSockets', 'React', 'Redis'],
    link: null,
  },
]

export default function Projects() {
  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '80px' }}>

      {/* Header */}
      <div className="fade-up d1" style={{ marginBottom: '48px' }}>
        <p className="section-label">Portfolio</p>
        <h1 className="section-title">Projects</h1>
        <p className="section-desc">
          A selection of engineering work — distributed systems, ML pipelines, and full-stack applications built at scale.
        </p>
      </div>

      {/* Grid */}
      <div
        className="fade-up d2"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
          gap: '16px',
        }}
      >
        {projects.map((p) => (
          <div key={p.title} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Top */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--accent)',
                }}
              >
                {p.category}
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.year}</span>
            </div>

            {/* Title */}
            <h2
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: '1.15rem',
                lineHeight: 1.3,
                marginBottom: '10px',
                color: 'var(--text)',
              }}
            >
              {p.title}
            </h2>

            {/* Description */}
            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
                lineHeight: 1.65,
                marginBottom: '16px',
                flex: 1,
              }}
            >
              {p.description}
            </p>

            {/* Highlights */}
            <ul style={{ paddingLeft: '16px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {p.highlights.map((h) => (
                <li key={h} style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{h}</li>
              ))}
            </ul>

            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: p.link ? '16px' : '0' }}>
              {p.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            {/* Link */}
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.83rem',
                  color: 'var(--accent)',
                  fontWeight: 500,
                  marginTop: '8px',
                }}
              >
                View on GitHub ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
