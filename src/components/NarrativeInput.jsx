import React from 'react';
import { Wand2 } from 'lucide-react';

export default function NarrativeInput({ 
  value, 
  onChange, 
  placeholder, 
  variant = 'textarea',
  disabled = false 
}) {
  const baseClasses = "w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200";
  
  if (variant === 'textarea') {
    return (
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          rows={4}
          className={`${baseClasses} resize-none`}
        />
        <Wand2 className="absolute top-3 right-3 w-5 h-5 text-accent opacity-70" />
      </div>
    );
  }

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={baseClasses}
      />
      <Wand2 className="absolute top-1/2 right-3 w-5 h-5 text-accent opacity-70 transform -translate-y-1/2" />
    </div>
  );
}