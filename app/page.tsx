'use client';

import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import BudgetInput from './components/BudgetInput';
import OutfitAnalysis, { AnalyzedItem } from './components/OutfitAnalysis';
import ProductRecommendations from './components/ProductRecommendations';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [budget, setBudget] = useState<number>(300000);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalyzedItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = (uploadedFile: File, url: string) => {
    setFile(uploadedFile);
    setPreviewUrl(url);
    setAnalysisResults(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!previewUrl) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-outfit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: previewUrl, // This is a blob URL or base64. Wait, createObjectURL is not base64. We need to convert it.
          budget,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze image');
      }

      setAnalysisResults(data.items);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Convert File to Base64 for the API
  const handleUploadWithBase64 = (uploadedFile: File, url: string) => {
    setFile(uploadedFile);
    setPreviewUrl(url); // For display
    setAnalysisResults(null);
    setError(null);
  };

  const processAnalysis = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64Image = reader.result as string;
        
        try {
          const response = await fetch('/api/analyze-outfit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              image: base64Image,
              budget,
            }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error || 'Failed to analyze image');
          }

          setAnalysisResults(data.items);
        } catch (err: any) {
          setError(err.message);
        } finally {
          setIsAnalyzing(false);
        }
      };
      reader.onerror = () => {
        setError("Failed to read image file");
        setIsAnalyzing(false);
      };
    } catch (err: any) {
      setError(err.message);
      setIsAnalyzing(false);
    }
  };


  return (
    <main className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-indigo-500/30 p-6 md:p-12 lg:p-24">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Style Matcher
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Upload an outfit you love, set your budget, and let our AI find the perfect matching pieces that won't break the bank.
          </p>
        </header>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Inputs */}
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold mb-4">1. Upload Outfit</h3>
                <ImageUploader onUpload={handleUploadWithBase64} />
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-4">2. Set Budget</h3>
                <BudgetInput value={budget} onChange={setBudget} />
              </div>

              <button
                onClick={processAnalysis}
                disabled={!file || isAnalyzing}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                  !file || isAnalyzing 
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-indigo-500/25'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Analyzing your style...
                  </>
                ) : (
                  'Find Matches'
                )}
              </button>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                  {error}
                </div>
              )}
            </div>

            {/* Right Column: Preview/Results */}
            <div className="space-y-8 h-full">
              {analysisResults ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <OutfitAnalysis items={analysisResults} />
                </div>
              ) : (
                <div className="h-full min-h-[300px] border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-500 p-8 text-center bg-zinc-900/30">
                  <SparklesIcon />
                  <p className="mt-4 text-sm max-w-[200px]">
                    Analysis results and product recommendations will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {analysisResults && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
            <ProductRecommendations items={analysisResults} />
          </div>
        )}
      </div>
    </main>
  );
}

function SparklesIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
    </svg>
  );
}
