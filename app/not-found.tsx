import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          background: '#0A0A0B',
          color: '#F5F5F7',
          fontFamily: 'system-ui, sans-serif',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <p style={{ letterSpacing: '0.2em', color: '#E5FF3D' }}>404</p>
        <h1 style={{ fontSize: '2.5rem', margin: '1rem 0' }}>
          Page not found.
        </h1>
        <Link href="/ko" style={{ color: '#E5FF3D' }}>
          Back to home →
        </Link>
      </body>
    </html>
  );
}
