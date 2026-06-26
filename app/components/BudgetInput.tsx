import React from 'react';
import { WonSign } from 'lucide-react';

interface BudgetInputProps {
  value: number;
  onChange: (value: number) => void;
}

export default function BudgetInput({ value, onChange }: BudgetInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    onChange(Number(rawValue));
  };

  return (
    <div className="w-full">
      <label htmlFor="budget" className="block text-sm font-medium text-zinc-300 mb-2">
        Total Budget (KRW)
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-zinc-500 font-semibold">₩</span>
        </div>
        <input
          type="text"
          name="budget"
          id="budget"
          className="block w-full pl-10 pr-4 py-4 bg-zinc-900 border border-zinc-700 rounded-xl text-zinc-100 placeholder-zinc-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-lg font-medium shadow-sm"
          placeholder="e.g. 300,000"
          value={value === 0 ? '' : value.toLocaleString()}
          onChange={handleChange}
        />
      </div>
      <p className="mt-2 text-sm text-zinc-500">
        Enter your total budget. We will distribute it across the items in the outfit.
      </p>
    </div>
  );
}
