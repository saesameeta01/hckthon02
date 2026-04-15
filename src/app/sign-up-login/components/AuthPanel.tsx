'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Toaster } from 'sonner';
import { Eye, EyeOff, Copy, Check, Terminal } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

interface LoginForm {
  email: string;
  password: string;
}

const DEMO_CREDENTIALS = {
  email: 'student@pycodelab.dev',
  password: 'PyLearn2026!',
};

export default function AuthPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'github' | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginForm>();

  const copyToClipboard = async (field: 'email' | 'password') => {
    const val = field === 'email' ? DEMO_CREDENTIALS.email : DEMO_CREDENTIALS.password;
    await navigator.clipboard.writeText(val);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const autofill = () => {
    setValue('email', DEMO_CREDENTIALS.email);
    setValue('password', DEMO_CREDENTIALS.password);
  };

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    // TODO: Connect to Supabase Auth — supabase.auth.signInWithPassword({ email, password })
    await new Promise((r) => setTimeout(r, 1200));
    if (
      data.email === DEMO_CREDENTIALS.email &&
      data.password === DEMO_CREDENTIALS.password
    ) {
      toast.success('Welcome back! Loading your workspace…');
      setTimeout(() => router.push('/python-ide'), 800);
    } else {
      toast.error('Invalid credentials — use the demo account below to sign in');
    }
    setLoading(false);
  };

  const handleOAuth = async (provider: 'google' | 'github') => {
    setOauthLoading(provider);
    // TODO: Connect to Supabase Auth — supabase.auth.signInWithOAuth({ provider })
    await new Promise((r) => setTimeout(r, 1500));
    toast.success(`${provider === 'google' ? 'Google' : 'GitHub'} authentication successful`);
    setTimeout(() => router.push('/python-ide'), 800);
    setOauthLoading(null);
  };

  return (
    <div className="w-full max-w-md animate-fade-in">
      <Toaster position="top-right" theme="dark" richColors />

      {/* Logo (mobile only) */}
      <div className="flex lg:hidden items-center gap-2 mb-8">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-purple-400 flex items-center justify-center">
          <Terminal size={18} className="text-slate-900" />
        </div>
        <span className="font-sans text-xl font-bold text-white">PyCodeLab</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1">
          {mode === 'login' ? 'Sign in to your workspace' : 'Create your account'}
        </h2>
        <p className="text-slate-400 text-sm">
          {mode === 'login' ?'Continue learning Python where you left off.' :'Start writing Python in seconds — no setup required.'}
        </p>
      </div>

      {/* OAuth Buttons */}
      <div className="flex flex-col gap-3 mb-6">
        <button
          onClick={() => handleOAuth('google')}
          disabled={oauthLoading !== null || loading}
          className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-xl
                     bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20
                     text-white font-medium text-sm transition-all duration-150 active:scale-95
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {oauthLoading === 'google' ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          )}
          Continue with Google
        </button>

        <button
          onClick={() => handleOAuth('github')}
          disabled={oauthLoading !== null || loading}
          className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-xl
                     bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20
                     text-white font-medium text-sm transition-all duration-150 active:scale-95
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {oauthLoading === 'github' ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <GithubIcon />
          )}
          Continue with GitHub
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-xs text-slate-500 uppercase tracking-widest">or</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* Email/Password Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {mode === 'signup' && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Full name</label>
            <input
              type="text"
              placeholder="Alex Chen"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10
                         text-white placeholder-slate-600 text-sm
                         focus:outline-none focus:border-sky-400/60 focus:bg-white/8
                         transition-all duration-150"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Email address</label>
          <input
            type="email"
            placeholder="you@university.edu"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10
                       text-white placeholder-slate-600 text-sm
                       focus:outline-none focus:border-sky-400/60
                       transition-all duration-150"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              placeholder="••••••••••"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum 6 characters' },
              })}
              className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10
                         text-white placeholder-slate-600 text-sm
                         focus:outline-none focus:border-sky-400/60
                         transition-all duration-150"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
            >
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1.5 text-xs text-red-400">{errors.password.message}</p>
          )}
        </div>

        {mode === 'login' && (
          <div className="flex justify-end">
            <button type="button" className="text-xs text-sky-400 hover:text-sky-300 transition-colors">
              Forgot password?
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || oauthLoading !== null}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-400
                     hover:from-sky-400 hover:to-sky-300 text-slate-900 font-semibold text-sm
                     transition-all duration-150 active:scale-95
                     disabled:opacity-50 disabled:cursor-not-allowed
                     flex items-center justify-center gap-2"
          style={{ minHeight: '46px' }}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
          ) : mode === 'login' ? (
            'Sign in'
          ) : (
            'Create account'
          )}
        </button>
      </form>

      {/* Toggle mode */}
      <p className="mt-5 text-center text-sm text-slate-500">
        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
        <button
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
        >
          {mode === 'login' ? 'Sign up free' : 'Sign in'}
        </button>
      </p>

      {/* Demo credentials */}
      <div className="mt-6 rounded-xl border border-sky-400/20 bg-sky-400/5 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
            Demo Account
          </span>
          <button
            onClick={autofill}
            className="text-xs text-sky-400 hover:text-sky-300 underline underline-offset-2 transition-colors"
          >
            Autofill
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {(['email', 'password'] as const).map((field) => (
            <div key={`cred-${field}`} className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500 w-16 capitalize">{field}</span>
              <span className="flex-1 font-mono text-xs text-slate-300 truncate">
                {field === 'email' ? DEMO_CREDENTIALS.email : '••••••••••••'}
              </span>
              <button
                onClick={() => copyToClipboard(field)}
                className="text-slate-500 hover:text-sky-400 transition-colors p-1"
                title={`Copy ${field}`}
              >
                {copiedField === field ? (
                  <Check size={13} className="text-green-400" />
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {mode === 'signup' && (
        <p className="mt-4 text-center text-xs text-slate-600">
          By creating an account, you agree to our{' '}
          <a href="#" className="text-slate-500 hover:text-slate-400 underline">Terms of Service</a>{' '}
          and{' '}
          <a href="#" className="text-slate-500 hover:text-slate-400 underline">Privacy Policy</a>.
        </p>
      )}
    </div>
  );
}