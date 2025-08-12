import { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  Button,
  useTheme,
  Tooltip,
  Zoom
} from '@mui/material';
import {
  School,
  CalendarMonth,
  Close,
  Download,
  Share,
  Verified,
  Star
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const CertificateCard = ({ certificate, index }) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: certificate.title,
          text: `Check out my ${certificate.title} certificate!`,
          url: window.location.href
        });
      } catch (error) {
        // Handle sharing error silently
      }
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Development: { bg: '#e3f2fd', text: '#0d47a1', main: '#2196f3' },
      Professional: { bg: '#e8f5e9', text: '#1b5e20', main: '#4caf50' },
      Competition: { bg: '#fff8e1', text: '#f57f17', main: '#ff9800' },
      Workshop: { bg: '#fce4ec', text: '#880e4f', main: '#e91e63' },
      Hackathon: { bg: '#f3e5f5', text: '#4a148c', main: '#9c27b0' }
    };
    return colors[category] || { bg: '#f5f5f5', text: '#333', main: '#666' };
  };

  const getLevelColor = (level) => {
    const colors = {
      Advanced: { bg: '#0d47a1', text: '#ffffff' },
      Intermediate: { bg: '#1b5e20', text: '#ffffff' },
      Beginner: { bg: '#827717', text: '#ffffff' },
      Gold: { bg: '#ffd700', text: '#000000' },
      Silver: { bg: '#c0c0c0', text: '#000000' },
      Bronze: { bg: '#cd7f32', text: '#ffffff' },
      Participation: { bg: '#6a1b9a', text: '#ffffff' }
    };
    return colors[level] || { bg: '#757575', text: '#ffffff' };
  };

  const categoryColor = getCategoryColor(certificate.category);
  const levelColor = getLevelColor(certificate.level);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -5, scale: 1.02 }}
      >
        <Card
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            background: theme.palette.mode === 'dark'
              ? 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 3,
            overflow: 'hidden',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              borderColor: categoryColor.main,
              boxShadow: `0 8px 32px ${categoryColor.main}20`,
              '& .certificate-image': {
                transform: 'scale(1.05)'
              },
              '& .certificate-overlay': {
                opacity: 1
              }
            },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${categoryColor.main}, ${levelColor.bg})`,
              zIndex: 1
            }
          }}
          onClick={handleOpen}
        >
          {/* Certificate Image */}
          <Box sx={{ position: 'relative', height: 200, overflow: 'hidden' }}>
            <CardMedia
              component="img"
              height="200"
              image={certificate.image}
              alt={certificate.title}
              className="certificate-image"
              onLoad={() => setImageLoaded(true)}
              sx={{
                objectFit: 'contain',
                bgcolor: theme.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5',
                transition: 'transform 0.5s ease',
                filter: imageLoaded ? 'none' : 'blur(5px)',
                p: 1
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x200?text=Certificate';
              }}
            />
            
            {/* Overlay */}
            <Box
              className="certificate-overlay"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}
            >
              <Button
                variant="contained"
                startIcon={<Verified />}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.9)',
                  color: categoryColor.main,
                  '&:hover': {
                    bgcolor: 'white'
                  }
                }}
              >
                View Certificate
              </Button>
            </Box>

            {/* Level Badge */}
            <Chip
              label={certificate.level}
              size="small"
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: levelColor.bg,
                color: levelColor.text,
                fontWeight: 600,
                zIndex: 2
              }}
            />

            {/* Featured Star */}
            {certificate.featured && (
              <IconButton
                sx={{
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  bgcolor: 'rgba(255,215,0,0.9)',
                  color: '#000',
                  '&:hover': {
                    bgcolor: '#ffd700'
                  },
                  zIndex: 2
                }}
              >
                <Star />
              </IconButton>
            )}
          </Box>

          {/* Content */}
          <CardContent sx={{ flexGrow: 1, p: 3 }}>
            {/* Category and Date */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Chip
                label={certificate.category}
                size="small"
                sx={{
                  bgcolor: categoryColor.bg,
                  color: categoryColor.text,
                  fontWeight: 600,
                  borderRadius: 1
                }}
              />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CalendarMonth sx={{ fontSize: 14, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  {certificate.date}
                </Typography>
              </Box>
            </Box>

            {/* Title */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 1,
                color: theme.palette.text.primary,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                minHeight: '3rem'
              }}
            >
              {certificate.title}
            </Typography>

            {/* Issuer */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <School sx={{ fontSize: 16, color: 'text.secondary', mr: 1 }} />
              <Typography variant="body2" color="text.secondary">
                {certificate.issuer}
              </Typography>
            </Box>

            {/* Actions */}
            <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
              <Tooltip title="Share Certificate">
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare();
                  }}
                  sx={{
                    color: theme.palette.text.secondary,
                    '&:hover': {
                      color: theme.palette.info.main,
                      transform: 'scale(1.1)'
                    }
                  }}
                >
                  <Share />
                </IconButton>
              </Tooltip>

              <Tooltip title="Download Certificate">
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    // Download functionality
                    const link = document.createElement('a');
                    link.href = certificate.image;
                    link.download = `${certificate.title.replace(/\s+/g, '_')}_Certificate.jpg`;
                    link.click();
                  }}
                  sx={{
                    color: theme.palette.text.secondary,
                    '&:hover': {
                      color: theme.palette.success.main,
                      transform: 'scale(1.1)'
                    }
                  }}
                >
                  <Download />
                </IconButton>
              </Tooltip>
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Detailed Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        TransitionComponent={Zoom}
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: 3,
            bgcolor: theme.palette.background.paper
          }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          pb: 1
        }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            {certificate.title}
          </Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 0 }}>
          <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '40vh',
            bgcolor: theme.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5',
            p: 2
          }}>
            <img
              src={certificate.image}
              alt={certificate.title}
              style={{
                maxWidth: '100%',
                maxHeight: '60vh',
                objectFit: 'contain',
                borderRadius: 8
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x600?text=Certificate';
              }}
            />
          </Box>
          
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Chip
                label={certificate.category}
                sx={{
                  bgcolor: categoryColor.bg,
                  color: categoryColor.text,
                  fontWeight: 600
                }}
              />
              <Chip
                label={certificate.level}
                sx={{
                  bgcolor: levelColor.bg,
                  color: levelColor.text,
                  fontWeight: 600
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <School sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="subtitle1" color="text.secondary">
                {certificate.issuer}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <CalendarMonth sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="body1" color="text.secondary">
                {certificate.date}
              </Typography>
            </Box>

            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.primary,
                lineHeight: 1.8,
                textAlign: 'left'
              }}
            >
              {certificate.details}
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button
            onClick={handleShare}
            startIcon={<Share />}
            variant="outlined"
          >
            Share
          </Button>
          <Button
            onClick={() => {
              const link = document.createElement('a');
              link.href = certificate.image;
              link.download = `${certificate.title.replace(/\s+/g, '_')}_Certificate.jpg`;
              link.click();
            }}
            startIcon={<Download />}
            variant="contained"
          >
            Download
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CertificateCard;