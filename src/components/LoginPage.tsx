import { FormEvent, useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, User } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface LoginPageProps {
  onBackToHome: () => void;
}

type AuthMode = 'login' | 'forgot' | 'register';

export function LoginPage({ onBackToHome }: LoginPageProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Forgot password state
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState('');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPlan, setRegPlan] = useState('Student Plan (₹600 first month)');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setLoginError('Please enter both username and password.');
      return;
    }
    setLoginError('');
    setLoginSuccess(true);
  };

  const handleForgotSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setResetError('Please enter a valid email address.');
      return;
    }
    setResetError('');
    setResetSent(true);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regUsername.trim() || regPassword.length < 6) {
      setRegError('Fill all fields and choose a password of at least 6 characters.');
      return;
    }
    setRegError('');
    setRegSuccess(true);
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setLoginError('');
    setLoginSuccess(false);
    setResetError('');
    setResetSent(false);
    setRegError('');
    setRegSuccess(false);
  };

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#080809] flex items-stretch">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-12 lg:py-16 flex flex-col justify-center">
        <div className="mb-6">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-[#FACC15] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to SSS MUSCLE FACTORY</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded border border-neutral-800 bg-[#101013]">
          {/* Left Editorial Visual Column */}
          <div className="relative hidden lg:flex lg:col-span-6 flex-col justify-between p-10 bg-[#0D0D10] border-r border-neutral-800 overflow-hidden">
            <SafeImage
              src="/src/assets/images/hero_gym_interior_1797593333157.jpg"
              alt="SSS MUSCLE FACTORY training floor"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#080809] via-[#080809]/70 to-[#080809]/60"
            />

            <div className="relative z-10">
              <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-[#FACC15]">
                Member Portal
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-tight text-white">
                SSS <span className="text-[#DC2626]">MUSCLE</span> FACTORY
              </h1>
              <p className="mt-3 max-w-sm text-sm text-neutral-300 leading-relaxed">
                Access your training schedule, check membership renewal dates, and review workout
                splits from your personal member dashboard.
              </p>
            </div>

            <div className="relative z-10 border-t border-neutral-800 pt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                Front Desk Support
              </p>
              <p className="mt-1 text-sm text-neutral-200 tabular-nums">
                +91 98405 72310 · Mon–Sat 5:30 AM – 10:30 PM
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            {mode === 'login' && (
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                  Member Access
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                  MEMBER <span className="text-[#DC2626]">LOGIN</span>
                </h2>
                <p className="mt-2 text-sm text-neutral-400">
                  Sign in with your gym username and password.
                </p>

                {loginSuccess ? (
                  <div className="mt-8 rounded border border-neutral-800 bg-[#151519] p-6">
                    <CheckCircle2 className="h-8 w-8 text-[#FACC15]" />
                    <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                      Welcome, {username}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                      Login preview validated. This interface is frontend-only with no backend
                      authentication server connected.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={onBackToHome}
                        className="px-5 py-2.5 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
                      >
                        Return to Home
                      </button>
                      <button
                        type="button"
                        onClick={() => setLoginSuccess(false)}
                        className="px-5 py-2.5 text-sm font-semibold rounded border border-neutral-700 text-neutral-200 hover:border-[#FACC15] hover:text-[#FACC15] transition-colors cursor-pointer"
                      >
                        Sign Out Preview
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleLoginSubmit} noValidate className="mt-7 space-y-5">
                    <div>
                      <label
                        htmlFor="login-username"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2"
                      >
                        Username
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                        <input
                          id="login-username"
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="Enter your username"
                          className="w-full rounded border border-neutral-700 bg-[#09090B] pl-10 pr-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                        <input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full rounded border border-neutral-700 bg-[#09090B] pl-10 pr-11 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-white cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {loginError && <p className="text-xs text-[#F87171]">{loginError}</p>}

                    <div className="flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="font-medium text-neutral-400 hover:text-[#FACC15] transition-colors cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                      <button
                        type="button"
                        onClick={() => switchMode('register')}
                        className="font-semibold text-[#FACC15] hover:underline cursor-pointer"
                      >
                        Register
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                    >
                      Login
                    </button>
                  </form>
                )}
              </div>
            )}

            {mode === 'forgot' && (
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                  Account Recovery
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold uppercase tracking-tight text-white">
                  FORGOT <span className="text-[#DC2626]">PASSWORD</span>
                </h2>
                <p className="mt-2 text-sm text-neutral-400">
                  Enter your registered email address to request a password reset preview.
                </p>

                {resetSent ? (
                  <div className="mt-7 rounded border border-neutral-800 bg-[#151519] p-6">
                    <CheckCircle2 className="h-8 w-8 text-[#FACC15]" />
                    <p className="mt-3 text-sm text-neutral-200 leading-relaxed">
                      Reset instructions preview prepared for{' '}
                      <span className="font-semibold text-white">{resetEmail}</span>. Please visit
                      the front desk if you need immediate account assistance.
                    </p>
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="mt-5 px-5 py-2.5 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
                    >
                      Back to Login
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleForgotSubmit} noValidate className="mt-7 space-y-5">
                    <div>
                      <label
                        htmlFor="reset-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2"
                      >
                        Registered Email
                      </label>
                      <input
                        id="reset-email"
                        type="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="member@example.com"
                        className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                      />
                      {resetError && <p className="mt-1.5 text-xs text-[#F87171]">{resetError}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
                    >
                      Send Reset Link
                    </button>

                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="text-xs font-medium text-neutral-400 hover:text-[#FACC15] cursor-pointer"
                      >
                        Back to Login
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {mode === 'register' && (
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                  New Member Setup
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold uppercase tracking-tight text-white">
                  CREATE <span className="text-[#DC2626]">ACCOUNT</span>
                </h2>
                <p className="mt-2 text-sm text-neutral-400">
                  Register your member profile to preview your SSS MUSCLE FACTORY membership.
                </p>

                {regSuccess ? (
                  <div className="mt-7 rounded border border-neutral-800 bg-[#151519] p-6">
                    <CheckCircle2 className="h-8 w-8 text-[#FACC15]" />
                    <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                      Registration Preview Complete
                    </h3>
                    <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                      Profile prepared for <span className="text-white font-semibold">{regName}</span>{' '}
                      ({regPlan}). Complete payment and biometric check-in at our Guindy front desk.
                    </p>
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="mt-5 px-5 py-2.5 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
                    >
                      Go to Login
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} noValidate className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reg-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="reg-name"
                          type="text"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded border border-neutral-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="reg-username"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
                        >
                          Username
                        </label>
                        <input
                          id="reg-username"
                          type="text"
                          value={regUsername}
                          onChange={(e) => setRegUsername(e.target.value)}
                          placeholder="Choose username"
                          className="w-full rounded border border-neutral-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded border border-neutral-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reg-password"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
                        >
                          Password
                        </label>
                        <input
                          id="reg-password"
                          type="password"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="Min 6 characters"
                          className="w-full rounded border border-neutral-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="reg-plan"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
                        >
                          Membership Plan
                        </label>
                        <select
                          id="reg-plan"
                          value={regPlan}
                          onChange={(e) => setRegPlan(e.target.value)}
                          className="w-full rounded border border-neutral-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white focus:border-[#FACC15] focus:outline-none"
                        >
                          <option>Student Plan (₹600 first month)</option>
                          <option>Working Professional (₹800 first month)</option>
                          <option>Premium Plan (₹2,400 first month)</option>
                        </select>
                      </div>
                    </div>

                    {regError && <p className="text-xs text-[#F87171]">{regError}</p>}

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
                    >
                      Register
                    </button>

                    <div className="text-center text-xs text-neutral-400">
                      Already registered?{' '}
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="font-semibold text-[#FACC15] hover:underline cursor-pointer"
                      >
                        Login here
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
