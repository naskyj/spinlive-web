const checkItems = [
  { title: 'Professional Audio', desc: 'Studio-quality streaming up to 320kbps with adaptive bitrate' },
  { title: 'Mobile Control', desc: 'Manage your stream, view stats, and engage fans from your phone' },
  { title: 'Auto Recording', desc: 'Every set saved automatically as on-demand content' },
  { title: 'Smart Scheduling', desc: 'Plan streams weeks ahead and auto-notify your audience' },
];

const analyticsRows = [
  { label: 'Peak Listeners', value: '4,218', change: '+23%', up: true },
  { label: "Today's Revenue", value: '$284', change: '+12%', up: true },
  { label: 'New Followers', value: '312', change: '+41%', up: true },
  { label: 'Stream Quality', value: '99.8%', change: '', up: true },
];

export default function ProductSection() {
  return (
    <section style={{ padding: '100px 0', background: '#07090F' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Left — mock dashboard */}
          <div
            style={{
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 0 60px rgba(124,58,237,0.15)',
            }}
          >
            {/* Dashboard header */}
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: 'rgba(255,255,255,0.02)',
              }}
            >
              <div style={{ display: 'flex', gap: 6 }}>
                {['#ef4444','#f59e0b','#22c55e'].map((c) => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                ))}
              </div>
              <span style={{ color: '#475569', fontSize: '0.78rem', flex: 1, textAlign: 'center' }}>
                SpinLive Pro — Creator Dashboard
              </span>
            </div>

            {/* Dashboard body */}
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>Live Analytics</span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'rgba(239,68,68,0.12)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    color: '#f87171',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: 100,
                  }}
                >
                  <span className="live-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
                  STREAMING
                </div>
              </div>

              {analyticsRows.map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    borderRadius: 10,
                    marginBottom: 8,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <span style={{ color: '#64748b', fontSize: '0.82rem' }}>{row.label}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.9rem' }}>{row.value}</span>
                    {row.change && (
                      <span style={{ color: '#22c55e', fontSize: '0.72rem', fontWeight: 600 }}>{row.change}</span>
                    )}
                  </div>
                </div>
              ))}

              {/* Mini waveform */}
              <div
                style={{
                  marginTop: 20,
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: 3,
                  height: 48,
                  padding: '0 4px',
                }}
              >
                {[20, 35, 28, 45, 32, 50, 38, 44, 30, 48, 35, 42, 25, 40, 33, 46, 28, 50, 36, 44].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: h,
                      borderRadius: 2,
                      background: i < 12
                        ? 'linear-gradient(to top, #7C3AED, #C026D3)'
                        : 'rgba(124,58,237,0.25)',
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ color: '#1e293b', fontSize: '0.68rem' }}>-60m</span>
                <span style={{ color: '#64748b', fontSize: '0.72rem' }}>Listener Activity</span>
                <span style={{ color: '#1e293b', fontSize: '0.68rem' }}>Now</span>
              </div>
            </div>
          </div>

          {/* Right — text content */}
          <div>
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
              PROFESSIONAL TOOLS
            </div>

            <h2
              style={{
                fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                fontWeight: 800,
                color: '#f1f5f9',
                letterSpacing: '-0.02em',
                marginBottom: 16,
                lineHeight: 1.15,
              }}
            >
              Built for Professional DJs,{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #a78bfa, #f0abfc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Not Hobbyists
              </span>
            </h2>

            <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.7, marginBottom: 32 }}>
              Whether you're just starting out or running a full-time streaming career, SpinLive Pro
              gives you the infrastructure to grow.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 36 }}>
              {checkItems.map((item) => (
                <div key={item.title} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'rgba(124,58,237,0.2)',
                      border: '1px solid rgba(124,58,237,0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <span style={{ color: '#a78bfa', fontSize: '0.7rem', fontWeight: 700 }}>✓</span>
                  </div>
                  <div>
                    <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.9rem' }}>{item.title}</div>
                    <div style={{ color: '#64748b', fontSize: '0.82rem', marginTop: 2 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              style={{
                background: 'linear-gradient(135deg, #7C3AED, #C026D3)',
                color: 'white',
                padding: '13px 28px',
                borderRadius: 10,
                fontWeight: 700,
                fontSize: '0.9rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 0 25px rgba(139,92,246,0.4)',
              }}
            >
              See Full Demo →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
