import { INDUSTRY_ENTRIES } from '@/features/user/constants/industryDisplay';
import type { Industry } from '@/features/user/types';

type IndustryTabsProps = {
  selected: Industry;
  onSelect: (industry: Industry) => void;
};

export const IndustryTabs = ({ selected, onSelect }: IndustryTabsProps) => (
  <div role="tablist" className="flex rounded-lg bg-gray-200 p-1">
    {INDUSTRY_ENTRIES.map(([industry, display]) => {
      const isSelected = industry === selected;

      return (
        <button
          key={industry}
          type="button"
          role="tab"
          aria-selected={isSelected}
          onClick={() => onSelect(industry)}
          className={`rounded-md px-4 py-2 text-sm font-bold transition ${
            isSelected
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          {display.label}
        </button>
      );
    })}
  </div>
);
