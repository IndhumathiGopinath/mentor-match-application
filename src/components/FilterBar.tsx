import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';
import { useState } from 'react';

interface FilterBarProps {
  onSearch: (query: string) => void;
  onCategoryChange: (category: string) => void;
  selectedCategory: string;
}

export default function FilterBar({ onSearch, onCategoryChange, selectedCategory }: FilterBarProps) {
  const [searchValue, setSearchValue] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors w-5 h-5" />
          <input
            type="text"
            placeholder="Fuzzy search (e.g. 'Java Ecosystem')"
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm font-medium"
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
              onSearch(e.target.value);
            }}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={cn(
              "whitespace-nowrap px-4 py-1.5 rounded-full text-[12px] font-semibold transition-all",
              selectedCategory === category
                ? "bg-blue-100 text-blue-700"
                : "bg-transparent text-slate-500 hover:text-slate-900"
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
