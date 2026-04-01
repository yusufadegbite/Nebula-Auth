export default function OrbBackground() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Main large orb */}
      <div style={{
        position: 'absolute', top: '-20%', right: '-10%',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,92,252,0.25) 0%, transparent 70%)',
        animation: 'pulse-glow 4s ease-in-out infinite',
        filter: 'blur(40px)'
      }} />
      {/* Secondary orb */}
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-10%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(252,92,248,0.2) 0%, transparent 70%)',
        animation: 'pulse-glow 5s ease-in-out infinite 1.5s',
        filter: 'blur(50px)'
      }} />
      {/* Accent orb */}
      <div style={{
        position: 'absolute', top: '40%', left: '30%',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(92,248,252,0.1) 0%, transparent 70%)',
        animation: 'pulse-glow 6s ease-in-out infinite 3s',
        filter: 'blur(60px)'
      }} />
      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(120,100,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(120,100,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px'
      }} />
    </div>
  )
}
