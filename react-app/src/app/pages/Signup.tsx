import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import logo from '../../imports/__logo.png';

interface SignupProps {
  onBack: () => void;
  onSignup: (email: string, password: string, displayName: string) => void;
  onNavigateToLogin: () => void;
  onGoogleSignin: () => void;
  onAppleSignin: () => void;
}

/**
 * SIGNUP SCREEN
 *
 * 建立一般使用者帳號
 *
 * 注意：
 * 所有帳號先建立為 base user
 * 註冊後進入 onboarding
 */
export function Signup({
  onBack,
  onSignup,
  onNavigateToLogin,
  onGoogleSignin,
  onAppleSignin,
}: SignupProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup(email, password, displayName);
  };

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-20">
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="BELL AI" className="w-16 h-16 mb-4" />
          <h1 className="text-xl font-medium text-[#111111]">Create your BELL AI account</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm text-[#111111] mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 bg-[#F4F4EE] rounded-xl text-[#111111] placeholder:text-[#A1A1AA] outline-none focus:ring-2 focus:ring-[#111111]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-[#111111] mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full px-4 py-3 bg-[#F4F4EE] rounded-xl text-[#111111] placeholder:text-[#A1A1AA] outline-none focus:ring-2 focus:ring-[#111111]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-[#111111] mb-2">Display name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="How should we call you?"
              className="w-full px-4 py-3 bg-[#F4F4EE] rounded-xl text-[#111111] placeholder:text-[#A1A1AA] outline-none focus:ring-2 focus:ring-[#111111]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#111111] text-white rounded-xl px-4 py-3 font-medium hover:bg-[#333333] transition-colors"
          >
            Continue
          </button>
        </form>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E6E6DD]"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-[#FFFFF6] text-[#A1A1AA]">or</span>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          <button
            onClick={onGoogleSignin}
            className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors"
          >
            Continue with Google
          </button>
          <button
            onClick={onAppleSignin}
            className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors"
          >
            Continue with Apple
          </button>
        </div>

        <div className="text-center">
          <button
            onClick={onNavigateToLogin}
            className="text-sm text-[#A1A1AA] hover:text-[#111111] transition-colors"
          >
            Already have an account? <span className="font-medium">Log in</span>
          </button>
        </div>
      </div>
    </div>
  );
}
