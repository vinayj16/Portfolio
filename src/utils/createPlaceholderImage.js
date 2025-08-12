/**
 * Create a placeholder image for missing project images
 * This can be run in the browser console or as a Node.js script
 */

const createPlaceholderImage = (text, width = 400, height = 200, bgColor = '#2563eb', textColor = '#ffffff') => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = width;
  canvas.height = height;
  
  // Fill background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);
  
  // Add gradient overlay
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Add text
  ctx.fillStyle = textColor;
  ctx.font = 'bold 24px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // Split text into multiple lines if too long
  const words = text.split(' ');
  const lines = [];
  let currentLine = words[0];
  
  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const testLine = currentLine + ' ' + word;
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    
    if (testWidth > width - 40) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  lines.push(currentLine);
  
  // Draw lines
  const lineHeight = 30;
  const startY = height / 2 - (lines.length - 1) * lineHeight / 2;
  
  lines.forEach((line, index) => {
    ctx.fillText(line, width / 2, startY + index * lineHeight);
  });
  
  // Add decorative elements
  ctx.strokeStyle = textColor;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 5]);
  
  // Top border
  ctx.beginPath();
  ctx.moveTo(20, 20);
  ctx.lineTo(width - 20, 20);
  ctx.stroke();
  
  // Bottom border
  ctx.beginPath();
  ctx.moveTo(20, height - 20);
  ctx.lineTo(width - 20, height - 20);
  ctx.stroke();
  
  return canvas.toDataURL('image/png');
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = createPlaceholderImage;
}

// For browser usage
if (typeof window !== 'undefined') {
  window.createPlaceholderImage = createPlaceholderImage;
}

export default createPlaceholderImage;