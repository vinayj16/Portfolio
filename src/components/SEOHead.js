import React from 'react';

// Simple fallback SEO component without react-helmet-async
const SEOHead = ({
  title = 'Vinay P - Full Stack Developer & Computer Science Student',
  description = 'Passionate Full Stack Developer with expertise in React, Node.js, Python, and modern web technologies. Explore my projects, skills, and experience.',
  keywords = 'Full Stack Developer, React Developer, Node.js, Python, JavaScript, Web Development, Portfolio, Computer Science, Software Engineer',
  author = 'Vinay P',
  image = '/og-image.jpg',
  url = typeof window !== 'undefined' ? window.location.href : '',
  type = 'website'
}) => {
  // Use document.head directly for better compatibility
  React.useEffect(() => {
    // Set document title
    document.title = title;
    
    // Set meta tags
    const setMetaTag = (name, content, property = false) => {
      const attribute = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    setMetaTag('author', author);
    setMetaTag('robots', 'index, follow');
    setMetaTag('theme-color', '#3a86ff');

    // Open Graph meta tags
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:image', image, true);
    setMetaTag('og:url', url, true);
    setMetaTag('og:type', type, true);
    setMetaTag('og:site_name', 'Vinay P Portfolio', true);

    // Twitter Card meta tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', image);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

  }, [title, description, keywords, author, image, url, type]);

  return null; // This component doesn't render anything
};

export default SEOHead;