import React, { useState, useCallback } from 'react';
import AppShell from './components/AppShell';
import NarrativeInput from './components/NarrativeInput';
import LoreCard from './components/LoreCard';
import TraitTag from './components/TraitTag';
import GenerateButton from './components/GenerateButton';
import { usePaymentContext } from './hooks/usePaymentContext';
import { useAI } from './hooks/useAI';
import { Sparkles, Plus, AlertCircle, CheckCircle } from 'lucide-react';

export default function App() {
  const [traits, setTraits] = useState('');
  const [traitTags, setTraitTags] = useState([]);
  const [currentLore, setCurrentLore] = useState(null);
  const [expandedLore, setExpandedLore] = useState(null);
  const [paidForSnippet, setPaidForSnippet] = useState(false);
  const [paidForExpansion, setPaidForExpansion] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [refinementPrompt, setRefinementPrompt] = useState('');
  const [showRefinement, setShowRefinement] = useState(false);

  const { createSession, isConnected } = usePaymentContext();
  const { generateLoreSnippet, isGenerating, error } = useAI();

  const addTrait = useCallback(() => {
    if (traits.trim() && !traitTags.includes(traits.trim())) {
      setTraitTags(prev => [...prev, traits.trim()]);
      setTraits('');
    }
  }, [traits, traitTags]);

  const removeTrait = useCallback((trait) => {
    setTraitTags(prev => prev.filter(t => t !== trait));
  }, []);

  const handleGenerateSnippet = useCallback(async () => {
    if (!isConnected) {
      alert('Please connect your wallet to generate lore');
      return;
    }

    try {
      await createSession('$0.50');
      setPaidForSnippet(true);
      
      const allTraits = [...traitTags, traits.trim()].filter(Boolean).join(', ');
      if (!allTraits) {
        alert('Please add some character traits first');
        return;
      }

      const lore = await generateLoreSnippet(allTraits, 'snippet');
      setCurrentLore(lore);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error('Payment or generation failed:', err);
      alert('Payment failed or lore generation error. Please try again.');
    }
  }, [isConnected, createSession, traitTags, traits, generateLoreSnippet]);

  const handleExpandStory = useCallback(async () => {
    if (!currentLore) return;

    try {
      await createSession('$2.00');
      setPaidForExpansion(true);
      
      const expandedText = await generateLoreSnippet(currentLore, 'expansion');
      setExpandedLore(expandedText);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error('Payment or expansion failed:', err);
      alert('Payment failed or story expansion error. Please try again.');
    }
  }, [currentLore, createSession, generateLoreSnippet]);

  const handleRefineStory = useCallback(async () => {
    if (!refinementPrompt.trim()) {
      alert('Please add refinement instructions');
      return;
    }

    try {
      await createSession('$0.50');
      
      const refinedTraits = `${currentLore || traitTags.join(', ')} - ${refinementPrompt}`;
      const refinedLore = await generateLoreSnippet(refinedTraits, 'snippet');
      setCurrentLore(refinedLore);
      setRefinementPrompt('');
      setShowRefinement(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error('Refinement failed:', err);
      alert('Payment failed or refinement error. Please try again.');
    }
  }, [refinementPrompt, currentLore, traitTags, createSession, generateLoreSnippet]);

  const handleShare = useCallback((loreText) => {
    const text = `Check out my NFT's epic lore created with FantasyForge! ✨\n\n${loreText}\n\n#FantasyForge #NFTLore`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My NFT Lore - FantasyForge',
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text).then(() => {
        alert('Lore copied to clipboard! Share it on Farcaster.');
      });
    }
  }, []);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <h1 className="text-4xl md:text-6xl font-bold glow-text">
              FantasyForge
            </h1>
            <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-sparkle" />
          </div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Transform your NFTs into legendary characters with AI-powered lore generation
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="bg-green-500/20 border border-green-500/40 rounded-lg p-4 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-200">Lore generated successfully! ✨</span>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/20 border border-red-500/40 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <span className="text-red-200">{error}</span>
          </div>
        )}

        {/* Input Section */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 space-y-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            Describe Your NFT Character
          </h2>
          
          <div className="space-y-4">
            <div className="flex gap-2">
              <NarrativeInput
                value={traits}
                onChange={setTraits}
                placeholder="e.g., Fire dragon with golden scales, rare legendary tier..."
                variant="promptField"
              />
              <button
                onClick={addTrait}
                disabled={!traits.trim()}
                className="px-4 py-3 bg-accent text-white rounded-lg hover:bg-accent/80 disabled:opacity-50 flex-shrink-0"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {traitTags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {traitTags.map((trait, index) => (
                  <TraitTag
                    key={index}
                    trait={trait}
                    variant={trait.toLowerCase().includes('rare') || trait.toLowerCase().includes('legendary') ? 'rarity' : 'attribute'}
                    onRemove={removeTrait}
                  />
                ))}
              </div>
            )}

            <GenerateButton
              onClick={handleGenerateSnippet}
              disabled={traitTags.length === 0 && !traits.trim()}
              loading={isGenerating}
              variant="primary"
              price="$0.50"
              requiresPayment={!paidForSnippet}
            >
              Generate Lore Snippet
            </GenerateButton>
          </div>
        </div>

        {/* Generated Lore */}
        {currentLore && (
          <LoreCard
            lore={currentLore}
            variant="snippet"
            onShare={() => handleShare(currentLore)}
            onExpand={!paidForExpansion ? handleExpandStory : undefined}
            onRefine={() => setShowRefinement(!showRefinement)}
            isNew={showSuccess}
          />
        )}

        {/* Refinement Section */}
        {showRefinement && (
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Refine Your Lore</h3>
            <NarrativeInput
              value={refinementPrompt}
              onChange={setRefinementPrompt}
              placeholder="e.g., Make them more mysterious, add a tragic backstory, include magical powers..."
              variant="textarea"
            />
            <div className="flex gap-2">
              <GenerateButton
                onClick={handleRefineStory}
                disabled={!refinementPrompt.trim()}
                loading={isGenerating}
                variant="primary"
                price="$0.50"
                requiresPayment={true}
              >
                Refine Lore
              </GenerateButton>
              <GenerateButton
                onClick={() => setShowRefinement(false)}
                variant="secondary"
              >
                Cancel
              </GenerateButton>
            </div>
          </div>
        )}

        {/* Expanded Lore */}
        {expandedLore && (
          <LoreCard
            lore={expandedLore}
            variant="full"
            onShare={() => handleShare(expandedLore)}
            isNew={showSuccess}
          />
        )}

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            {
              icon: Sparkles,
              title: 'AI-Powered',
              desc: 'Advanced AI creates unique lore for your NFTs'
            },
            {
              icon: Plus,
              title: 'Expandable',
              desc: 'Start with snippets, expand to full backstories'
            },
            {
              icon: CheckCircle,
              title: 'Marketable',
              desc: 'Enhance your NFT\'s appeal and value'
            },
            {
              icon: AlertCircle,
              title: 'Community',
              desc: 'Share directly to Farcaster and social platforms'
            }
          ].map((feature, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 text-center card-hover">
              <feature.icon className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-white/70">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}