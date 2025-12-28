import React, { useState, useCallback, useEffect } from 'react';
import AssetInput from './components/AssetInput';
import ImageGrid from './components/ImageGrid';
import Spinner from './components/Spinner';
import { PixelAsset } from './types';
import { generatePixelAsset } from './services/geminiService';

const App: React.FC = () => {
  const [generatedAssets, setGeneratedAssets] = useState<PixelAsset[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  // Check if API key is selected on mount
  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    try {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      // Assume success as per race condition guidelines
      setHasKey(true);
    } catch (e) {
      setError("Failed to open key selection dialog.");
    }
  };

  const handleGenerateAssets = useCallback(async (objectsText: string) => {
    if (!objectsText.trim()) {
      setError("Please enter at least one object name.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedAssets([]);

    const objectNames = objectsText
      .split(',')
      .map(name => name.trim())
      .filter(name => name.length > 0)
      .filter((value, index, self) => self.indexOf(value) === index);

    try {
      const assetPromises = objectNames.map(name => generatePixelAsset(name));
      const results = await Promise.all(assetPromises);
      setGeneratedAssets(results);
    } catch (e: any) {
      console.error(e);
      if (e.message?.includes("Requested entity was not found")) {
        setHasKey(false);
        setError("Pro API Key expired or invalid. Please re-select.");
      } else {
        const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
        setError(`Failed to forge assets. ${errorMessage}`);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (hasKey === false) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full bg-gray-900 border-4 border-purple-900 p-8 shadow-[10px_10px_0px_0px_rgba(88,28,135,1)]">
          <h1 className="font-pixel text-xl mb-6 text-purple-400">FORGE ENGINE OFFLINE</h1>
          <p className="font-pixel text-[10px] leading-loose text-gray-400 mb-8">
            TO GENERATE HIGH-FIDELITY 16-BIT ASSETS, YOU MUST INITIALIZE THE PRO FORGE-ENGINE WITH A PAID API KEY.
          </p>
          <button 
            onClick={handleSelectKey}
            className="w-full font-pixel text-[12px] bg-purple-700 hover:bg-purple-600 text-white p-4 border-b-4 border-purple-950 active:border-b-0 active:translate-y-[4px] transition-all"
          >
            CONNECT PRO KEY
          </button>
          <a 
            href="https://ai.google.dev/gemini-api/docs/billing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block mt-6 font-pixel text-[8px] text-gray-600 hover:text-purple-400 underline"
          >
            LEARN ABOUT BILLING
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-purple-500 selection:text-white">
      <main className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
        <header className="text-center mb-12">
            <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl mb-6 leading-relaxed text-transparent bg-clip-text bg-gradient-to-b from-purple-300 to-purple-600 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                16-BIT ASSET FORGE <span className="text-[10px] align-top text-purple-400 ml-2">PRO</span>
            </h1>
            <p className="font-pixel text-[10px] md:text-xs text-purple-400 tracking-widest uppercase">
                Forging Retro Sprites with Gemini 3 Pro
            </p>
        </header>

        <div className="mb-12 bg-gray-900 p-6 border-4 border-gray-800 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <AssetInput onSubmit={handleGenerateAssets} isLoading={isLoading} />
        </div>
        
        {error && (
            <div className="my-8 text-center bg-red-950 border-4 border-red-800 text-red-200 px-4 py-4 font-pixel text-[10px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" role="alert">
                <strong className="block mb-2">SYSTEM ERROR:</strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        {isLoading && (
            <div className="my-12">
                <Spinner />
            </div>
        )}
        
        {!isLoading && generatedAssets.length === 0 && !error && (
            <div className="text-center text-gray-600 my-20 font-pixel text-[10px] animate-pulse">
                <p className="mb-2">READY PLAYER ONE</p>
                <p>INSERT OBJECT NAMES TO FORGE ASSETS</p>
            </div>
        )}

        <ImageGrid assets={generatedAssets} />
      </main>
    </div>
  );
};

export default App;