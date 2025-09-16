import React from 'react';
import { Scroll, Share2, Edit3, Sparkles } from 'lucide-react';

export default function LoreCard({ 
  lore, 
  variant = 'snippet', 
  onShare, 
  onExpand, 
  onRefine,
  isNew = false 
}) {
  const isSnippet = variant === 'snippet';
  
  return (
    <div className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 card-hover ${isNew ? 'animate-pulse-glow' : ''}`}>
      <div className="flex items-start gap-3 mb-4">
        <div className="flex-shrink-0">
          <div className="relative">
            <Scroll className="w-6 h-6 text-accent" />
            {isNew && <Sparkles className="w-3 h-3 text-yellow-400 absolute -top-1 -right-1 animate-sparkle" />}
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">
            {isSnippet ? 'Character Lore Snippet' : 'Extended Backstory'}
          </h3>
          <div className="text-white/90 leading-relaxed">
            {lore.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-2 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
        {onShare && (
          <button
            onClick={onShare}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/80 transition-colors text-sm"
          >
            <Share2 className="w-4 h-4" />
            Share to Farcaster
          </button>
        )}
        
        {onExpand && isSnippet && (
          <button
            onClick={onExpand}
            className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/80 transition-colors text-sm"
          >
            <Edit3 className="w-4 h-4" />
            Expand Story ($2.00)
          </button>
        )}
        
        {onRefine && (
          <button
            onClick={onRefine}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-md hover:bg-white/30 transition-colors text-sm"
          >
            <Sparkles className="w-4 h-4" />
            Refine
          </button>
        )}
      </div>
    </div>
  );
}