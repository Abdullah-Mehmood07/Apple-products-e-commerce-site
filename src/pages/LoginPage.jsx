import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState('signin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Sign In fields
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Create Account fields
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');

  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, []);

  // Animate form swap on tab change
  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [activeTab]);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(signInEmail, signInPassword);
      navigate('/account');
    } catch (err) {
      setError(err.message || 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(signUpName, signUpEmail, signUpPassword);
      navigate('/account');
    } catch (err) {
      setError(err.message || 'Account creation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-transparent border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition-colors duration-300';

  const labelClass =
    'block text-[10px] tracking-widest uppercase text-white/40 mb-2';

  return (
    <div
      className="min-h-screen bg-[#050505] flex items-center justify-center px-4"
      style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      <div ref={containerRef} className="w-full max-w-md">
        {/* Brand */}
        <p className="text-center text-[11px] tracking-[0.4em] uppercase text-white/30 mb-10">
          NOIR
        </p>

        {/* Tabs */}
        <div className="flex border-b border-white/10 mb-10">
          {[
            { id: 'signin', label: 'Sign In' },
            { id: 'signup', label: 'Create Account' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setError('');
              }}
              className={`flex-1 pb-3 text-[10px] tracking-widest uppercase transition-colors duration-300 ${
                activeTab === tab.id
                  ? 'text-white border-b border-white -mb-px'
                  : 'text-white/30 hover:text-white/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Error message */}
        {error && (
          <p className="text-[11px] tracking-wide text-red-400/80 mb-6 text-center">
            {error}
          </p>
        )}

        {/* Forms */}
        <div ref={formRef}>
          {activeTab === 'signin' ? (
            <form onSubmit={handleSignIn} noValidate>
              <div className="mb-6">
                <label className={labelClass} htmlFor="signin-email">
                  Email Address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>

              <div className="mb-10">
                <label className={labelClass} htmlFor="signin-password">
                  Password
                </label>
                <input
                  id="signin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={signInPassword}
                  onChange={(e) => setSignInPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full border border-white/20 text-white text-[10px] tracking-widest uppercase py-4 hover:bg-white hover:text-[#050505] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUp} noValidate>
              <div className="mb-6">
                <label className={labelClass} htmlFor="signup-name">
                  Full Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={signUpName}
                  onChange={(e) => setSignUpName(e.target.value)}
                  placeholder="Your Name"
                  className={inputClass}
                />
              </div>

              <div className="mb-6">
                <label className={labelClass} htmlFor="signup-email">
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>

              <div className="mb-10">
                <label className={labelClass} htmlFor="signup-password">
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={signUpPassword}
                  onChange={(e) => setSignUpPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full border border-white/20 text-white text-[10px] tracking-widest uppercase py-4 hover:bg-white hover:text-[#050505] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}
        </div>

        {/* Footer link */}
        <p className="text-center text-[10px] tracking-widest uppercase text-white/20 mt-10">
          {activeTab === 'signin' ? (
            <>
              New to NOIR?{' '}
              <button
                onClick={() => setActiveTab('signup')}
                className="text-white/40 hover:text-white/70 transition-colors duration-300"
              >
                Create Account
              </button>
            </>
          ) : (
            <>
              Already a member?{' '}
              <button
                onClick={() => setActiveTab('signin')}
                className="text-white/40 hover:text-white/70 transition-colors duration-300"
              >
                Sign In
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
