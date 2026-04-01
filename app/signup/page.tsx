'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FcGoogle } from 'react-icons/fc'
import { FaGithub, FaEye, FaEyeSlash } from 'react-icons/fa'
import OrbBackground from '@/components/OrbBackground'
import ParticleField from '@/components/ParticleField'

export default function SignupPage() {
  const [focused, setFocused] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' })
  const [step, setStep] = useState(0)

  // 👁 visibility state
  const [show, setShow] = useState<{ [key: string]: boolean }>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(p => ({ ...p, [e.target.name]: e.target.value }))
  }

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', icon: '✦' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', icon: '◈' },
    { name: 'password', label: 'Password', type: 'password', placeholder: '8+ characters', icon: '◆' },
    { name: 'confirm', label: 'Confirm Password', type: 'password', placeholder: 'Match your password', icon: '◇' },
  ]

  return (
    <div className="lg:pl-[50%]" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '1.5rem' }}>
      <OrbBackground />
      <ParticleField />

      <div style={{ width: '100%', maxWidth: '480px', position: 'relative', zIndex: 2 }}>

        <div className="flex lg:hidden" style={{ flexDirection: 'column', alignItems: 'center', marginBottom: '1.5rem', gap: '0.5rem' }}>
          <div style={{
            width: '52px', height: '52px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #7c5cfc, #fc5cf8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.4rem', boxShadow: '0 10px 30px rgba(124,92,252,0.4)'
          }}>✦</div>
          <span className="font-display gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800 }}>Nebula</span>
        </div>

        <div className="glass" style={{
          borderRadius: '24px', padding: '1.75rem',
          animation: 'slide-up 0.6s ease forwards',
          boxShadow: '0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)'
        }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #7c5cfc, #fc5cf8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem'
              }}>✦</div>
              <span style={{ fontSize: '0.75rem', color: 'rgba(232,228,255,0.4)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Create Account</span>
            </div>
            <h2 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: '#e8e4ff' }}>Start your journey</h2>
            <p style={{ color: 'rgba(232,228,255,0.45)', fontSize: '0.875rem', marginTop: '0.3rem' }}>
              Join thousands of creators already on Nebula
            </p>
          </div>

          <div style={{ display: 'flex', gap: '6px', marginBottom: '1.25rem' }}>
            {fields.map((_, i) => (
              <div key={i} style={{
                height: '3px', flex: 1, borderRadius: '2px',
                background: i <= step ? 'linear-gradient(90deg, #7c5cfc, #fc5cf8)' : 'rgba(255,255,255,0.08)',
                transition: 'all 0.4s ease'
              }} />
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {fields.map((field, i) => (
              <div key={field.name} style={{ animation: `slide-up 0.5s ease ${i * 0.1}s both` }}>
                <label style={{
                  display: 'block', fontSize: '0.78rem', fontWeight: 500,
                  color: focused === field.name ? '#a78bfa' : 'rgba(232,228,255,0.6)',
                  marginBottom: '0.35rem', transition: 'color 0.2s'
                }}>
                  {field.label}
                </label>

                <div style={{ position: 'relative' }}>
                  <span style={{
                    position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                    color: focused === field.name ? '#7c5cfc' : 'rgba(232,228,255,0.25)',
                    fontSize: '0.8rem', zIndex: 1
                  }}>
                    {field.icon}
                  </span>

                  <input
                    className="input-field"
                    type={
                      field.type === 'password'
                        ? show[field.name]
                          ? 'text'
                          : 'password'
                        : field.type
                    }
                    name={field.name}
                    value={formData[field.name as keyof typeof formData]}
                    placeholder={field.placeholder}
                    onChange={e => { handleChange(e); if (i > step) setStep(i) }}
                    onFocus={() => setFocused(field.name)}
                    onBlur={() => setFocused(null)}
                    style={{
                      width: '100%',
                      padding: field.type === 'password'
                        ? '0.7rem 2.5rem 0.7rem 2.5rem'
                        : '0.7rem 0.75rem 0.7rem 2.5rem',
                      borderRadius: '12px',
                      fontSize: '0.9rem'
                    }}
                  />

                  {/* 👁 Eye toggle */}
                  {field.type === 'password' && (
                    <button
                      type="button"
                      onClick={() =>
                        setShow(prev => ({
                          ...prev,
                          [field.name]: !prev[field.name],
                        }))
                      }
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'rgba(232,228,255,0.35)',
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      {show[field.name] ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <label style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', cursor: 'pointer', marginTop: '0.1rem' }}>
              <input type="checkbox" style={{ marginTop: '2px', accentColor: '#7c5cfc' }} />
              <span style={{ fontSize: '0.78rem', color: 'rgba(232,228,255,0.4)', lineHeight: 1.5 }}>
                I agree to the <a href="#" style={{ color: '#a78bfa', textDecoration: 'none' }}>Terms of Service</a> and <a href="#" style={{ color: '#a78bfa', textDecoration: 'none' }}>Privacy Policy</a>
              </span>
            </label>

            <button className="btn-primary" style={{
              width: '100%', padding: '0.85rem', borderRadius: '12px',
              color: 'white', fontWeight: 700, fontSize: '0.95rem',
              letterSpacing: '0.03em', marginTop: '0.25rem', position: 'relative', zIndex: 1
            }}>
              <span style={{ position: 'relative', zIndex: 1 }}>Create Account →</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
              <span style={{ fontSize: '0.72rem', color: 'rgba(232,228,255,0.3)' }}>or continue with</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[
                ['Google', <FcGoogle size={18} />],
                ['GitHub', <FaGithub size={18} />],
              ].map(([label, icon]) => (
                <button key={label as string} style={{
                  padding: '0.65rem', borderRadius: '12px', cursor: 'pointer',
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(232,228,255,0.7)', fontSize: '0.85rem', fontWeight: 500,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                }}>
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.85rem', color: 'rgba(232,228,255,0.4)' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: '#a78bfa', textDecoration: 'none', fontWeight: 600 }}>Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}