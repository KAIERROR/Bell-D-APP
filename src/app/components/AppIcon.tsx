import logo from '../../imports/__logo.png';

interface AppIconProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

/**
 * APP ICON - BELL AI App Icon Component
 *
 * 使用上傳的 Logo 作為 BELL AI App icon 的基礎
 * 保持圓角、簡潔、黑白灰風格
 *
 * Sizes:
 * - small: 40px (用於列表、卡片)
 * - medium: 60px (用於詳情頁)
 * - large: 80px (用於啟動、展示)
 */
export function AppIcon({ size = 'medium', className = '' }: AppIconProps) {
  const sizeClasses = {
    small: 'w-10 h-10',
    medium: 'w-[60px] h-[60px]',
    large: 'w-20 h-20',
  };

  const logoSizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-9 h-9',
    large: 'w-12 h-12',
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-2xl bg-[#111111] flex items-center justify-center ${className}`}
    >
      <img
        src={logo}
        alt="BELL AI"
        className={`${logoSizeClasses[size]}`}
      />
    </div>
  );
}
