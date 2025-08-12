import React, { useState } from 'react';
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  IconButton,
  Button,
  useTheme,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  Tooltip,
  Zoom,
  Fade
} from '@mui/material';
import {
  GitHub,
  Launch,
  Close,
  Star,
  Visibility,
  Code,
  PlayArrow,
  Share,
  Bookmark,
  BookmarkBorder
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectShowcase = ({ project, index }) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleShare = async () => {
    if (navigator.share && project.liveLink) {
      try {
        await navigator.share({
          title: project.title,
          text: project.description,
          url: project.liveLink
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else if (project.liveLink) {
      navigator.clipboard.writeText(project.liveLink);
    }
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -8 }}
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
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            '&:hover': {
              borderColor: theme.palette.primary.main,
              boxShadow: `0 12px 40px ${theme.palette.primary.main}20`,
              '& .project-image': {
                transform: 'scale(1.05)'
              },
              '& .project-overlay': {
                opacity: 1
              }
            }
          }}
          onClick={handleOpen}
        >
          {/* Project Image */}
          <Box sx={{ position: 'relative', height: 200, overflow: 'hidden' }}>
            <CardMedia
              component="img"
              height="200"
              image={project.image}
              alt={project.title}
              className="project-image"
              onLoad={() => setImageLoaded(true)}
              sx={{
                objectFit: 'cover',
                transition: 'transform 0.5s ease',
                filter: imageLoaded ? 'none' : 'blur(5px)'
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x200?text=Project+Image';
              }}
            />
            
            {/* Overlay */}
            <Box
              className="project-overlay"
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
                startIcon={<PlayArrow />}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.9)',
                  color: theme.palette.primary.main,
                  '&:hover': {
                    bgcolor: 'white'
                  }
                }}
              >
                View Details
              </Button>
            </Box>

            {/* Bookmark Button */}
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                handleBookmark();
              }}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: 'rgba(255,255,255,0.9)',
                color: bookmarked ? theme.palette.warning.main : theme.palette.text.secondary,
                '&:hover': {
                  bgcolor: 'white',
                  transform: 'scale(1.1)'
                }
              }}
            >
              {bookmarked ? <Bookmark /> : <BookmarkBorder />}
            </IconButton>

            {/* Featured Badge */}
            {project.featured && (
              <Chip
                icon={<Star />}
                label="Featured"
                size="small"
                sx={{
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  bgcolor: theme.palette.warning.main,
                  color: 'white',
                  fontWeight: 600
                }}
              />
            )}
          </Box>

          {/* Content */}
          <CardContent sx={{ flexGrow: 1, p: 3 }}>
            <Typography
              variant="h6"
              component="h3"
              sx={{
                fontWeight: 700,
                mb: 1,
                color: theme.palette.text.primary,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {project.title}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mb: 2,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.5
              }}
            >
              {project.description}
            </Typography>

            {/* Technologies */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
              {project.technologies.slice(0, 4).map((tech, techIndex) => (
                <Chip
                  key={techIndex}
                  label={tech}
                  size="small"
                  sx={{
                    bgcolor: theme.palette.mode === 'dark' 
                      ? 'rgba(255,255,255,0.1)' 
                      : 'rgba(0,0,0,0.05)',
                    color: theme.palette.text.secondary,
                    fontSize: '0.75rem'
                  }}
                />
              ))}
              {project.technologies.length > 4 && (
                <Chip
                  label={`+${project.technologies.length - 4}`}
                  size="small"
                  sx={{
                    bgcolor: theme.palette.primary.main,
                    color: 'white',
                    fontSize: '0.75rem'
                  }}
                />
              )}
            </Box>

            {/* Actions */}
            <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
              <Tooltip title="View Code">
                <IconButton
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  sx={{
                    color: theme.palette.text.secondary,
                    '&:hover': {
                      color: theme.palette.primary.main,
                      transform: 'scale(1.1)'
                    }
                  }}
                >
                  <GitHub />
                </IconButton>
              </Tooltip>

              {project.liveLink && (
                <Tooltip title="Live Demo">
                  <IconButton
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    sx={{
                      color: theme.palette.text.secondary,
                      '&:hover': {
                        color: theme.palette.success.main,
                        transform: 'scale(1.1)'
                      }
                    }}
                  >
                    <Launch />
                  </IconButton>
                </Tooltip>
              )}

              <Tooltip title="Share">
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
            {project.title}
          </Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 0 }}>
          <CardMedia
            component="img"
            height="300"
            image={project.image}
            alt={project.title}
            sx={{ objectFit: 'cover' }}
          />
          
          <Box sx={{ p: 3 }}>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
              {project.description}
            </Typography>

            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Technologies Used
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              {project.technologies.map((tech, index) => (
                <Chip
                  key={index}
                  label={tech}
                  icon={<Code />}
                  sx={{
                    bgcolor: theme.palette.primary.main,
                    color: 'white',
                    '&:hover': {
                      bgcolor: theme.palette.primary.dark
                    }
                  }}
                />
              ))}
            </Box>

            {project.tags && (
              <>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Categories
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {project.tags.map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      variant="outlined"
                      sx={{
                        borderColor: theme.palette.secondary.main,
                        color: theme.palette.secondary.main
                      }}
                    />
                  ))}
                </Box>
              </>
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<GitHub />}
            variant="outlined"
          >
            View Code
          </Button>
          {project.liveLink && (
            <Button
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<Launch />}
              variant="contained"
            >
              Live Demo
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ProjectShowcase;