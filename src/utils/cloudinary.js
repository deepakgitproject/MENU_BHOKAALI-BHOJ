const CLOUD_NAME = 'deepak0011';
const BASE_URL = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload`;

/**
 * Generates a Cloudinary delivery URL for a specific public ID and width limit.
 * @param {string} publicId - The Cloudinary image public ID.
 * @param {number} width - Target width (e.g., 400, 600, 800).
 * @returns {string} The formatted Cloudinary URL.
 */
export const getCloudinaryUrl = (publicId, width) => {
  if (!publicId) return '';
  
  // Clean leading slash if accidentally present
  const cleanedPublicId = publicId.replace(/^\//, '');
  return `${BASE_URL}/c_limit,w_${width},q_auto,f_auto/${cleanedPublicId}`;
};

/**
 * Generates mobile, tablet, and desktop Cloudinary URLs for a public ID.
 * @param {string} publicId - The Cloudinary image public ID.
 * @returns {{ mobile: string, tablet: string, desktop: string }}
 */
export const getCloudinaryResponsiveUrls = (publicId) => {
  return {
    mobile: getCloudinaryUrl(publicId, 400),
    tablet: getCloudinaryUrl(publicId, 600),
    desktop: getCloudinaryUrl(publicId, 800),
  };
};
