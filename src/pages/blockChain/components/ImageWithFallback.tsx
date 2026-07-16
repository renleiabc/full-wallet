import { useState } from 'react';

const ImageWithFallback = ({ src, alt, fallback }: { src: string; alt: string; fallback: string }) => {
  const [imageSrc, setImageSrc] = useState(src);

  const handleError = () => {
    setImageSrc(fallback);
  };

  return <img src={imageSrc} alt={alt} onError={handleError} />;
};

export default ImageWithFallback;
