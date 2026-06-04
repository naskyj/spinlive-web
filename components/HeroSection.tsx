const WAVE_DELAYS = [0, 0.15, 0.3, 0.1, 0.45, 0.2, 0.35, 0.05, 0.4, 0.25, 0.1, 0.3, 0.15, 0.5, 0.2];
const WAVE_HEIGHTS = [40, 60, 75, 55, 85, 70, 45, 80, 60, 90, 50, 65, 75, 40, 70];

const stats = [
  { value: '10K+', label: 'Active DJs' },
  { value: '150+', label: 'Countries' },
  { value: '500K+', label: 'Listeners' },
  { value: '$2M+', label: 'Creator Earnings' },
];

export default function HeroSection() {
  return (
    <section
      style={{
        paddingTop: 140,
        paddingBottom: 100,
        background: 'linear-gradient(160deg, #0D0B1F 0%, #07090F 50%, #0A0614 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background orbs */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: 'translate(-50%, 0)',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(192,38,211,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Left content */}
          <div>
            {/* Live badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(239,68,68,0.12)',
                border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: 100,
                padding: '6px 14px',
                marginBottom: 28,
              }}
            >
              <span
                className="live-dot"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#ef4444',
                  display: 'inline-block',
                }}
              />
              <span style={{ color: '#fca5a5', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em' }}>
                LIVE NOW — 2,847 STREAMING
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 24,
                color: '#f1f5f9',
                letterSpacing: '-0.02em',
              }}
            >
              Your Music.{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #a78bfa 0%, #f0abfc 60%, #67e8f9 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Your Audience.
              </span>
              {' '}Your Income.
            </h1>

            <p style={{ fontSize: '1.125rem', color: '#94a3b8', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Stream live to thousands of listeners, build your fanbase, and earn money doing what you love.
              The platform built for creators, not corporations.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}>
              <button
                style={{
                  background: 'linear-gradient(135deg, #7C3AED, #C026D3)',
                  color: 'white',
                  padding: '14px 28px',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 0 30px rgba(139,92,246,0.45)',
                  transition: 'all 0.2s',
                }}
              >
                Start Broadcasting Free
              </button>
              <button
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: '#e2e8f0',
                  padding: '14px 28px',
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  border: '1px solid rgba(255,255,255,0.12)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                ▶ Watch Live Streams
              </button>
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  {i > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        left: -14,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 1,
                        height: 28,
                        background: 'rgba(255,255,255,0.1)',
                      }}
                    />
                  )}
                  <div style={{ position: 'relative' }}>
                    <div
                      style={{
                        fontSize: '1.4rem',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, #a78bfa, #f0abfc)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        lineHeight: 1.1,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — waveform visual */}
          <div className="hidden md:flex" style={{ justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth: 440,
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 20,
                padding: 32,
                boxShadow: '0 0 60px rgba(124,58,237,0.2)',
              }}
            >
              {/* Card header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div>
                  <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.95rem' }}>DJ Nova — Deep House Mix</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: 2 }}>Berlin, Germany</div>
                </div>
                <div
                  style={{
                    background: 'rgba(239,68,68,0.15)',
                    border: '1px solid rgba(239,68,68,0.4)',
                    color: '#f87171',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 100,
                    letterSpacing: '0.08em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <span className="live-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
                  LIVE
                </div>
              </div>

              {/* Waveform bars */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: 4,
                  height: 96,
                  marginBottom: 20,
                }}
              >
                {WAVE_HEIGHTS.map((h, i) => (
                  <div
                    key={i}
                    className="wave-bar"
                    style={{
                      width: 6,
                      height: h,
                      borderRadius: 3,
                      background: `linear-gradient(to top, #7C3AED, #f0abfc)`,
                      animationDelay: `${WAVE_DELAYS[i]}s`,
                    }}
                  />
                ))}
              </div>

              {/* Progress */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 4, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: '38%',
                      height: '100%',
                      background: 'linear-gradient(to right, #7C3AED, #C026D3)',
                      borderRadius: 4,
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                  <span style={{ color: '#64748b', fontSize: '0.72rem' }}>1:23:45</span>
                  <span style={{ color: '#64748b', fontSize: '0.72rem' }}>Live</span>
                </div>
              </div>

              {/* Listener count */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: 10,
                  padding: '10px 14px',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {['#7C3AED','#C026D3','#06B6D4'].map((c, i) => (
                    <div
                      key={i}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: c,
                        border: '2px solid rgba(7,9,15,0.8)',
                        marginLeft: i > 0 ? -8 : 0,
                      }}
                    />
                  ))}
                </div>
                <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                  <strong style={{ color: '#f1f5f9' }}>2,847</strong> listeners
                </span>
                <button
                  style={{
                    background: 'linear-gradient(135deg, #7C3AED, #C026D3)',
                    color: 'white',
                    padding: '6px 14px',
                    borderRadius: 6,
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Follow
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
