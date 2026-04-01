'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FcGoogle } from 'react-icons/fc'
import { FaGithub } from 'react-icons/fa'
import { FiEye, FiEyeOff } from 'react-icons/fi'

export default function LoginPage() {
  const [focused, setFocused] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  return (

    <div className="lg:pr-[46%]" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '1.25rem' }}>



      {/* Form panel */}
      <div style={{ width: '100%', maxWidth: '460px', position: 'relative', zIndex: 2 }}>
        <div className="glass" style={{
          borderRadius: '24px', padding: '1.5rem',
          animation: 'slide-up 0.6s ease forwards',
          boxShadow: '0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)'
        }}>
          <Link href="/signup" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            color: 'rgba(232,228,255,0.4)', fontSize: '0.8rem', textDecoration: 'none',
            marginBottom: '1.5rem', transition: 'color 0.2s'
          }}>← Back to signup</Link>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #7c5cfc, #fc5cf8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem'
              }}>◈</div>
              <span style={{ fontSize: '0.8rem', color: 'rgba(232,228,255,0.4)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Welcome Back</span>
            </div>
            <h2 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, color: '#e8e4ff' }}>Sign into Nebula</h2>
            <p style={{ color: 'rgba(232,228,255,0.45)', fontSize: '0.9rem', marginTop: '0.4rem' }}>Your universe awaits</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ animation: 'slide-up 0.5s ease 0.1s both' }}>
              <label style={{
                display: 'block', fontSize: '0.8rem', fontWeight: 500,
                color: focused === 'email' ? '#a78bfa' : 'rgba(232,228,255,0.6)',
                marginBottom: '0.4rem', transition: 'color 0.2s'
              }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                  color: focused === 'email' ? '#7c5cfc' : 'rgba(232,228,255,0.25)',
                  fontSize: '0.8rem', transition: 'color 0.2s'
                }}>◈</span>
                <input
                  className="input-field"
                  type="email" placeholder="you@example.com"
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '12px', fontSize: '0.9rem' }}
                />
              </div>
            </div>

            <div style={{ animation: 'slide-up 0.5s ease 0.2s both' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label style={{
                  fontSize: '0.8rem', fontWeight: 500,
                  color: focused === 'password' ? '#a78bfa' : 'rgba(232,228,255,0.6)',
                  transition: 'color 0.2s'
                }}>Password</label>
                <a href="#" style={{ fontSize: '0.75rem', color: '#a78bfa', textDecoration: 'none' }}>Forgot password?</a>
              </div>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                  color: focused === 'password' ? '#7c5cfc' : 'rgba(232,228,255,0.25)',
                  fontSize: '0.8rem', transition: 'color 0.2s'
                }}>◆</span>
                <input
                  className="input-field"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Your password"
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused(null)}
                  style={{ width: '100%', padding: '0.75rem 2.5rem 0.75rem 2.5rem', borderRadius: '12px', fontSize: '0.9rem' }}
                />
                <button onClick={() => setShowPassword(!showPassword)} style={{
                  position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'rgba(232,228,255,0.35)', fontSize: '1rem', padding: '4px',
                  display: 'flex', alignItems: 'center'
                }}>
                  {showPassword ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
            </div>

            <label style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', cursor: 'pointer' }} onClick={() => setRemember(!remember)}>
              <div style={{
                width: '18px', height: '18px', borderRadius: '5px',
                border: `1px solid ${remember ? '#7c5cfc' : 'rgba(255,255,255,0.15)'}`,
                background: remember ? 'linear-gradient(135deg, #7c5cfc, #fc5cf8)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s', flexShrink: 0, fontSize: '0.65rem', color: 'white'
              }}>
                {remember ? '✓' : ''}
              </div>
              <span style={{ fontSize: '0.82rem', color: 'rgba(232,228,255,0.5)' }}>Keep me signed in for 30 days</span>
            </label>

            <button className="btn-primary" style={{
              width: '100%', padding: '0.9rem', borderRadius: '12px',
              color: 'white', fontWeight: 700, fontSize: '0.95rem',
              letterSpacing: '0.03em', marginTop: '0.5rem', position: 'relative', zIndex: 1
            }}>
              <span style={{ position: 'relative', zIndex: 1 }}>Sign In →</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '0.25rem 0' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
              <span style={{ fontSize: '0.75rem', color: 'rgba(232,228,255,0.3)' }}>or continue with</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[
                ['Google', <FcGoogle size={18} />],
                ['GitHub', <FaGithub size={18} />],
              ].map(([label, icon]) => (
                <button key={label as string} style={{
                  padding: '0.7rem', borderRadius: '12px', cursor: 'pointer',
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(232,228,255,0.7)', fontSize: '0.85rem', fontWeight: 500,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
                  onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(124,92,252,0.1)'; el.style.borderColor = 'rgba(124,92,252,0.3)' }}
                  onMouseOut={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.04)'; el.style.borderColor = 'rgba(255,255,255,0.08)' }}
                >
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'rgba(232,228,255,0.4)' }}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" style={{ color: '#a78bfa', textDecoration: 'none', fontWeight: 600 }}>Create one →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}