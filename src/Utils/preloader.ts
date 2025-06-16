import { useEffect, useState } from 'react';

interface Asset {
  url: string;
  type: 'image' | 'font' | 'audio' | 'video';
}

export const useAssetPreloader = (assets: Asset[]) => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let loadedAssets = 0;
    const totalAssets = assets.length;

    const preloadAsset = (asset: Asset): Promise<void> => {
      return new Promise((resolve) => {
        const element = document.createElement(asset.type === 'image' ? 'img' : asset.type);
        
        element.onload = () => {
          loadedAssets++;
          setLoadingProgress((loadedAssets / totalAssets) * 100);
          resolve();
        };

        element.onerror = () => {
          loadedAssets++;
          setLoadingProgress((loadedAssets / totalAssets) * 100);
          resolve();
        };

        if (asset.type === 'image') {
          (element as HTMLImageElement).src = asset.url;
        } else {
          element.setAttribute('src', asset.url);
        }
      });
    };

    const preloadAllAssets = async () => {
      await Promise.all(assets.map(preloadAsset));
      setIsLoading(false);
    };

    preloadAllAssets();
  }, [assets]);

  return { loadingProgress, isLoading };
}; 