import { useState } from 'react';
import { User as UserIcon } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

/**
 * BASE USER ONBOARDING
 *
 * 讓新用戶快速設定基本資料與偏好
 *
 * 3 個簡潔 screens：
 * 1. Choose interests
 * 2. Set up profile
 * 3. Start exploring
 */
export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');

  const interests = [
    'AI Productivity',
    'AI Coding',
    'AI Design',
    'AI Content',
    'AI Education',
    'AI Business',
    'AI Automation',
    'AI Creator Tools',
  ];

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const canProceed = () => {
    if (step === 1) return selectedInterests.length > 0;
    if (step === 2) return displayName.trim().length > 0;
    return true;
  };

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Progress */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full ${
                s <= step ? 'bg-[#111111]' : 'bg-[#E6E6DD]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-20">
        {step === 1 && (
          <div>
            <h1 className="text-xl font-medium text-[#111111] mb-2">
              What do you want to explore?
            </h1>
            <p className="text-sm text-[#A1A1AA] mb-8">
              Choose a few categories to personalize your experience.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-3 rounded-xl border transition-colors ${
                    selectedInterests.includes(interest)
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#111111] border-[#E6E6DD] hover:border-[#111111]'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-xl font-medium text-[#111111] mb-2">
              Set up your profile
            </h1>
            <p className="text-sm text-[#A1A1AA] mb-8">
              Tell us a bit about yourself
            </p>

            <div className="space-y-6">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-[#F4F4EE] flex items-center justify-center mb-3">
                  <UserIcon className="w-10 h-10 stroke-[#A1A1AA]" />
                </div>
                <button className="text-sm text-[#111111] font-medium">
                  Add profile photo
                </button>
              </div>

              <div>
                <label className="block text-sm text-[#111111] mb-2">Display name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="How should we call you?"
                  className="w-full px-4 py-3 bg-[#F4F4EE] rounded-xl text-[#111111] placeholder:text-[#A1A1AA] outline-none focus:ring-2 focus:ring-[#111111]"
                />
              </div>

              <div>
                <label className="block text-sm text-[#111111] mb-2">
                  Bio <span className="text-[#A1A1AA]">(optional)</span>
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={3}
                  className="w-full px-4 py-3 bg-[#F4F4EE] rounded-xl text-[#111111] placeholder:text-[#A1A1AA] outline-none focus:ring-2 focus:ring-[#111111] resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center text-center pt-12">
            <div className="w-16 h-16 rounded-full bg-[#F4F4EE] flex items-center justify-center mb-6">
              <span className="text-3xl">✓</span>
            </div>
            <h1 className="text-xl font-medium text-[#111111] mb-2">
              You are ready to explore BELL AI
            </h1>
            <p className="text-sm text-[#A1A1AA] mb-8">
              Find useful AI tools now. You can become a creator anytime.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 pb-8">
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`w-full rounded-xl px-4 py-3 font-medium transition-colors ${
            canProceed()
              ? 'bg-[#111111] text-white hover:bg-[#333333]'
              : 'bg-[#E6E6DD] text-[#A1A1AA] cursor-not-allowed'
          }`}
        >
          {step === 3 ? 'Start exploring' : 'Continue'}
        </button>
      </div>
    </div>
  );
}
