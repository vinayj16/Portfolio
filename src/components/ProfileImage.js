import React, { useState } from 'react';
import { Box, Avatar, useTheme, Skeleton } from '@mui/material';
import { motion } from 'framer-motion';

const ProfileImage = ({ 
  src, 
  alt = "Profile Photo", 
  size = 400, 
  showBorder = true,
  showGlow = true,
  className 
}) => {
  const theme = useTheme();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  // Fallback image URL with your name
  const fallbackImage = `https://ui-avatars.com/api/?name=Palli+Vinay&size=${size}&background=3a86ff&color=ffffff&bold=true&font-size=0.33`;

  return (
    <Box
      className={className}
      sx={{
        position: 'relative',
        width: size,
        height: size,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Loading Skeleton */}
      {!imageLoaded && (
        <Skeleton
          variant="circular"
          width={size}
          height={size}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 1
          }}
        />
      )}

      {/* Main Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: imageLoaded ? 1 : 0, 
          scale: imageLoaded ? 1 : 0.8 
        }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        whileHover={{ scale: 1.05 }}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%'
        }}
      >
        <Avatar
          src={imageError ? fallbackImage : src}
          alt={alt}
          onLoad={handleImageLoad}
          onError={handleImageError}
          sx={{
            width: '100%',
            height: '100%',
            border: showBorder ? `4px solid ${theme.palette.primary.main}` : 'none',
            boxShadow: showGlow 
              ? `0 0 30px ${theme.palette.primary.main}40, 0 10px 30px rgba(0,0,0,0.2)` 
              : theme.shadows[4],
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: showGlow 
                ? `0 0 40px ${theme.palette.primary.main}60, 0 15px 40px rgba(0,0,0,0.3)` 
                : theme.shadows[8],
              transform: 'translateY(-2px)'
            },
            // Gradient border effect
            background: showBorder 
              ? `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})` 
              : 'transparent',
            padding: showBorder ? '4px' : 0,
            '& .MuiAvatar-img': {
              borderRadius: '50%',
              objectFit: 'cover',
              objectPosition: 'center top'
            }
          }}
        />

        {/* Floating Animation Rings */}
        {showGlow && (
          <>
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
              }}
              style={{
                position: 'absolute',
                top: '-10px',
                left: '-10px',
                right: '-10px',
                bottom: '-10px',
                border: `2px solid ${theme.palette.primary.main}30`,
                borderRadius: '50%',
                borderTopColor: theme.palette.primary.main,
                borderRightColor: 'transparent',
                zIndex: -1
              }}
            />
            
            <motion.div
              animate={{ 
                rotate: -360,
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 15, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }
              }}
              style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                right: '-20px',
                bottom: '-20px',
                border: `1px solid ${theme.palette.secondary.main}20`,
                borderRadius: '50%',
                borderBottomColor: theme.palette.secondary.main,
                borderLeftColor: 'transparent',
                zIndex: -2
              }}
            />
          </>
        )}
      </motion.div>

      {/* Status Indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.3 }}
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '20px',
          height: '20px',
          backgroundColor: '#4CAF50',
          borderRadius: '50%',
          border: `3px solid ${theme.palette.background.paper}`,
          zIndex: 2
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#4CAF50',
            borderRadius: '50%'
          }}
        />
      </motion.div>
    </Box>
  );
};

export default ProfileImage;