/**
 * Utility functions for handling images in the portfolio
 */

/**
 * Generate a placeholder image URL for a project
 * @param {string} title - Project title
 * @param {number} width - Image width
 * @param {number} height - Image height
 * @param {string} bgColor - Background color (hex without #)
 * @param {string} textColor - Text color (hex without #)
 * @returns {string} Placeholder image URL
 */
export const generatePlaceholderImage = (
  title, 
  width = 400, 
  height = 200, 
  bgColor = '2563eb', 
  textColor = 'ffffff'
) => {
  const encodedTitle = encodeURIComponent(title);
  return `https://via.placeholder.com/${width}x${height}/${bgColor}/${textColor}?text=${encodedTitle}`;
};

/**
 * Check if an image exists
 * @param {string} url - Image URL
 * @returns {Promise<boolean>} Promise that resolves to true if image exists
 */
export const imageExists = (url) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
};

/**
 * Preload images for better performance
 * @param {string[]} imageUrls - Array of image URLs to preload
 * @returns {Promise<void[]>} Promise that resolves when all images are loaded
 */
export const preloadImages = (imageUrls) => {
  const promises = imageUrls.map(url => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
  });
  
  return Promise.allSettled(promises);
};

/**
 * Get optimized image URL based on device pixel ratio
 * @param {string} baseUrl - Base image URL
 * @param {number} width - Desired width
 * @param {number} height - Desired height
 * @returns {string} Optimized image URL
 */
export const getOptimizedImageUrl = (baseUrl, width, height) => {
  const pixelRatio = window.devicePixelRatio || 1;
  const optimizedWidth = Math.round(width * pixelRatio);
  const optimizedHeight = Math.round(height * pixelRatio);
  
  // If using a service like Cloudinary or similar, you can modify the URL here
  // For now, return the original URL
  return baseUrl;
};

/**
 * Create a data URL for a colored rectangle (fallback image)
 * @param {number} width - Image width
 * @param {number} height - Image height
 * @param {string} color - Fill color
 * @param {string} text - Text to display
 * @returns {string} Data URL
 */
export const createFallbackImage = (width = 400, height = 200, color = '#2563eb', text = '') => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = width;
  canvas.height = height;
  
  // Fill background
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, width, height);
  
  // Add text if provided
  if (text) {
    ctx.fillStyle = '#ffffff';
    ctx.font = `${Math.min(width, height) / 10}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
  }
  
  return canvas.toDataURL();
};