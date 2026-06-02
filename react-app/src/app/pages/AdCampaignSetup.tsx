import { useState } from 'react';
import { ChevronLeft, Check } from 'lucide-react';

interface AdCampaignSetupProps {
  onBack: () => void;
  onComplete: () => void;
}

type Step = 1 | 2 | 3 | 4;

/**
 * AD CAMPAIGN SETUP - Developer Add-on (App Native)
 *
 * 簡易廣告投放流程，直接在 App 內完成。
 * 不跳轉 Web，目標是讓非工程背景開發者也能快速設定廣告。
 *
 * 流程：
 * Step 1: 選擇推廣目標
 * Step 2: 選擇預算
 * Step 3: 選擇受眾
 * Step 4: 確認投放
 */
export function AdCampaignSetup({ onBack, onComplete }: AdCampaignSetupProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [selectedProduct, setSelectedProduct] = useState('AI簡報助手');
  const [goal, setGoal] = useState('');
  const [budget, setBudget] = useState('');
  const [customBudget, setCustomBudget] = useState('');
  const [audience, setAudience] = useState('');

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((currentStep + 1) as Step);
    }
  };

  const handleConfirm = () => {
    // In real app, this would submit to backend
    console.log('Ad campaign created:', { selectedProduct, goal, budget, audience });
    onComplete();
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return goal !== '';
      case 2:
        return budget !== '' && (budget !== '自訂金額' || customBudget !== '');
      case 3:
        return audience !== '';
      default:
        return true;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20" data-permission="developer-only" data-app-native="true">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-[#A1A1AA] mb-4">
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm">返回 Studio</span>
        </button>
        <h1 className="font-medium text-[#111111]">設定廣告投放</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">簡單 3 步驟，開始推廣你的產品</p>
      </div>

      {/* Progress Indicator */}
      <div className="px-6 mb-8">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex-1">
              <div
                className={`h-1 rounded-full ${
                  step <= currentStep ? 'bg-[#111111]' : 'bg-[#E6E6DD]'
                }`}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-[#A1A1AA]">步驟 {currentStep}/3</span>
          {currentStep === 4 && <span className="text-xs text-[#A1A1AA]">確認</span>}
        </div>
      </div>

      {/* Product Selection */}
      <div className="px-6 mb-6">
        <label className="text-sm text-[#A1A1AA] mb-2 block">推廣產品</label>
        <select
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-[#E6E6DD] rounded-xl text-[#111111] outline-none"
        >
          <option>AI簡報助手</option>
          <option>資料整理工具</option>
          <option>學習卡片生成器</option>
        </select>
      </div>

      {/* Step Content */}
      <div className="px-6 mb-8">
        {currentStep === 1 && <Step1Goal goal={goal} setGoal={setGoal} />}
        {currentStep === 2 && (
          <Step2Budget
            budget={budget}
            setBudget={setBudget}
            customBudget={customBudget}
            setCustomBudget={setCustomBudget}
          />
        )}
        {currentStep === 3 && <Step3Audience audience={audience} setAudience={setAudience} />}
        {currentStep === 4 && (
          <Step4Confirm
            product={selectedProduct}
            goal={goal}
            budget={budget === '自訂金額' ? `NT$${customBudget}` : budget}
            audience={audience}
          />
        )}
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E6E6DD] p-4 pb-safe max-w-md mx-auto">
        <div className="flex gap-3">
          {currentStep > 1 && currentStep < 4 && (
            <button
              onClick={() => setCurrentStep((currentStep - 1) as Step)}
              className="flex-1 px-4 py-3 bg-white border border-[#E6E6DD] text-[#111111] rounded-xl font-medium hover:border-[#111111] transition-colors"
            >
              上一步
            </button>
          )}
          <button
            onClick={currentStep === 4 ? handleConfirm : handleNext}
            disabled={!canProceed()}
            className="flex-1 px-4 py-3 bg-[#111111] text-white rounded-xl font-medium hover:bg-[#333333] transition-colors disabled:bg-[#E6E6DD] disabled:text-[#A1A1AA]"
          >
            {currentStep === 4 ? '開始投放' : '下一步'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Step 1: 選擇推廣目標
function Step1Goal({ goal, setGoal }: { goal: string; setGoal: (goal: string) => void }) {
  const goals = [
    { value: '增加曝光', label: '增加曝光', description: '讓更多人看到你的產品' },
    { value: '增加下載', label: '增加下載', description: '吸引使用者開始使用' },
    { value: '推廣新版本', label: '推廣新版本', description: '告訴現有使用者新功能' },
    { value: '提高付費轉換', label: '提高付費轉換', description: '推廣付費方案或功能' },
  ];

  return (
    <div>
      <h2 className="font-medium text-[#111111] mb-2">你想達成什麼？</h2>
      <p className="text-sm text-[#A1A1AA] mb-4">選擇廣告的主要目標</p>
      <div className="space-y-3">
        {goals.map((option) => (
          <button
            key={option.value}
            onClick={() => setGoal(option.value)}
            className={`w-full p-4 rounded-xl border-2 text-left transition-colors ${
              goal === option.value
                ? 'border-[#111111] bg-[#F4F4EE]'
                : 'border-[#E6E6DD] bg-white hover:border-[#A1A1AA]'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="font-medium text-[#111111]">{option.label}</div>
                <div className="text-sm text-[#A1A1AA] mt-0.5">{option.description}</div>
              </div>
              {goal === option.value && (
                <div className="w-5 h-5 rounded-full bg-[#111111] flex items-center justify-center flex-shrink-0 ml-3">
                  <Check className="w-3 h-3 stroke-white" strokeWidth={3} />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Step 2: 選擇預算
function Step2Budget({
  budget,
  setBudget,
  customBudget,
  setCustomBudget,
}: {
  budget: string;
  setBudget: (budget: string) => void;
  customBudget: string;
  setCustomBudget: (amount: string) => void;
}) {
  const budgetOptions = [
    { value: 'NT$100 / day', label: 'NT$100 / 天', description: '適合初次測試' },
    { value: 'NT$300 / day', label: 'NT$300 / 天', description: '穩定曝光' },
    { value: 'NT$500 / day', label: 'NT$500 / 天', description: '快速成長' },
    { value: '自訂金額', label: '自訂金額', description: '設定你的預算' },
  ];

  return (
    <div>
      <h2 className="font-medium text-[#111111] mb-2">設定每日預算</h2>
      <p className="text-sm text-[#A1A1AA] mb-4">廣告將在預算內持續投放</p>
      <div className="space-y-3">
        {budgetOptions.map((option) => (
          <div key={option.value}>
            <button
              onClick={() => setBudget(option.value)}
              className={`w-full p-4 rounded-xl border-2 text-left transition-colors ${
                budget === option.value
                  ? 'border-[#111111] bg-[#F4F4EE]'
                  : 'border-[#E6E6DD] bg-white hover:border-[#A1A1AA]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-medium text-[#111111]">{option.label}</div>
                  <div className="text-sm text-[#A1A1AA] mt-0.5">{option.description}</div>
                </div>
                {budget === option.value && (
                  <div className="w-5 h-5 rounded-full bg-[#111111] flex items-center justify-center flex-shrink-0 ml-3">
                    <Check className="w-3 h-3 stroke-white" strokeWidth={3} />
                  </div>
                )}
              </div>
            </button>
            {option.value === '自訂金額' && budget === '自訂金額' && (
              <div className="mt-3 px-4">
                <input
                  type="number"
                  value={customBudget}
                  onChange={(e) => setCustomBudget(e.target.value)}
                  placeholder="輸入金額"
                  className="w-full px-4 py-3 bg-white border border-[#E6E6DD] rounded-xl text-[#111111] outline-none"
                />
                <p className="text-xs text-[#A1A1AA] mt-2">最低 NT$50 / 天</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Step 3: 選擇受眾
function Step3Audience({ audience, setAudience }: { audience: string; setAudience: (audience: string) => void }) {
  const audiences = [
    { value: '自動推薦', label: '讓 BELL AI 自動推薦', description: '根據產品特性智慧推薦' },
    { value: '學生', label: '學生', description: '在學學生族群' },
    { value: '創業者', label: '創業者', description: '新創團隊與創業者' },
    { value: '設計師', label: '設計師', description: 'UI/UX 與視覺設計師' },
    { value: '行銷工作者', label: '行銷工作者', description: '行銷企劃與社群經營' },
    { value: '開發者', label: '開發者', description: '軟體工程師與技術人員' },
  ];

  return (
    <div>
      <h2 className="font-medium text-[#111111] mb-2">推薦給誰？</h2>
      <p className="text-sm text-[#A1A1AA] mb-4">選擇目標受眾</p>
      <div className="space-y-3">
        {audiences.map((option) => (
          <button
            key={option.value}
            onClick={() => setAudience(option.value)}
            className={`w-full p-4 rounded-xl border-2 text-left transition-colors ${
              audience === option.value
                ? 'border-[#111111] bg-[#F4F4EE]'
                : 'border-[#E6E6DD] bg-white hover:border-[#A1A1AA]'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="font-medium text-[#111111]">{option.label}</div>
                <div className="text-sm text-[#A1A1AA] mt-0.5">{option.description}</div>
              </div>
              {audience === option.value && (
                <div className="w-5 h-5 rounded-full bg-[#111111] flex items-center justify-center flex-shrink-0 ml-3">
                  <Check className="w-3 h-3 stroke-white" strokeWidth={3} />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Step 4: 確認投放
function Step4Confirm({
  product,
  goal,
  budget,
  audience,
}: {
  product: string;
  goal: string;
  budget: string;
  audience: string;
}) {
  const estimatedReach = budget.includes('100') ? '800-1,200' : budget.includes('300') ? '2,500-3,500' : '4,500-6,000';
  const estimatedClicks = budget.includes('100') ? '40-80' : budget.includes('300') ? '120-200' : '250-400';

  return (
    <div>
      <h2 className="font-medium text-[#111111] mb-2">確認廣告投放</h2>
      <p className="text-sm text-[#A1A1AA] mb-6">確認後將開始投放廣告</p>

      {/* Summary Card */}
      <div className="bg-white rounded-xl border border-[#E6E6DD] divide-y divide-[#E6E6DD] mb-6">
        <div className="px-4 py-3">
          <div className="text-sm text-[#A1A1AA]">推廣產品</div>
          <div className="text-[#111111] font-medium mt-0.5">{product}</div>
        </div>
        <div className="px-4 py-3">
          <div className="text-sm text-[#A1A1AA]">推廣目標</div>
          <div className="text-[#111111] font-medium mt-0.5">{goal}</div>
        </div>
        <div className="px-4 py-3">
          <div className="text-sm text-[#A1A1AA]">每日預算</div>
          <div className="text-[#111111] font-medium mt-0.5">{budget}</div>
        </div>
        <div className="px-4 py-3">
          <div className="text-sm text-[#A1A1AA]">目標受眾</div>
          <div className="text-[#111111] font-medium mt-0.5">{audience}</div>
        </div>
      </div>

      {/* Estimates */}
      <div className="bg-[#F4F4EE] rounded-xl p-4 mb-6">
        <h3 className="font-medium text-[#111111] mb-3">預估表現</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A1A1AA]">每日曝光</span>
            <span className="text-[#111111] font-medium">{estimatedReach}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A1A1AA]">每日點擊</span>
            <span className="text-[#111111] font-medium">{estimatedClicks}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A1A1AA]">投放期間</span>
            <span className="text-[#111111] font-medium">持續投放至手動停止</span>
          </div>
        </div>
      </div>

      {/* Notice */}
      <div className="text-xs text-[#A1A1AA] bg-white rounded-xl border border-[#E6E6DD] p-4">
        <p>• 廣告將在確認後立即開始投放</p>
        <p className="mt-1">• 每日預算用完後會自動暫停，隔日繼續</p>
        <p className="mt-1">• 你可以隨時在 Studio 中暫停或調整廣告</p>
      </div>
    </div>
  );
}
