import React from 'react';
import { Box, useTheme } from '@mui/material';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const theme = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        zIndex: theme.zIndex.appBar + 1,
        background: theme.palette.mode === 'dark' 
          ? 'rgba(255, 255, 255, 0.1)' 
          : 'rgba(0, 0, 0, 0.1)',
      }}
    >
      <motion.div
        style={{
          scaleX,
          height: '100%',
          background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          transformOrigin: '0%',
          borderRadius: '0 2px 2px 0'
        }}
      />
    </Box>
  );
};

export default ScrollProgress;