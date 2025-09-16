import React from 'react';
import { Wand2, Loader2, Lock } from 'lucide-react';

export default function GenerateButton({ 
  onClick, 
  disabled = false, 
  loading = false, 
  variant = 'primary',
  price,
  children,
  requiresPayment = false 
}) {
  const isPrimary = variant === 'primary';
  
  const baseClasses = "flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = isPrimary
    ? "bg-accent text-white hover:bg-accent/80 shadow-lg hover:shadow-xl"
    : "bg-white/20 text-white hover:bg-white/30 border border-white/20";

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses} ${loading ? 'animate-pulse' : ''}`}
    >
      {loading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : requiresPayment ? (
        <Lock className="w-5 h-5" />
      ) : (
        <Wand2 className="w-5 h-5" />
      )}
      
      <span className="flex flex-col items-start">
        <span>{children}</span>
        {price && (
          <span className="text-xs opacity-80">{price}</span>
        )}
      </span>
    </button>
  );
}