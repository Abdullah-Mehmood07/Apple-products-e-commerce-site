import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const inputCls = "w-full bg-transparent px-4 py-3 text-white/80 text-sm tracking-wide placeholder:text-white/20 outline-none border border-white/10 focus:border-white/30 transition-colors duration-200"

export default function AccountSettingsPage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({ name: '', email: '' })
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [profileMsg, setProfileMsg] = useState('')
  const [passwordMsg, setPasswordMsg] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (user) setProfile({ name: user.name ?? '', email: user.email ?? '' })
  }, [user])

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setProfileMsg('')
    try {
      const token = JSON.parse(localStorage.getItem('noir-auth') ?? '{}').token
      const res = await fetch('/api/auth/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: profile.name }),
      })
      if (res.ok) {
        setProfileMsg('Profile updated.')
      } else {
        const d = await res.json()
        setProfileMsg(d.error ?? 'Update failed.')
      }
    } catch {
      setProfileMsg('Could not connect. Try again.')
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordSave = async (e) => {
    e.preventDefault()
    if (passwords.next !== passwords.confirm) {
      setPasswordMsg('New passwords do not match.')
      return
    }
    setSaving(true)
    setPasswordMsg('')
    try {
      const token = JSON.parse(localStorage.getItem('noir-auth') ?? '{}').token
      const res = await fetch('/api/auth/password', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ currentPassword: passwords.current, newPassword: passwords.next }),
      })
      if (res.ok) {
        setPasswordMsg('Password changed.')
        setPasswords({ current: '', next: '', confirm: '' })
      } else {
        const d = await res.json()
        setPasswordMsg(d.error ?? 'Change failed.')
      }
    } catch {
      setPasswordMsg('Could not connect. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">Account // Settings</p>
        <h1 className="text-white font-thin text-[clamp(2rem,5vw,4rem)] leading-none tracking-[0.1em] uppercase">
          Account Settings
        </h1>
      </div>

      <div className="px-8 md:px-16 py-12 grid md:grid-cols-2 gap-12 max-w-3xl">

        {/* Profile */}
        <div>
          <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-6">Profile</p>
          <form onSubmit={handleProfileSave} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Name</label>
              <input
                className={inputCls}
                value={profile.name}
                onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                placeholder="Your name"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Email</label>
              <input
                className={inputCls + ' opacity-50 cursor-not-allowed'}
                value={profile.email}
                readOnly
                placeholder="your@email.com"
              />
              <span className="text-white/15 text-[10px] tracking-wide">Email cannot be changed here.</span>
            </div>
            {profileMsg && <p className="text-white/40 text-xs">{profileMsg}</p>}
            <button
              type="submit"
              disabled={saving}
              className="py-3 border border-white/15 hover:border-white/40 text-white/40 hover:text-white/80 text-xs tracking-[0.35em] uppercase transition-all duration-300 disabled:opacity-40"
            >
              Save Profile
            </button>
          </form>
        </div>

        {/* Password */}
        <div>
          <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-6">Change Password</p>
          <form onSubmit={handlePasswordSave} className="flex flex-col gap-4">
            {[
              { label: 'Current Password', key: 'current' },
              { label: 'New Password',     key: 'next' },
              { label: 'Confirm New',      key: 'confirm' },
            ].map(f => (
              <div key={f.key} className="flex flex-col gap-1.5">
                <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">{f.label}</label>
                <input
                  type="password"
                  className={inputCls}
                  value={passwords[f.key]}
                  onChange={e => setPasswords(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder="••••••••"
                  required
                />
              </div>
            ))}
            {passwordMsg && <p className="text-white/40 text-xs">{passwordMsg}</p>}
            <button
              type="submit"
              disabled={saving}
              className="py-3 border border-white/15 hover:border-white/40 text-white/40 hover:text-white/80 text-xs tracking-[0.35em] uppercase transition-all duration-300 disabled:opacity-40"
            >
              Change Password
            </button>
          </form>
        </div>

      </div>

      <div className="px-8 md:px-16 pb-12">
        <Link to="/account" className="text-white/25 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition-colors">
          ← Back to Account
        </Link>
      </div>
    </div>
  )
}
