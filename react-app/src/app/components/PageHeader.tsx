import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  onBack: () => void;
  rightSlot?: React.ReactNode;
}

export function PageHeader({ title, onBack, rightSlot }: PageHeaderProps) {
  return (
    <div className="px-6 pt-12 pb-6">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFEFEA] transition-colors hover:bg-[#E7E7E2]"
        >
          <ArrowLeft className="h-4 w-4 stroke-[#111111]" />
        </button>
        <h1 className="flex-1 text-center font-medium text-[#111111]">{title}</h1>
        <div className="flex min-w-9 justify-end">{rightSlot ?? <div className="w-9" />}</div>
      </div>
    </div>
  );
}
