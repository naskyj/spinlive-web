const testimonials = [
  {
    name: 'Alex Chen',
    role: 'Techno DJ',
    location: 'Berlin, DE',
    avatar: 'AC',
    color: '#7C3AED',
    quote: 'SpinLive Pro completely changed my career trajectory. I went from 0 to 500 dedicated listeners in three months. The analytics alone are worth it.',
    earning: '$1,200/mo',
  },
  {
    name: 'Maria Rodriguez',
    role: 'House Music Producer',
    location: 'NYC, US',
    avatar: 'MR',
    color: '#C026D3',
    quote: "Finally a platform that actually respects creators. I keep 85% of what I earn and my listeners get a premium experience. Game-changing.",
    earning: '$3,400/mo',
    featured: true,
  },
  {
    name: 'James Thompson',
    role: 'Radio Station Owner',
    location: 'London, UK',
    avatar: 'JT',
    color: '#0891B2',
    quote: 'We migrated our entire online broadcast to SpinLive Pro. Stream quality is unmatched and our listener base grew 60% in 6 weeks.',
    earning: '$8,100/mo',
  },
];

export default function TestimonialSection() {
  return (
    <section
      style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, #0B0D18 0%, #07090F 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 300,
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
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
            CREATOR STORIES
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 800,
              color: '#f1f5f9',
              letterSpacing: '-0.02em',
              marginBottom: 12,
            }}
          >
            Loved by Creators{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #f0abfc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Worldwide
            </span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1rem' }}>Real earnings from real DJs on our platform</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
          }}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={{
                background: t.featured ? 'rgba(124,58,237,0.08)' : 'rgba(255,255,255,0.025)',
                border: t.featured ? '1px solid rgba(124,58,237,0.35)' : '1px solid rgba(255,255,255,0.07)',
                borderRadius: 18,
                padding: 28,
                position: 'relative',
                boxShadow: t.featured ? '0 0 40px rgba(124,58,237,0.15)' : 'none',
              }}
            >
              {t.featured && (
                <div
                  style={{
                    position: 'absolute',
                    top: -12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #7C3AED, #C026D3)',
                    color: 'white',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '4px 14px',
                    borderRadius: 100,
                    letterSpacing: '0.06em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ⭐ TOP CREATOR
                </div>
              )}

              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: '#FBBF24', fontSize: '0.85rem' }}>★</span>
                ))}
              </div>

              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 24, fontStyle: 'italic' }}>
                "{t.quote}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}99)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.875rem' }}>{t.name}</div>
                    <div style={{ color: '#475569', fontSize: '0.75rem' }}>{t.role} · {t.location}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div
                    style={{
                      color: '#22c55e',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                    }}
                  >
                    {t.earning}
                  </div>
                  <div style={{ color: '#374151', fontSize: '0.68rem' }}>avg. earnings</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
