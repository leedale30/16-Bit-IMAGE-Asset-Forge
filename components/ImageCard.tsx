import React from 'react';
import { PixelAsset } from '../types';

interface ImageCardProps {
  asset: PixelAsset;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


const ImageCard: React.FC<ImageCardProps> = ({ asset }) => {
  return (
    <div className="group relative overflow-hidden bg-gray-900 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform duration-200 hover:-translate-y-1 border-4 border-gray-700 hover:border-purple-500">
      <div className="relative aspect-square">
        <img
          src={asset.url}
          alt={asset.name}
          className="w-full h-full object-cover pixelated"
          style={{ imageRendering: 'pixelated' }}
        />
        <div className="absolute inset-0 crt-overlay opacity-30"></div>
      </div>
      
      <div className="p-3 bg-gray-800 border-t-4 border-gray-700">
        <p className="text-white font-pixel text-[10px] mb-3 truncate" title={asset.name}>
          {asset.name.toUpperCase()}
        </p>
        <a
          href={asset.url}
          download={`${asset.name.toLowerCase().replace(/\s+/g, '_')}.png`}
          className="w-full flex items-center justify-center px-2 py-2 text-[10px] font-pixel text-white bg-purple-700 hover:bg-purple-600 border-b-4 border-purple-900 active:border-b-0 active:translate-y-[2px] transition-all"
        >
          <DownloadIcon />
          SAVE
        </a>
      </div>
    </div>
  );
};

export default ImageCard;