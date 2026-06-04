export const metadata = {
  title: 'About SpinLive Pro',
  description: 'Learn about our mission to revolutionize DJ streaming',
};

const problems = [
  { icon: '💸', title: 'DJs lack monetization', desc: "Existing platforms don't give creators control over their revenue or a fair cut." },
  { icon: '🔍', title: 'Discovery is broken', desc: "Algorithms don't surface talented independent DJs — only those who can pay for promotion." },
  { icon: '🌐', title: 'Community is fragmented', desc: 'Music lovers are spread across disconnected platforms with no single home for live DJ culture.' },
];

const team = [
  {
    name: 'Alex Morgan',
    title: 'Co-founder & CEO',
    bio: '10+ years building consumer products at scale. Previously led growth at a top-tier music tech startup. Passionate about empowering independent artists.',
    avatar: 'AM',
    color: '#7C3AED',
  },
  {
    name: 'Jordan Lee',
    title: 'Co-founder',
    bio: 'Full-stack engineer with deep expertise in real-time audio streaming and distributed systems. Formerly at a major cloud infrastructure company.',
    avatar: 'JL',
    color: '#C026D3',
  },
  {
    name: 'Sam Rivera',
    title: 'Co-founder',
    bio: 'Product designer and strategist with a background in music production. Bridges the gap between creator needs and technical execution.',
    avatar: 'SR',
    color: '#0891B2',
  },
];

export default function AboutPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: 80, background: '#07090F' }}>
      {/* Hero */}
      <div
        style={{
          padding: '80px 24px 60px',
          background: 'linear-gradient(160deg, #0D0B1F 0%, #07090F 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 600,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 896, margin: '0 auto', padding: '0 24px', position: 'relative', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(124,58,237,0.12)',
              border: '1px solid rgba(124,58,237,0.3)',
              color: '#a78bfa',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              padding: '6px 16px',
              borderRadius: 100,
              marginBottom: 20,
            }}
          >
            OUR STORY
          </div>
          <h1
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              fontWeight: 800,
              color: '#f1f5f9',
              letterSpacing: '-0.025em',
              marginBottom: 16,
              lineHeight: 1.1,
            }}
          >
            We're Building the{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #f0abfc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Future of DJ Culture
            </span>
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 560, margin: '0 auto' }}>
            SpinLive Pro is democratizing music streaming by empowering DJs to build careers,
            monetize their talent, and connect with global audiences.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 896, margin: '0 auto', padding: '64px 24px' }}>
        {/* Problem section */}
        <section style={{ marginBottom: 64 }}>
          <h2
            style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: '#f1f5f9',
              letterSpacing: '-0.02em',
              marginBottom: 32,
            }}
          >
            The Problems We're Solving
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {problems.map((p) => (
              <div
                key={p.title}
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14,
                  padding: '20px 24px',
                  display: 'flex',
                  gap: 18,
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ fontSize: 24, flexShrink: 0 }}>{p.icon}</span>
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 700, marginBottom: 4 }}>{p.title}</div>
                  <div style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.65 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Vision */}
        <section
          style={{
            background: 'rgba(124,58,237,0.06)',
            border: '1px solid rgba(124,58,237,0.2)',
            borderRadius: 16,
            padding: 36,
            marginBottom: 64,
          }}
        >
          <h2
            style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: '#f1f5f9',
              marginBottom: 16,
            }}
          >
            Our Vision
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.75 }}>
            We envision a world where any DJ, anywhere, can build a sustainable career doing what they love.
            Where passionate music lovers discover talent directly. Where the barrier to entry is talent,
            not connections or luck. That's SpinLive Pro.
          </p>
        </section>

        {/* Team */}
        <section>
          <h2
            style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: '#f1f5f9',
              marginBottom: 28,
            }}
          >
            The Team
          </h2>
          <p style={{ color: '#64748b', marginBottom: 32, fontSize: '0.9rem', lineHeight: 1.65 }}>
            Founded by passionate music and tech enthusiasts. Built with input from DJs and music lovers worldwide.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {team.map((member) => (
              <div
                key={member.name}
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 28,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${member.color}, ${member.color}80)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '1.2rem',
                    marginBottom: 16,
                    boxShadow: `0 0 20px ${member.color}40`,
                  }}
                >
                  {member.avatar}
                </div>
                <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1rem' }}>{member.name}</div>
                <div
                  style={{
                    color: '#a78bfa',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    marginBottom: 10,
                    letterSpacing: '0.03em',
                  }}
                >
                  {member.title}
                </div>
                <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.65 }}>{member.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
