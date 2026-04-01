import Link from 'next/link'

export default function Home() {
  return (
    <main style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:'2rem'}}>
      <h1 className="font-display gradient-text" style={{fontSize:'3rem',fontWeight:800}}>Nebula</h1>
      <div style={{display:'flex',gap:'1rem'}}>
        <Link href="/signup" className="btn-primary" style={{padding:'0.75rem 2rem',borderRadius:'0.75rem',color:'white',textDecoration:'none',fontWeight:600,position:'relative',display:'inline-block'}}>
          Sign Up
        </Link>
        <Link href="/login" className="btn-primary" style={{padding:'0.75rem 2rem',borderRadius:'0.75rem',color:'white',textDecoration:'none',fontWeight:600,position:'relative',display:'inline-block',background:'rgba(255,255,255,0.05)',border:'1px solid rgba(120,100,255,0.3)'}}>
          Login
        </Link>
      </div>
    </main>
  )
}
