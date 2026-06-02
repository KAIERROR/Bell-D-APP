import { ArrowLeft, Star, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface ReviewsListProps {
  appName: string;
  averageRating: number;
  totalReviews: number;
  onBack: () => void;
}

/**
 * REVIEWS LIST SCREEN
 *
 * 評價列表頁面
 *
 * 顯示所有評價，支援篩選排序
 */
export function ReviewsList({
  appName,
  averageRating,
  totalReviews,
  onBack,
}: ReviewsListProps) {
  const [filter, setFilter] = useState('newest');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const filterOptions = [
    { id: 'newest', label: '最新' },
    { id: 'highest', label: '評分最高' },
    { id: 'lowest', label: '評分最低' },
  ];

  const reviews = [
    {
      user: 'Alex Chen',
      avatar: '',
      rating: 5,
      comment: '超級好用！幫我節省很多時間，介面也很清楚。推薦給需要快速產生簡報的朋友。',
      tags: ['好用', '很省時間', '介面清楚'],
      date: '2 days ago',
      verified: true,
      developerReply: null,
    },
    {
      user: 'Sarah Lin',
      avatar: '',
      rating: 4,
      comment: '功能穩定，介面清楚。希望未來能加入更多範本選擇。',
      tags: ['功能穩定', '介面清楚'],
      date: '1 week ago',
      verified: true,
      developerReply: {
        content: '感謝你的建議！我們正在開發更多範本，預計下個月上線。',
        date: '6 days ago',
      },
    },
    {
      user: 'Jordan Lee',
      avatar: '',
      rating: 5,
      comment: '非常推薦！',
      tags: ['好用'],
      date: '2 weeks ago',
      verified: true,
      developerReply: null,
    },
  ];

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
          </button>
          <h1 className="font-medium text-[#111111]">評價</h1>
          <div className="w-8" />
        </div>

        {/* Rating Summary */}
        <div className="bg-white rounded-xl border border-[#E6E6DD] p-4 mb-4">
          <div className="flex items-center gap-4">
            <div>
              <div className="text-3xl font-medium text-[#111111]">{averageRating}</div>
              <div className="flex items-center gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3 h-3 fill-[#111111]" />
                ))}
              </div>
              <div className="text-xs text-[#A1A1AA]">{totalReviews} 則評價</div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="relative">
          <button
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="flex items-center gap-2 px-3 py-2 bg-[#F4F4EE] rounded-lg text-sm text-[#111111]"
          >
            {filterOptions.find((f) => f.id === filter)?.label}
            <ChevronDown className="w-4 h-4" />
          </button>
          {showFilterMenu && (
            <div className="absolute top-full left-0 mt-2 bg-white border border-[#E6E6DD] rounded-xl shadow-lg z-10 overflow-hidden">
              {filterOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    setFilter(option.id);
                    setShowFilterMenu(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#F4F4EE] transition-colors ${
                    filter === option.id ? 'text-[#111111] font-medium' : 'text-[#A1A1AA]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reviews List */}
      <div className="flex-1 overflow-y-auto px-6 pb-20">
        <div className="space-y-4">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white rounded-xl border border-[#E6E6DD] p-4">
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F4F4EE] flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">{review.user.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#111111]">{review.user}</h3>
                    {review.verified && (
                      <span className="text-xs text-[#A1A1AA]">Verified user</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#111111]" />
                  ))}
                </div>
              </div>

              {/* Review Content */}
              <p className="text-sm text-[#111111] mb-3">{review.comment}</p>

              {/* Tags */}
              {review.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {review.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F4F4EE] text-xs text-[#111111]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-xs text-[#A1A1AA]">{review.date}</p>

              {/* Developer Reply */}
              {review.developerReply && (
                <div className="mt-3 ml-4 pl-4 border-l-2 border-[#E6E6DD] bg-[#F4F4EE]/30 rounded-r-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium text-[#111111]">Developer response</span>
                  </div>
                  <p className="text-sm text-[#111111] mb-1">{review.developerReply.content}</p>
                  <p className="text-xs text-[#A1A1AA]">{review.developerReply.date}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
