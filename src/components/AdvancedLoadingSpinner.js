import { Box, Typography, useTheme, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';

const AdvancedLoadingSpinner = ({ 
  message = 'Loading...', 
  progress = null, 
  size = 'medium',
  showProgress = false 
}) => {
  const theme = useTheme();
  
  const sizeMap = {
    small: { spinner: 40, text: 'body2' },
    medium: { spinner: 60, text: 'h6' },
    large: { spinner: 80, text: 'h5' }
  };

  const currentSize = sizeMap[size];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '200px',
        gap: 3,
        p: 4
      }}
    >
      {/* Animated Logo/Spinner */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1]
        }}
        transition={{
          rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
          scale: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
        }}
      >
        <Box
          sx={{
            width: currentSize.spinner,
            height: currentSize.spinner,
            borderRadius: '50%',
            background: `conic-gradient(from 0deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: '4px',
              borderRadius: '50%',
              background: theme.palette.background.default,
            }
          }}
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            style={{
              width: '60%',
              height: '60%',
              borderRadius: '50%',
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              zIndex: 1
            }}
          />
        </Box>
      </motion.div>

      {/* Loading Message */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Typography
          variant={currentSize.text}
          sx={{
            color: theme.palette.text.primary,
            fontWeight: 500,
            textAlign: 'center'
          }}
        >
          {message}
        </Typography>
      </motion.div>

      {/* Progress Bar */}
      {showProgress && (
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: '200px' }}
          transition={{ delay: 0.4 }}
          style={{ width: '100%', maxWidth: '200px' }}
        >
          <LinearProgress
            variant={progress !== null ? 'determinate' : 'indeterminate'}
            value={progress}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
              }
            }}
          />
          {progress !== null && (
            <Typography
              variant="caption"
              sx={{
                color: theme.palette.text.secondary,
                textAlign: 'center',
                display: 'block',
                mt: 1
              }}
            >
              {Math.round(progress)}%
            </Typography>
          )}
        </motion.div>
      )}

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: theme.palette.primary.main,
            opacity: 0.6
          }}
          animate={{
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 100 - 50],
            opacity: [0.6, 0, 0.6]
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.2
          }}
        />
      ))}
    </Box>
  );
};

export default AdvancedLoadingSpinner;