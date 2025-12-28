import React, { useState } from 'react';

interface AssetInputProps {
  onSubmit: (objects: string) => void;
  isLoading: boolean;
}

const AssetInput: React.FC<AssetInputProps> = ({ onSubmit, isLoading }) => {
  const [objects, setObjects] = useState('Health Potion, Iron Sword, Treasure Chest, Pixel Cat, Ocarina');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(objects);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <label htmlFor="object-input" className="block mb-4 font-pixel text-[10px] text-gray-400 uppercase tracking-tighter">
        Enter objects, items, or characters (Comma Separated):
      </label>
      <textarea
        id="object-input"
        value={objects}
        onChange={(e) => setObjects(e.target.value)}
        className="w-full p-4 font-pixel text-[12px] leading-relaxed text-purple-200 bg-black border-4 border-gray-700 focus:border-purple-500 focus:outline-none transition-colors resize-none shadow-inner"
        rows={3}
        placeholder="E.G. POTION, SWORD, CRYSTAL, DRAGON..."
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 w-full px-6 py-4 font-pixel text-[12px] text-white bg-purple-700 border-b-4 border-purple-950 hover:bg-purple-600 active:border-b-0 active:translate-y-[4px] disabled:bg-gray-800 disabled:border-gray-900 disabled:text-gray-600 disabled:cursor-not-allowed transition-all uppercase"
      >
        {isLoading ? 'FORGING PIXELS...' : 'GENERATE ASSETS'}
      </button>
    </form>
  );
};

export default AssetInput;