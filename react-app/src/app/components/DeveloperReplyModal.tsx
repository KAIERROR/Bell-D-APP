import { X, Star } from 'lucide-react';
import { useState } from 'react';

interface DeveloperReplyModalProps {
  review: {
    user: string;
    rating: number;
    comment: string;
  };
  onClose: () => void;
  onSubmit: (reply: string) => void;
}

/**
 * DEVELOPER REPLY MODAL
 *
 * 開發者回覆評價的彈窗
 *
 * 注意：
 * - 開發者只能回覆自己產品的評價
 * - 回覆區要簡潔
 * - 不需要做複雜客服系統
 */
export function DeveloperReplyModal({
  review,
  onClose,
  onSubmit,
}: DeveloperReplyModalProps) {
  const [reply, setReply] = useState('');

  const handleSubmit = () => {
    if (reply.trim()) {
      onSubmit(reply);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-white rounded-t-2xl w-full max-w-md p-6 pb-safe animate-slide-up max-h-[80vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <h2 className="font-medium text-[#111111]">回覆評價</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center flex-shrink-0"
          >
            <X className="w-4 h-4 stroke-[#111111]" />
          </button>
        </div>

        {/* Original Review */}
        <div className="bg-[#F4F4EE] rounded-xl p-4 mb-4">
          <div className="flex items-start justify-between mb-2">
            <span className="text-sm font-medium text-[#111111]">{review.user}</span>
            <div className="flex items-center gap-0.5">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-[#111111]" />
              ))}
            </div>
          </div>
          <p className="text-sm text-[#111111]">{review.comment}</p>
        </div>

        {/* Reply Input */}
        <div className="mb-6">
          <label className="block text-sm text-[#111111] mb-2">你的回覆</label>
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="感謝你的評價！有任何建議或問題都歡迎跟我們分享。"
            rows={4}
            className="w-full px-4 py-3 bg-[#F4F4EE] rounded-xl text-[#111111] placeholder:text-[#A1A1AA] outline-none focus:ring-2 focus:ring-[#111111] resize-none"
          />
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={handleSubmit}
            disabled={!reply.trim()}
            className={`w-full rounded-xl px-4 py-3 font-medium transition-colors ${
              reply.trim()
                ? 'bg-[#111111] text-white hover:bg-[#333333]'
                : 'bg-[#E6E6DD] text-[#A1A1AA] cursor-not-allowed'
            }`}
          >
            提交回覆
          </button>
          <button
            onClick={onClose}
            className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors"
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );
}
