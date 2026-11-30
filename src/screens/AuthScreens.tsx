import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { TopSubBar } from '../components/AppShell';
import { GarmentIllustration } from '../components/GarmentIllustration';
import { PWAInstallButton } from '../components/PWAInstallControl';

/* Screen 1: Splash */
export const SplashScreen: React.FC<{ onContinue: () => void }> = ({ onContinue }) => {
  useEffect(() => {
    const timer = setTimeout(onContinue, 1600);
    return () => clearTimeout(timer);
  }, [onContinue]);

  return (
    <div
      onClick={onContinue}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onContinue()}
      className="min-h-screen w-full bg-[#222222] flex flex-col items-center justify-center px-6 text-center cursor-pointer select-none"
    >
      <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#F7F5F0] tracking-tight mb-3">
        Rent a Wardrobe
      </h1>
      <p className="text-sm sm:text-base text-[#A8A39B]">Look good, spend less, rent smart.</p>
    </div>
  );
};

/* Screen 2: Welcome */
export const WelcomeScreen: React.FC<{
  onCreateAccount: () => void;
  onSignIn: () => void;
}> = ({ onCreateAccount, onSignIn }) => {
  return (
    <div className="min-h-screen w-full bg-[#F7F5F0] flex flex-col lg:grid lg:grid-cols-2">
      {/* Top / Left Stone Illustration Panel */}
      <div className="bg-[#EAE6DC] min-h-[52vh] lg:min-h-screen flex items-center justify-center px-8 py-12">
        <div className="flex items-center justify-center gap-6 sm:gap-12 max-w-md w-full">
          <div className="w-36 sm:w-44 aspect-[140/160]">
            <GarmentIllustration visual="suit-charcoal" className="w-full h-full" />
          </div>
          <div className="w-36 sm:w-44 aspect-[140/160]">
            <GarmentIllustration visual="dress-olive" className="w-full h-full" />
          </div>
        </div>
      </div>

      {/* Bottom / Right Editorial Content */}
      <div className="flex-1 flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 max-w-xl mx-auto w-full">
        <h1 className="font-editorial text-[32px] sm:text-4xl leading-[1.18] text-[#222222] mb-3.5">
          Interview-ready, without buying.
        </h1>
        <p className="text-[15px] leading-relaxed text-[#6E6A63] mb-8">
          Choose an outfit, rent it for the days you need, and return it on campus.
        </p>

        <div className="space-y-3">
          <button
            type="button"
            onClick={onCreateAccount}
            className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer"
          >
            Create account
          </button>
          <button
            type="button"
            onClick={onSignIn}
            className="w-full min-h-[50px] bg-white text-[#222222] border border-[#222222] text-sm font-medium rounded-sm hover:bg-[#EAE6DC]/40 active:scale-[0.99] transition-all cursor-pointer"
          >
            Sign in
          </button>
          <div className="pt-1 text-center">
            <PWAInstallButton variant="link" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* Screen 3: Sign In */
export const SignInScreen: React.FC<{
  defaultEmail: string;
  onBack: () => void;
  onSignInSuccess: (email: string) => void;
  onForgotPassword: () => void;
  onCreateAccount: () => void;
}> = ({ defaultEmail, onBack, onSignInSuccess, onForgotPassword, onCreateAccount }) => {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address');
      return;
    }
    if (password.trim().length < 4) {
      setError('Enter your password');
      return;
    }
    setError(null);
    onSignInSuccess(email.trim());
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Sign in" onBack={onBack} />

      <main className="flex-1 w-full max-w-md mx-auto px-6 py-9">
        <h1 className="font-editorial text-[30px] text-[#222222] mb-7">Welcome back</h1>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="signin-email" className="block text-[13px] text-[#6E6A63] mb-1.5">
              Email
            </label>
            <input
              id="signin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ada.obi@trinity.edu.ng"
              className="w-full min-h-[48px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-[15px] text-[#222222] focus:outline-none focus:border-[#222222]"
            />
          </div>

          <div>
            <label htmlFor="signin-password" className="block text-[13px] text-[#6E6A63] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="signin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full min-h-[48px] pl-3.5 pr-11 bg-white border border-[#DDD9D0] rounded-sm text-[15px] text-[#222222] focus:outline-none focus:border-[#222222]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-0 top-0 h-full min-w-[44px] flex items-center justify-center text-[#6E6A63] hover:text-[#222222] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-[13px] text-[#9F3A32]">{error}</p>}

          <div>
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-[13px] text-[#222222] underline underline-offset-4 hover:text-[#6E6A63] cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-[13px] text-[#6E6A63] mt-6">
          New here?{' '}
          <button
            type="button"
            onClick={onCreateAccount}
            className="text-[#222222] underline underline-offset-4 hover:text-[#6E6A63] cursor-pointer"
          >
            Create an account
          </button>
        </p>
      </main>
    </div>
  );
};

/* Screens 4 & 5: Create Account + Validation */
export const CreateAccountScreen: React.FC<{
  onBack: () => void;
  onAccountCreated: (fullName: string, email: string) => void;
  onSignIn: () => void;
}> = ({ onBack, onAccountCreated, onSignIn }) => {
  const [fullName, setFullName] = useState('Ada Obi');
  const [email, setEmail] = useState('ada.obi@trinity.edu.ng');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameError = fullName.trim().length < 2 ? 'Enter your full name' : null;
  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? 'Enter a valid email address'
    : null;
  const passwordError =
    password.length < 8 ? 'Password must be at least 8 characters' : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (nameError || emailError || passwordError) return;
    onAccountCreated(fullName.trim(), email.trim());
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Create account" onBack={onBack} />

      <main className="flex-1 w-full max-w-md mx-auto px-6 py-9">
        <h1 className="font-editorial text-[30px] leading-[1.2] text-[#222222] mb-7">
          Your first rental is a few taps away
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="ca-name" className="block text-[13px] text-[#6E6A63] mb-1.5">
              Full name
            </label>
            <input
              id="ca-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ada Obi"
              className={`w-full min-h-[48px] px-3.5 bg-white border rounded-sm text-[15px] text-[#222222] focus:outline-none focus:border-[#222222] ${
                submitted && nameError ? 'border-[#9F3A32]' : 'border-[#DDD9D0]'
              }`}
            />
            {submitted && nameError && (
              <p className="text-[12px] text-[#9F3A32] mt-1.5">{nameError}</p>
            )}
          </div>

          <div>
            <label htmlFor="ca-email" className="block text-[13px] text-[#6E6A63] mb-1.5">
              Email
            </label>
            <input
              id="ca-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ada.obi@trinity.edu.ng"
              className={`w-full min-h-[48px] px-3.5 bg-white border rounded-sm text-[15px] text-[#222222] focus:outline-none focus:border-[#222222] ${
                submitted && emailError ? 'border-[#9F3A32]' : 'border-[#DDD9D0]'
              }`}
            />
            {submitted && emailError && (
              <p className="text-[12px] text-[#9F3A32] mt-1.5">{emailError}</p>
            )}
          </div>

          <div>
            <label htmlFor="ca-password" className="block text-[13px] text-[#6E6A63] mb-1.5">
              Password
            </label>
            <input
              id="ca-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className={`w-full min-h-[48px] px-3.5 bg-white border rounded-sm text-[15px] text-[#222222] focus:outline-none focus:border-[#222222] ${
                submitted && passwordError ? 'border-[#9F3A32]' : 'border-[#DDD9D0]'
              }`}
            />
            {submitted && passwordError && (
              <p className="text-[12px] text-[#9F3A32] mt-1.5">{passwordError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer"
          >
            Create account
          </button>
        </form>

        <p className="text-center text-[13px] text-[#6E6A63] mt-6">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSignIn}
            className="text-[#222222] underline underline-offset-4 hover:text-[#6E6A63] cursor-pointer"
          >
            Sign in
          </button>
        </p>
      </main>
    </div>
  );
};

/* Screen 6: Forgot Password */
export const ForgotPasswordScreen: React.FC<{
  defaultEmail: string;
  onBack: () => void;
  onSendResetLink: (email: string) => void;
}> = ({ defaultEmail, onBack, onSendResetLink }) => {
  const [email, setEmail] = useState(defaultEmail);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address');
      return;
    }
    setError(null);
    onSendResetLink(email.trim());
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Reset password" onBack={onBack} />

      <main className="flex-1 w-full max-w-md mx-auto px-6 py-9">
        <h1 className="font-editorial text-[30px] text-[#222222] mb-2">
          Forgot your password?
        </h1>
        <p className="text-[14px] text-[#6E6A63] mb-7">
          Enter your email and we&apos;ll send a reset link.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="fp-email" className="block text-[13px] text-[#6E6A63] mb-1.5">
              Email
            </label>
            <input
              id="fp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ada.obi@trinity.edu.ng"
              className="w-full min-h-[48px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-[15px] text-[#222222] focus:outline-none focus:border-[#222222]"
            />
            {error && <p className="text-[12px] text-[#9F3A32] mt-1.5">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer"
          >
            Send reset link
          </button>
        </form>
      </main>
    </div>
  );
};

/* Screen 7: Reset Link Sent */
export const ResetSentScreen: React.FC<{
  email: string;
  onBack: () => void;
  onBackToSignIn: () => void;
}> = ({ email, onBack, onBackToSignIn }) => {
  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Reset password" onBack={onBack} />

      <main className="flex-1 w-full max-w-md mx-auto px-6 py-9">
        <h1 className="font-editorial text-[30px] text-[#222222] mb-3">Check your inbox</h1>
        <p className="text-[15px] leading-relaxed text-[#6E6A63] mb-8">
          We sent a reset link to {email || 'ada.obi@trinity.edu.ng'}. It expires in 30 minutes.
        </p>

        <button
          type="button"
          onClick={onBackToSignIn}
          className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer"
        >
          Back to sign in
        </button>
      </main>
    </div>
  );
};
