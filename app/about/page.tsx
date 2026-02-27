import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Me — Shalvi Saxena',
}

const experience = [
  {
    role: 'Software Developer ||',
    company: 'EXFO',
    companyUrl: 'https://www.exfo.com/en/',
    period: 'Apr 2024 – Present',
    location: 'Toronto, ON',
    bullets: [
      'Re-architected AWS Lambda–based services into RESTful microservices, reducing JVM memory consumption by 50%.',
      'Optimized Spring Boot microservices (Java, PostgreSQL, MongoDB) through autoscaling and CI/CD-integrated testing.',
      'Served as SME and advisor to junior developers on microservice architecture best practices.',
    ],
  },
  {
    role: 'AI Backend Developer Intern',
    company: 'Intact',
    companyUrl: 'https://www.intact.ca/en/',
    period: 'Sep 2023 – Dec 2023',
    location: 'Montreal, QC',
    bullets: [
      'Built a backend orchestration service to automate AWS SageMaker ML pipeline deployments end-to-end.',
      'Optimized ResNet18 model integration, reducing debugging time by 40% and resource consumption by 50%.',
    ],
  },
  {
    role: 'Senior Software Developer',
    company: 'OYO Rooms',
    companyUrl: 'https://www.oyorooms.com/',
    period: 'Apr 2020 – Aug 2022',
    location: 'Gurgaon, India',
    bullets: [
      'Led backend team with end-to-end ownership of distributed systems; mentored engineers and acted as SME.',
      'Architected large-scale microservices using Java 8, Spring Boot, PostgreSQL, and Apache Kafka — improving system performance by 40% and reducing infrastructure costs by 55%.',
      'Spearheaded migration of Spring Boot apps from AWS to Kubernetes, standardizing CI/CD pipelines.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'OYO Rooms',
    companyUrl: 'https://www.oyorooms.com/',
    period: 'Apr 2018 – Apr 2020',
    location: 'Gurgaon, India',
    bullets: [
      'Implemented i18n across React + Redux frontend and Node.js microservices, enabling multilingual support and SEO-optimized URL routing.',
      'Improved homepage load time from 15s to 10s using SSR and lazy loading.',
      'Built a real-time customer service chatbot using WebSockets, reducing average customer wait time.',
    ],
  },
]

const education = [
  {
    degree: "Master's of Applied Computer Science",
    school: 'Concordia University',
    schoolUrl: 'https://www.concordia.ca/',
    location: 'Montreal, QC',
    period: 'Sep 2022 – Apr 2024',
    gpa: 'GPA 3.57 / 4.0',
  },
  {
    degree: 'B.E in Computer Science',
    school: 'Chitkara University',
    schoolUrl: 'https://www.chitkara.edu.in/',
    location: 'Punjab, India',
    period: 'Jul 2015 – Jul 2019',
    gpa: 'GPA 9.25 / 10',
  },
]

const skills = {
  'Languages': ['Java (8–17)', 'J2EE', 'Python', 'JavaScript', 'TypeScript'],
  'Frameworks': ['Spring Boot', 'Spring WebFlux', 'Node.js', 'ReactJS', 'Redux'],
  'Databases': ['PostgreSQL', 'MongoDB', 'Redis', 'SQL / NoSQL'],
  'Cloud & DevOps': ['AWS (ECS, EKS, Lambda, RDS, S3)', 'Kubernetes', 'Docker', 'Jenkins', 'CI/CD'],
  'Data & Messaging': ['Apache Kafka', 'Confluent Kafka', 'AWS SageMaker', 'PyTorch', 'Scikit-learn'],
  'Tools': ['Git', 'Jira', 'Grafana', 'SonarQube', 'REST APIs', 'System Design'],
}

export default function About() {
  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '80px' }}>

      {/* Header */}
      <div className="fade-up d1" style={{ marginBottom: '48px' }}>
        <p className="section-label">About Me</p>
        <h1 className="section-title">Background & Experience</h1>
        <p className="section-desc" style={{ maxWidth: 'fit-content' }}>
          I&apos;m a software developer who genuinely enjoys the hard problems — designing systems that handle scale, debugging 
          distributed failures at 2am, and finding the cleaner abstraction hiding inside messy code. Over 6+ years 
          across India and Canada, I&apos;ve worked across the full backend stack: Java microservices, Kafka pipelines, 
          Kubernetes deployments, and ML infrastructure on AWS. I hold a Master&apos;s in Applied Computer Science from 
          Concordia University and am always looking for work that pushes me to think deeper.
        </p>
      </div>

      {/* Experience */}
      <div className="fade-up d2">
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '1.4rem',
            marginBottom: '24px',
            color: 'var(--text)',
          }}
        >
          Work Experience
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {experience.map((job) => (
            <div key={job.role + job.company} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '12px',
                }}
              >
                <div>
                  <p style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text)' }}>
                    {job.role}
                  </p>
                  <p style={{ fontSize: '0.9rem', marginTop: '2px' }}>
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="company-link"
                    >
                      {job.company}
                    </a>
                    {' · '}{job.location}
                  </p>
                </div>
                <span
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                    marginTop: '2px',
                  }}
                >
                  {job.period}
                </span>
              </div>
              <ul style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {job.bullets.map((b, i) => (
                  <li key={i} style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* Education */}
      <div className="fade-up d3">
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '1.4rem',
            marginBottom: '24px',
            color: 'var(--text)',
          }}
        >
          Education
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {education.map((edu) => (
            <div key={edu.school} className="card" style={{ padding: '20px 24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{edu.degree}</p>
                  <p style={{ fontSize: '0.875rem', marginTop: '2px' }}>
                    <a
                      href={edu.schoolUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="company-link"
                    >
                      {edu.school}
                    </a>
                    {' · '}{edu.location}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>{edu.period}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600, marginTop: '2px', display: 'block' }}>{edu.gpa}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* Skills */}
      <div className="fade-up d4">
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '1.4rem',
            marginBottom: '24px',
            color: 'var(--text)',
          }}
        >
          Technical Skills
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="card" style={{ padding: '20px 24px' }}>
              <p
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--accent)',
                  marginBottom: '12px',
                }}
              >
                {category}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {items.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}