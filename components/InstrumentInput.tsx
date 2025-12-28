import React, { useState } from 'react';

interface InstrumentInputProps {
  onSubmit: (instruments: string) => void;
  isLoading: boolean;
}

const InstrumentInput: React.FC<InstrumentInputProps> = ({ onSubmit, isLoading }) => {
  const [instruments, setInstruments] = useState('Ocarina, Synthesizer, Keytar, Bass Guitar, Flute');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(instruments);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <label htmlFor="instrument-input" className="block mb-4 font-pixel text-[10px] text-gray-400 uppercase tracking-tighter">
        Enter instruments (Comma Separated):
      </label>
      <textarea
        id="instrument-input"
        value={instruments}
        onChange={(e) => setInstruments(e.target.value)}
        className="w-full p-4 font-pixel text-[12px] leading-relaxed text-purple-200 bg-black border-4 border-gray-700 focus:border-purple-500 focus:outline-none transition-colors resize-none shadow-inner"
        rows={3}
        placeholder="E.G. HARP, CELLO, BAGPIPES..."
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 w-full px-6 py-4 font-pixel text-[12px] text-white bg-purple-700 border-b-4 border-purple-950 hover:bg-purple-600 active:border-b-0 active:translate-y-[4px] disabled:bg-gray-800 disabled:border-gray-900 disabled:text-gray-600 disabled:cursor-not-allowed transition-all uppercase"
      >
        {isLoading ? 'PROCESSING...' : 'GENERATE ASSETS'}
      </button>
    </form>
  );
};

export default InstrumentInput;