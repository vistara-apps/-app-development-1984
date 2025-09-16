import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles, Scroll } from 'lucide-react';

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen fantasy-bg text-white">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-accent rounded-full animate-sparkle"></div>
        <div className="absolute top-20 right-20 w-1 h-1 bg-yellow-400 rounded-full animate-sparkle" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-20 left-20 w-3 h-3 bg-blue-400 rounded-full animate-float"></div>
        <div className="absolute bottom-40 right-10 w-2 h-2 bg-purple-400 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/10 backdrop-blur-sm">
          <div className="w-full max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Sparkles className="w-8 h-8 text-accent animate-pulse-glow" />
                <Scroll className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="text-xl font-bold glow-text">FantasyForge</h1>
                <p className="text-sm text-text-secondary">Weave Your NFT's Legend</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </header>

        {/* Main Content */}
        <main className="w-full max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 mt-16">
          <div className="w-full max-w-4xl mx-auto px-4 py-6 text-center text-sm text-text-secondary">
            <p>© 2024 FantasyForge - Crafting Legends, One NFT at a Time</p>
          </div>
        </footer>
      </div>
    </div>
  );
}