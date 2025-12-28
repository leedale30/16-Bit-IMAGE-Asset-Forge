import React from 'react';
import { PixelAsset } from '../types';
import ImageCard from './ImageCard';

interface ImageGridProps {
  assets: PixelAsset[];
}

const ImageGrid: React.FC<ImageGridProps> = ({ assets }) => {
  if (assets.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-4">
      {assets.map((asset) => (
        <ImageCard key={asset.name} asset={asset} />
      ))}
    </div>
  );
};

export default ImageGrid;