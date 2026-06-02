import { ArrowRight } from 'lucide-react';

interface CTACardProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onClick: () => void;
}

export function CTACard({ title, subtitle, buttonText, onClick }: CTACardProps) {
  return (
    <div className="rounded-[28px] border border-[#E5E5E0] bg-white p-6 shadow-[0_18px_40px_rgba(17,17,17,0.05)]">
      <div className="mb-3 inline-flex items-center rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-medium text-[#C2410C]">
        創作者升級
      </div>
      <h3 className="mb-2 text-[22px] font-medium tracking-[-0.03em] text-[#111111]">{title}</h3>
      <p className="mb-5 text-sm leading-6 text-[#666666]">{subtitle}</p>
      <button
        onClick={onClick}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-3 font-medium text-white shadow-[0_10px_24px_rgba(249,115,22,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FB923C]"
      >
        {buttonText}
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
