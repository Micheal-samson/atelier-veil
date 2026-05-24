import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string, name: string) => void;
  isLoading?: boolean;
}

export default function LoginPage({ onLogin, isLoading = false }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from(formRef.current, {
        y: 30,
        opacity: 0,
        duration: 1.0,
        delay: 0.3,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (isSignup && !name) {
      setError('Please enter your name');
      return;
    }

    // In a real app, you would send this to a server
    // For demo, we'll just validate and proceed
    onLogin(email, password, name);
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-obsidian via-[#0a0a0a] to-[#1a1515] flex items-center justify-center px-4 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-gold/20 to-transparent rounded-full filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tr from-gold/10 to-transparent rounded-full filter blur-3xl opacity-10" />

      {/* Main container */}
      <div className="w-full max-w-md relative z-10">
        {/* Logo/Brand */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl font-medium text-alabaster mb-2">Atelier Veil</h1>
          <p className="text-mist font-light tracking-widest text-sm">ENTER THE CHAMBER</p>
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Form Card */}
        <div
          ref={formRef}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl hover:border-white/20 transition-all duration-500"
        >
          {/* Tab toggle */}
          <div className="flex gap-2 mb-8 bg-white/5 p-1 rounded-lg">
            <button
              onClick={() => {
                setIsSignup(false);
                setError('');
              }}
              className={`flex-1 py-2 rounded-md transition-all duration-300 font-display text-sm ${
                !isSignup
                  ? 'bg-gold text-obsidian'
                  : 'text-alabaster hover:text-gold'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsSignup(true);
                setError('');
              }}
              className={`flex-1 py-2 rounded-md transition-all duration-300 font-display text-sm ${
                isSignup
                  ? 'bg-gold text-obsidian'
                  : 'text-alabaster hover:text-gold'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name field (signup only) */}
            {isSignup && (
              <div className="space-y-2">
                <label className="text-xs text-gold uppercase tracking-widest">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-3.5 text-gold/50" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-alabaster placeholder:text-mist/50 focus:border-gold focus:outline-none transition-all duration-300"
                    disabled={isLoading}
                  />
                </div>
              </div>
            )}

            {/* Email field */}
            <div className="space-y-2">
              <label className="text-xs text-gold uppercase tracking-widest">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3.5 text-gold/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-alabaster placeholder:text-mist/50 focus:border-gold focus:outline-none transition-all duration-300"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <label className="text-xs text-gold uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3.5 text-gold/50" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-10 py-3 text-alabaster placeholder:text-mist/50 focus:border-gold focus:outline-none transition-all duration-300"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gold/50 hover:text-gold transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {!isSignup && (
                <div className="text-right">
                  <button
                    type="button"
                    className="text-xs text-gold/70 hover:text-gold transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
              )}
            </div>

            {/* Error message */}
            {error && (
              <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-gold to-yellow-500 hover:from-yellow-500 hover:to-gold text-obsidian font-display font-medium py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gold/50 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
                  {isSignup ? 'Creating account...' : 'Logging in...'}
                </>
              ) : (
                <>
                  {isSignup ? 'Create Account' : 'Enter Atelier'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-mist uppercase">Or continue with</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="bg-white/5 border border-white/10 hover:border-gold/50 rounded-lg py-2.5 text-sm text-alabaster transition-all duration-300 hover:bg-white/10"
            >
              Google
            </button>
            <button
              type="button"
              className="bg-white/5 border border-white/10 hover:border-gold/50 rounded-lg py-2.5 text-sm text-alabaster transition-all duration-300 hover:bg-white/10"
            >
              Apple
            </button>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-center text-xs text-mist mt-6">
          By entering, you agree to our{' '}
          <button className="text-gold hover:underline">Terms of Service</button> and{' '}
          <button className="text-gold hover:underline">Privacy Policy</button>
        </p>
      </div>

      {/* Floating elements */}
      <div className="absolute top-10 right-10 w-40 h-40 border border-gold/10 rounded-full opacity-20 animate-spin" style={{ animationDuration: '20s' }} />
      <div className="absolute bottom-20 left-10 w-32 h-32 border border-gold/5 rounded-full opacity-10 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
    </div>
  );
}
