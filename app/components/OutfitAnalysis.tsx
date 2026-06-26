import React from 'react';
import { Tag, Palette, Sparkles } from 'lucide-react';

export interface AnalyzedItem {
  type: string;
  color: string;
  style: string;
  estimatedPrice?: number;
  allocatedBudget?: number;
}

interface OutfitAnalysisProps {
  items: AnalyzedItem[];
}

export default function OutfitAnalysis({ items }: OutfitAnalysisProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-zinc-100 mb-4 flex items-center gap-2">
        <Sparkles className="text-indigo-400" size={20} />
        Analyzed Outfit
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-sm hover:border-indigo-500/50 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-bold text-zinc-100 capitalize">{item.type}</h3>
              {item.allocatedBudget && (
                <span className="bg-indigo-500/10 text-indigo-400 text-xs font-bold px-2.5 py-1 rounded-full border border-indigo-500/20">
                  ₩{item.allocatedBudget.toLocaleString()}
                </span>
              )}
            </div>
            
            <div className="space-y-2 mt-4 text-sm">
              <div className="flex items-center gap-2 text-zinc-400">
                <Palette size={16} />
                <span className="capitalize">{item.color}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Tag size={16} />
                <span className="capitalize">{item.style}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
