'use client';

import Link from 'next/link';

const footerLinks = {
  Product: [
    { label: 'Features', href: '#' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Security', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  Community: [
    { label: 'Twitter / X', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Discord', href: '#' },
    { label: 'TikTok', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: '#030507',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '64px 0 32px',
      }}
    >
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 40,
            marginBottom: 56,
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #7C3AED, #C026D3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                }}
              >
                ♫
              </div>
              <span
                style={{
                  fontWeight: 800,
                  fontSize: '1rem',
                  background: 'linear-gradient(135deg, #a78bfa, #f0abfc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                SpinLive Pro
              </span>
            </div>
            <p style={{ color: '#374151', fontSize: '0.825rem', lineHeight: 1.65, maxWidth: 200 }}>
              The platform for DJs to broadcast, earn, and build a global audience.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4
                style={{
                  color: '#e2e8f0',
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  letterSpacing: '0.06em',
                  marginBottom: 16,
                  textTransform: 'uppercase',
                }}
              >
                {section}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{ color: '#4B5563', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.15s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#94a3b8')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#4B5563')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            paddingTop: 28,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <p style={{ color: '#1F2937', fontSize: '0.8rem' }}>
            © 2025 SpinLive Pro. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((label) => (
              <Link
                key={label}
                href="#"
                style={{ color: '#1F2937', fontSize: '0.78rem', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#64748b')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#1F2937')}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
