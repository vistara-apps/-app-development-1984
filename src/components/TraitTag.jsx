import React from 'react';
import { Star, Hash } from 'lucide-react';

export default function TraitTag({ trait, variant = 'attribute', onRemove }) {
  const isRarity = variant === 'rarity';
  const Icon = isRarity ? Star : Hash;
  
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm border ${
      isRarity 
        ? 'bg-yellow-500/20 border-yellow-500/40 text-yellow-200' 
        : 'bg-blue-500/20 border-blue-500/40 text-blue-200'
    }`}>
      <Icon className="w-3 h-3" />
      {trait}
      {onRemove && (
        <button
          onClick={() => onRemove(trait)}
          className="ml-1 hover:text-white transition-colors"
        >
          ×
        </button>
      )}
    </span>
  );
}