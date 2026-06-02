import { ArrowLeft, Star } from 'lucide-react';
import { useState } from 'react';

interface WriteReviewProps {
  appName: string;
  hasUsedApp: boolean;
  hasReviewed: boolean;
  onBack: () => void;
  onSubmit: (rating: number, comment: string, tags: string[]) => void;
}

/**
 * WRITE REVIEW SCREEN
 *
 * 撰寫評價頁面
 *
 * 核心規則：
 * - 只有實際使用過某個 Mini App 的帳號才能評價
 * - 每個帳號對同一個 Mini App 最多只能留言一次
 * - 每個帳號對同一個 Mini App 最多只能打星一次
 */
export function WriteReview({
  appName,
  hasUsedApp,
  hasReviewed,
  onBack,
  onSubmit,
}: WriteReviewProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const quickTags = [
    '好用',
    '介面清楚',
    '很省時間',
    '功能穩定',
    '功能不穩',
    '不符合期待',
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit(rating, comment, selectedTags);
    }
  };

  if (!hasUsedApp) {
    return (
      <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
        <div className="px-6 pt-12 pb-6">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#F4F4EE] flex items-center justify-center mb-4">
            <span className="text-2xl">🔒</span>
          </div>
          <h2 className="font-medium text-[#111111] mb-2">尚未使用過此工具</h2>
          <p className="text-sm text-[#A1A1AA]">
            你需要使用過這個 Mini App 才能留下評價。
          </p>
        </div>
      </div>
    );
  }

  if (hasReviewed) {
    return (
      <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
        <div className="px-6 pt-12 pb-6">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#F4F4EE] flex items-center justify-center mb-4">
            <span className="text-2xl">✓</span>
          </div>
          <h2 className="font-medium text-[#111111] mb-2">你已經留下評價</h2>
          <p className="text-sm text-[#A1A1AA] mb-6">
            每個帳號只能對同一個 Mini App 評價一次。
          </p>
          <button
            onClick={onBack}
            className="bg-[#111111] text-white rounded-xl px-6 py-3 font-medium hover:bg-[#333333] transition-colors"
          >
            查看我的評價
          </button>
        </div>
      </div>
    );
  }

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
      <div className="flex-1 overflow-y-auto px-6 pb-24">
        <h1 className="text-xl font-medium text-[#111111] mb-2">撰寫評價</h1>
        <p className="text-sm text-[#A1A1AA] mb-8">{appName}</p>

        {/* Rating */}
        <div className="mb-8">
          <label className="block text-sm text-[#111111] mb-3">給這個工具打分</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-10 h-10 ${
                    star <= (hoveredRating || rating)
                      ? 'fill-[#111111] stroke-[#111111]'
                      : 'stroke-[#E6E6DD]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div className="mb-8">
          <label className="block text-sm text-[#111111] mb-3">
            分享你的使用體驗 <span className="text-[#A1A1AA]">(optional)</span>
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="這個工具幫到你什麼？有什麼值得改進的地方？"
            rows={4}
            className="w-full px-4 py-3 bg-[#F4F4EE] rounded-xl text-[#111111] placeholder:text-[#A1A1AA] outline-none focus:ring-2 focus:ring-[#111111] resize-none"
          />
        </div>

        {/* Quick Tags */}
        <div className="mb-8">
          <label className="block text-sm text-[#111111] mb-3">
            快速標籤 <span className="text-[#A1A1AA]">(optional)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#F4F4EE] text-[#111111] hover:bg-[#E6E6DD]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#A1A1AA] text-center">
          每個帳號只能對同一個 Mini App 評價一次
        </p>
      </div>

      {/* Footer */}
      <div className="px-6 pb-8">
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className={`w-full rounded-xl px-4 py-3 font-medium transition-colors ${
            rating > 0
              ? 'bg-[#111111] text-white hover:bg-[#333333]'
              : 'bg-[#E6E6DD] text-[#A1A1AA] cursor-not-allowed'
          }`}
        >
          提交評價
        </button>
      </div>
    </div>
  );
}
