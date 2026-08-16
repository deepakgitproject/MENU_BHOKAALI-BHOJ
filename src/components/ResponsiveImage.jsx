import React, { useState, useEffect } from 'react';
import { handleImageError as defaultImageErrorHandler } from '../utils/imageFallback';
import { getCloudinaryResponsiveUrls } from '../utils/cloudinary';
import { getDishPublicId } from '../data/cloudinaryMapping';

/**
 * ResponsiveImage Component
 *
 * Renders an optimized HTML5 <picture> element with Cloudinary sources
 * (Mobile 400px, Tablet 600px, Desktop 800px) when a Cloudinary public ID is mapped.
 * Automatically falls back to standard <img> for local images.
 */
export default function ResponsiveImage({
  item,
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  onError = defaultImageErrorHandler,
}) {
  const [hasError, setHasError] = useState(false);

  // Check if item or item ID maps to a Cloudinary public ID
  const publicId = getDishPublicId(item);

  // Reset error state if item or publicId changes
  useEffect(() => {
    setHasError(false);
  }, [publicId, item?.id]);

  // If mapped to Cloudinary and no load error has occurred, render responsive <picture>
  if (publicId && !hasError) {
    const urls = getCloudinaryResponsiveUrls(publicId);

    const handleCloudinaryError = (e) => {
      // Mark error state so component cleanly falls back to standard <img> tag
      setHasError(true);
    };

    return (
      <picture className="contents">
        {/* Desktop: 800px limit */}
        <source media="(min-width: 1024px)" srcSet={urls.desktop} />
        {/* Tablet: 600px limit */}
        <source media="(min-width: 640px)" srcSet={urls.tablet} />
        {/* Mobile (Default img tag): 400px limit */}
        <img
          src={urls.mobile}
          alt={alt || item?.name || ''}
          className={className}
          loading={loading}
          onError={handleCloudinaryError}
        />
      </picture>
    );
  }

  // Standard local image fallback when no Cloudinary mapping exists or Cloudinary failed to load
  const imageSrc = src || item?.image;

  return (
    <img
      src={imageSrc}
      alt={alt || item?.name || ''}
      className={className}
      loading={loading}
      onError={onError}
    />
  );
}
