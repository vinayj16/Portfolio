import React, { useState, useEffect } from 'react';
import {
  Fab,
  Box,
  Tooltip,
  useTheme,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon
} from '@mui/material';
import {
  KeyboardArrowUp as ArrowUpIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Feedback as FeedbackIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingActionButton = () => {
  const theme = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [speedDialOpen, setSpeedDialOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Vinay P - Portfolio',
          text: 'Check out my portfolio!',
          url: window.location.href
        });
      } catch (error) {
        // Handle sharing error silently
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleDownload = () => {
    // Create a downloadable resume/CV
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // Add your resume file to public folder
    link.download = 'Vinay_P_Resume.pdf';
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleFeedback = () => {
    // Scroll to contact section
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions = [
    { icon: <ShareIcon />, name: 'Share', onClick: handleShare },
    { icon: <DownloadIcon />, name: 'Download Resume', onClick: handleDownload },
    { icon: <PrintIcon />, name: 'Print', onClick: handlePrint },
    { icon: <FeedbackIcon />, name: 'Feedback', onClick: handleFeedback }
  ];

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: { xs: 16, md: 24 },
        right: { xs: 16, md: 24 },
        zIndex: theme.zIndex.speedDial,
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }}
    >
      {/* Speed Dial for Actions */}
      <SpeedDial
        ariaLabel="Portfolio actions"
        sx={{
          '& .MuiFab-primary': {
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            '&:hover': {
              background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
              transform: 'scale(1.1)'
            }
          }
        }}
        icon={<SpeedDialIcon openIcon={<CloseIcon />} />}
        onClose={() => setSpeedDialOpen(false)}
        onOpen={() => setSpeedDialOpen(true)}
        open={speedDialOpen}
        direction="up"
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            tooltipTitle={action.name}
            onClick={() => {
              action.onClick();
              setSpeedDialOpen(false);
            }}
            sx={{
              '& .MuiFab-primary': {
                bgcolor: theme.palette.background.paper,
                color: theme.palette.text.primary,
                '&:hover': {
                  bgcolor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  transform: 'scale(1.1)'
                }
              }
            }}
          />
        ))}
      </SpeedDial>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Tooltip title="Back to top" placement="left">
              <Fab
                size="medium"
                onClick={scrollToTop}
                sx={{
                  background: `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
                  color: 'white',
                  boxShadow: theme.shadows[6],
                  '&:hover': {
                    background: `linear-gradient(135deg, ${theme.palette.secondary.dark}, ${theme.palette.primary.dark})`,
                    transform: 'scale(1.1)',
                    boxShadow: theme.shadows[8]
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <ArrowUpIcon />
              </Fab>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default FloatingActionButton;