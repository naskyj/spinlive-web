export const metadata = {
  title: 'Pricing - SpinLive Pro',
};

const plans = [
  {
    name: 'Creator Starter',
    price: 'Free',
    description: 'For DJs just getting started',
    color: '#475569',
    features: [
      '1 live stream per month',
      'Basic analytics dashboard',
      '30-day stream archive',
      'Community support',
    ],
  },
  {
    name: 'Creator Pro',
    price: '$9.99',
    period: '/month',
    description: 'For active & growing DJs',
    color: '#7C3AED',
    highlight: true,
    features: [
      'Unlimited live streams',
      'Advanced analytics & insights',
      '1-year stream archive',
      'Monetization: tips & subscriptions',
      'Priority support',
      'Custom channel branding',
    ],
  },
  {
    name: 'Creator Premier',
    price: '$29.99',
    period: '/month',
    description: 'For professional DJs & studios',
    color: '#0891B2',
    features: [
      'Everything in Creator Pro',
      'Multi-track recording',
      'Advanced scheduling tools',
      'Revenue insights & payouts',
      'Exclusive promotion slots',
      'White-label options',
      'Dedicated account manager',
    ],
  },
];

export default function PricingPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: 80, background: '#07090F' }}>
      {/* Header */}
      <div
        style={{
          padding: '70px 24px 60px',
          background: 'linear-gradient(160deg, #0D0B1F 0%, #07090F 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 600,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative' }}>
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
            PRICING
          </div>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 800,
              color: '#f1f5f9',
              letterSpacing: '-0.025em',
              marginBottom: 14,
            }}
          >
            Simple,{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #f0abfc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Transparent
            </span>{' '}
            Pricing
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.05rem' }}>
            No hidden fees. Cancel anytime. Start free.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1024, margin: '0 auto', padding: '64px 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
            alignItems: 'start',
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: plan.highlight ? 'rgba(124,58,237,0.07)' : 'rgba(255,255,255,0.025)',
                border: plan.highlight ? '1px solid rgba(124,58,237,0.4)' : '1px solid rgba(255,255,255,0.07)',
                borderRadius: 18,
                padding: '32px 28px',
                position: 'relative',
                boxShadow: plan.highlight ? '0 0 50px rgba(124,58,237,0.18)' : 'none',
                transform: plan.highlight ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              {plan.highlight && (
                <div
                  style={{
                    position: 'absolute',
                    top: -13,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #7C3AED, #C026D3)',
                    color: 'white',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '4px 16px',
                    borderRadius: 100,
                    letterSpacing: '0.07em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ✦ MOST POPULAR
                </div>
              )}

              <div style={{ marginBottom: 6 }}>
                <span
                  style={{
                    display: 'inline-block',
                    background: `${plan.color}20`,
                    border: `1px solid ${plan.color}40`,
                    color: plan.color,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: 100,
                    marginBottom: 14,
                    letterSpacing: '0.05em',
                  }}
                >
                  {plan.name.toUpperCase()}
                </span>
              </div>

              <p style={{ color: '#64748b', fontSize: '0.825rem', marginBottom: 18 }}>{plan.description}</p>

              <div style={{ marginBottom: 24 }}>
                <span style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '2.5rem', letterSpacing: '-0.02em' }}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span style={{ color: '#475569', fontSize: '0.875rem', marginLeft: 2 }}>{plan.period}</span>
                )}
              </div>

              <button
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: 28,
                  background: plan.highlight ? 'linear-gradient(135deg, #7C3AED, #C026D3)' : 'rgba(255,255,255,0.06)',
                  color: plan.highlight ? 'white' : '#94a3b8',
                  boxShadow: plan.highlight ? '0 0 25px rgba(124,58,237,0.4)' : 'none',
                  transition: 'all 0.2s',
                }}
              >
                {plan.price === 'Free' ? 'Get Started Free' : 'Start Free Trial'}
              </button>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24 }}>
                <p style={{ color: '#475569', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: 14 }}>
                  INCLUDES
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {plan.features.map((f) => (
                    <li key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span
                        style={{
                          color: plan.highlight ? '#a78bfa' : '#475569',
                          fontWeight: 700,
                          flexShrink: 0,
                          fontSize: '0.8rem',
                          marginTop: 1,
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.5 }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Coming soon */}
        <div
          style={{
            marginTop: 40,
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 14,
            padding: '28px 32px',
            textAlign: 'center',
          }}
        >
          <span style={{ color: '#a78bfa', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em' }}>
            COMING SOON
          </span>
          <h3 style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '1.1rem', marginTop: 8, marginBottom: 6 }}>
            Premium Listener Plans
          </h3>
          <p style={{ color: '#475569', fontSize: '0.875rem' }}>
            Ad-free listening, offline playback, exclusive DJ sets, and early access to new features.
          </p>
        </div>
      </div>
    </main>
  );
}
