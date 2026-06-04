export default function CTASection() {
  return (
    <section
      style={{
        padding: '100px 0',
        background: '#07090F',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.18) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative' }}>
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
            marginBottom: 24,
          }}
        >
          GET STARTED TODAY
        </div>

        <h2
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            color: '#f1f5f9',
            letterSpacing: '-0.02em',
            marginBottom: 16,
            lineHeight: 1.15,
          }}
        >
          Ready to Turn Your Passion{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #a78bfa 0%, #f0abfc 50%, #67e8f9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Into Income?
          </span>
        </h2>

        <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: 40 }}>
          Join 10,000+ DJs already building their audience and earning on SpinLive Pro.
          Start free — no credit card required.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
          <button
            style={{
              background: 'linear-gradient(135deg, #7C3AED, #C026D3)',
              color: 'white',
              padding: '15px 32px',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: '1rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0 40px rgba(139,92,246,0.5)',
              transition: 'all 0.2s',
            }}
          >
            Sign Up Free →
          </button>
          <button
            style={{
              background: 'rgba(255,255,255,0.04)',
              color: '#e2e8f0',
              padding: '15px 32px',
              borderRadius: 12,
              fontWeight: 600,
              fontSize: '1rem',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Schedule a Demo
          </button>
        </div>

        <p style={{ color: '#334155', fontSize: '0.82rem' }}>
          Free plan forever · No credit card · Cancel anytime
        </p>
      </div>
    </section>
  );
}
