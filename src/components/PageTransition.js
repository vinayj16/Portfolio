import React from 'react';
import { motion, usePresence } from 'framer-motion';
import { useTheme } from '@mui/material/styles';

const PageTransition = ({ children }) => {
  const theme = useTheme();
  const [isPresent, safeToRemove] = usePresence();

  // Define animation variants for more complex transitions
  const variants = {
    initial: {
      opacity: 0,
      y: 50,
      scale: 0.98,
      filter: 'blur(4px)'
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: [0.43, 0.13, 0.23, 0.96],
        opacity: { duration: 0.5 },
        y: { type: 'spring', stiffness: 300, damping: 24 },
        scale: { duration: 0.6 }
      }
    },
    exit: {
      opacity: 0,
      y: -30,
      scale: 0.95,
      filter: 'blur(2px)',
      transition: {
        duration: 0.5,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate={isPresent ? "animate" : "exit"}
      exit="exit"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        willChange: 'transform, opacity, filter'
      }}
      onAnimationComplete={() => !isPresent && safeToRemove()}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;