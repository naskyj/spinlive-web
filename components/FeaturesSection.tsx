const features = [
  {
    icon: '🎙️',
    color: '#7C3AED',
    glow: 'rgba(124,58,237,0.3)',
    title: 'Multi-Platform Streaming',
    description: 'Stream from desktop, web, or mobile. Broadcast to iOS, Android, and web simultaneously with one click.',
  },
  {
    icon: '💰',
    color: '#059669',
    glow: 'rgba(5,150,105,0.3)',
    title: 'Built-in Monetization',
    description: 'Accept tips, subscriptions, and donations. Keep 85% of your earnings — the best split in the industry.',
  },
  {
    icon: '🌍',
    color: '#0891B2',
    glow: 'rgba(8,145,178,0.3)',
    title: 'Global CDN Delivery',
    description: 'Broadcast to 150+ countries with sub-second latency. Your music, everywhere, without buffering.',
  },
  {
    icon: '📊',
    color: '#D97706',
    glow: 'rgba(217,119,6,0.3)',
    title: 'Advanced Analytics',
    description: 'Track listeners, peak hours, revenue, and audience growth in real time. Data-driven decisions made easy.',
  },
  {
    icon: '🤖',
    color: '#C026D3',
    glow: 'rgba(192,38,211,0.3)',
    title: 'AI Discovery Engine',
    description: 'Our smart algorithm surfaces your music to fans who will love it — not just who paid the most.',
  },
  {
    icon: '👥',
    color: '#DC2626',
    glow: 'rgba(220,38,38,0.3)',
    title: 'Live Community Chat',
    description: 'Real-time reactions, shoutouts, and tipping. Build a loyal community that comes back every set.',
  },
];

export default function FeaturesSection() {
  return (
    <section
      style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, #07090F 0%, #0B0D18 100%)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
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
            FEATURES
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 800,
              color: '#f1f5f9',
              letterSpacing: '-0.02em',
              marginBottom: 16,
            }}
          >
            Everything You Need to{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #f0abfc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Succeed
            </span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto' }}>
            Professional tools built for DJs, by people who understand the music industry.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="card-glass"
              style={{
                borderRadius: 16,
                padding: 28,
                transition: 'all 0.25s',
                cursor: 'default',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: `${f.color}20`,
                  border: `1px solid ${f.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  marginBottom: 18,
                  boxShadow: `0 0 20px ${f.glow}`,
                }}
              >
                {f.icon}
              </div>
              <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1rem', marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.65 }}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
