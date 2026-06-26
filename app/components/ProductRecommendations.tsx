import React from 'react';
import { AnalyzedItem } from './OutfitAnalysis';
import { ShoppingBag, ExternalLink } from 'lucide-react';

interface ProductRecommendationsProps {
  items: AnalyzedItem[];
}

export default function ProductRecommendations({ items }: ProductRecommendationsProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="w-full mt-10">
      <h2 className="text-xl font-bold text-zinc-100 mb-6 flex items-center gap-2">
        <ShoppingBag className="text-indigo-400" size={20} />
        Recommended Products
      </h2>
      <div className="space-y-6">
        {items.map((item, index) => {
          // Generate mock data based on item
          const mockPrice = item.allocatedBudget ? Math.floor(item.allocatedBudget * 0.9) : 50000;
          const mockBrand = ['Musinsa Standard', 'Zara', 'H&M', 'Uniqlo', 'Nike'][Math.floor(Math.random() * 5)];
          
          return (
            <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-32 h-32 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-500 shrink-0">
                [Image]
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-indigo-400 font-bold mb-1 tracking-wider uppercase">{mockBrand}</p>
                      <h3 className="text-lg font-bold text-zinc-100">{item.color} {item.style} {item.type}</h3>
                    </div>
                    <span className="text-lg font-bold text-zinc-100">
                      ₩{mockPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 mt-2">
                    Perfect match for your analyzed outfit. Quality material and comfortable fit.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    Budget match: {item.allocatedBudget ? Math.round((mockPrice / item.allocatedBudget) * 100) : 100}%
                  </span>
                  <button className="flex items-center gap-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
                    View Product
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
