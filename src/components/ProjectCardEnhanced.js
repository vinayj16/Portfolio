import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  CardActions,
  useTheme,
  Modal,
  Backdrop,
  Fade,
  IconButton,
  Tooltip,
  LinearProgress
} from '@mui/material';
import { 
  GitHub, 
  Launch, 
  Code, 
  Star, 
  Visibility, 
  Build, 
  Close,
  CalendarToday,
  TrendingUp,
  CheckCircle
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ProjectCardEnhanced = ({ project, viewMode = 'grid', expanded, onExpand }) => {
  const theme = useTheme();
  const [imageOpen, setImageOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageOpen = () => setImageOpen(true);
  const handleImageClose = () => setImageOpen(false);

  // Define technology colors based on theme
  const techColors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.success.main,
    theme.palette.info.main,
    theme.palette.warning.main,
    theme.palette.error.main
  ];

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return theme.palette.success.main;
      case 'in-progress': return theme.palette.warning.main;
      case 'planned': return theme.palette.info.main;
      default: return theme.palette.text.secondary;
    }
  };

  // List view layout
  if (viewMode === 'list') {
    return (
      <Card
        component={motion.div}
        whileHover={{
          scale: 1.02,
          transition: { duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }
        }}
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          height: 'auto',
          borderRadius: 3,
          boxShadow: theme.shadows[4],
          bgcolor: theme.palette.mode === 'dark' ? '#121212' : '#fff',
          border: `1px solid ${theme.palette.divider}`,
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: theme.shadows[8],
          },
          overflow: 'hidden'
        }}
      >
        {/* Image Section */}
        <Box sx={{ 
          position: 'relative', 
          width: { xs: '100%', md: '300px' },
          height: { xs: '200px', md: '250px' },
          flexShrink: 0,
          cursor: 'pointer'
        }} onClick={handleImageOpen}>
          {!imageLoaded && !imageError && (
            <Box sx={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'grey.100'
            }}>
              <LinearProgress sx={{ width: '60%' }} />
            </Box>
          )}
          <CardMedia
            component="img"
            height="100%"
            image={project.image}
            alt={project.title}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              setImageError(true);
              e.target.src = `https://via.placeholder.com/300x250/2563eb/ffffff?text=${encodeURIComponent(project.title)}`;
            }}
            sx={{
              objectFit: 'cover',
              width: '100%',
              height: '100%',
              transition: 'transform 0.5s ease-in-out',
              '&:hover': {
                transform: 'scale(1.05)'
              },
              display: imageLoaded || imageError ? 'block' : 'none'
            }}
          />
          {project.featured && (
            <Chip
              icon={<Star />}
              label="Featured"
              size="small"
              color="primary"
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                fontWeight: 600
              }}
            />
          )}
        </Box>

        {/* Content Section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, p: 3 }}>
          {/* Header */}
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography
                variant="h5"
                component="h3"
                sx={{
                  fontWeight: 700,
                  color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                {project.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip
                  icon={<CheckCircle />}
                  label={project.status || 'completed'}
                  size="small"
                  sx={{
                    bgcolor: getStatusColor(project.status),
                    color: 'white',
                    fontWeight: 500
                  }}
                />
                {project.year && (
                  <Chip
                    icon={<CalendarToday />}
                    label={project.year}
                    size="small"
                    variant="outlined"
                  />
                )}
              </Box>
            </Box>

            <Typography
              variant="body2"
              sx={{
                mb: 2,
                lineHeight: 1.6,
                color: theme.palette.text.secondary,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {project.description}
            </Typography>
          </Box>

          {/* Technologies */}
          <Box sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            mb: 2
          }}>
            {project.technologies.slice(0, 6).map((tech, index) => (
              <Chip
                key={index}
                label={tech}
                size="small"
                icon={<Code sx={{ fontSize: '0.8rem' }} />}
                sx={{
                  backgroundColor: techColors[index % techColors.length],
                  color: theme.palette.getContrastText(techColors[index % techColors.length]),
                  fontWeight: 500,
                  borderRadius: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 2px 4px ${theme.palette.primary.main}20`
                  }
                }}
              />
            ))}
            {project.technologies.length > 6 && (
              <Chip
                label={`+${project.technologies.length - 6} more`}
                size="small"
                variant="outlined"
              />
            )}
          </Box>

          {/* Actions */}
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            mt: 'auto',
            flexWrap: 'wrap'
          }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<GitHub />}
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                flex: 1,
                minWidth: '120px'
              }}
            >
              View Code
            </Button>

            {project.liveLink && (
              <Button
                variant="contained"
                size="small"
                startIcon={<Launch />}
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  flex: 1,
                  minWidth: '120px'
                }}
              >
                Live Demo
              </Button>
            )}
          </Box>
        </Box>

        {/* Image Modal */}
        <Modal
          open={imageOpen}
          onClose={handleImageClose}
          closeAfterTransition
          BackdropComponent={Backdrop}
          BackdropProps={{ timeout: 500 }}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            outline: 'none',
          }}
        >
          <Fade in={imageOpen}>
            <Box sx={{
              position: 'relative',
              maxWidth: '90%',
              maxHeight: '90%',
              outline: 'none',
              bgcolor: 'background.paper',
              borderRadius: 2,
              boxShadow: 24,
              overflow: 'hidden',
            }}>
              <IconButton
                onClick={handleImageClose}
                sx={{
                  position: 'absolute',
                  right: 8,
                  top: 8,
                  color: 'white',
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                  },
                  zIndex: 1,
                }}
              >
                <Close />
              </IconButton>
              <img
                src={project.image}
                alt={project.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '90vh',
                  display: 'block',
                  margin: '0 auto',
                }}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/800x600/2563eb/ffffff?text=${encodeURIComponent(project.title)}`;
                }}
              />
              <Box sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                p: 2,
                background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                color: 'white',
              }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{project.title}</Typography>
              </Box>
            </Box>
          </Fade>
        </Modal>
      </Card>
    );
  }

  // Grid view layout (default)
  return (
    <Card
      component={motion.div}
      whileHover={{
        scale: 1.03,
        y: -5,
        transition: { duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }
      }}
      sx={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 4,
        boxShadow: theme.shadows[6],
        bgcolor: theme.palette.mode === 'dark' ? '#121212' : '#fff',
        color: theme.palette.mode === 'dark' ? '#fff' : '#111',
        border: `1px solid ${theme.palette.divider}`,
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: theme.shadows[12],
          transform: 'translateY(-5px)'
        },
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Project Image with hover effect */}
      <Box sx={{ 
        position: 'relative', 
        overflow: 'hidden', 
        height: 200, 
        cursor: 'pointer' 
      }} onClick={handleImageOpen}>
        {!imageLoaded && !imageError && (
          <Box sx={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'grey.100'
          }}>
            <LinearProgress sx={{ width: '60%' }} />
          </Box>
        )}
        <CardMedia
          component="img"
          height="100%"
          image={project.image}
          alt={project.title}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            setImageError(true);
            e.target.src = `https://via.placeholder.com/400x200/2563eb/ffffff?text=${encodeURIComponent(project.title)}`;
          }}
          sx={{
            objectFit: 'cover',
            width: '100%',
            height: '100%',
            transition: 'transform 0.5s ease-in-out',
            '&:hover': {
              transform: 'scale(1.05)'
            },
            display: imageLoaded || imageError ? 'block' : 'none'
          }}
        />
        {project.featured && (
          <Chip
            icon={<Star />}
            label="Featured"
            size="small"
            color="primary"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              fontWeight: 600
            }}
          />
        )}
        {project.status && (
          <Chip
            icon={<CheckCircle />}
            label={project.status}
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              bgcolor: getStatusColor(project.status),
              color: 'white',
              fontWeight: 500
            }}
          />
        )}
      </Box>

      {/* Image Modal */}
      <Modal
        open={imageOpen}
        onClose={handleImageClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          outline: 'none',
        }}
      >
        <Fade in={imageOpen}>
          <Box sx={{
            position: 'relative',
            maxWidth: '90%',
            maxHeight: '90%',
            outline: 'none',
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            overflow: 'hidden',
          }}>
            <IconButton
              onClick={handleImageClose}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                color: 'white',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                },
                zIndex: 1,
              }}
            >
              <Close />
            </IconButton>
            <img
              src={project.image}
              alt={project.title}
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                display: 'block',
                margin: '0 auto',
              }}
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/800x600/2563eb/ffffff?text=${encodeURIComponent(project.title)}`;
              }}
            />
            <Box sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              p: 2,
              background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
              color: 'white',
            }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{project.title}</Typography>
            </Box>
          </Box>
        </Fade>
      </Modal>

      {/* Card Content */}
      <CardContent sx={{
        flexGrow: 1,
        p: 3,
        position: 'relative',
        zIndex: 2
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography
            gutterBottom
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 700,
              color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              fontSize: '1.1rem'
            }}
          >
            {project.title}
          </Typography>
          {project.year && (
            <Chip
              icon={<CalendarToday />}
              label={project.year}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.7rem' }}
            />
          )}
        </Box>

        <Typography
          variant="body2"
          sx={{
            mb: 3,
            lineHeight: 1.6,
            color: theme.palette.text.secondary,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {project.description}
        </Typography>

        {/* Technologies */}
        <Box sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
          mb: 2
        }}>
          {project.technologies.slice(0, 4).map((tech, index) => (
            <Chip
              key={index}
              label={tech}
              size="small"
              icon={<Code sx={{ fontSize: '0.8rem' }} />}
              sx={{
                backgroundColor: techColors[index % techColors.length],
                color: theme.palette.getContrastText(techColors[index % techColors.length]),
                fontWeight: 500,
                borderRadius: 1,
                fontSize: '0.7rem',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: `0 2px 4px ${theme.palette.primary.main}20`
                }
              }}
            />
          ))}
          {project.technologies.length > 4 && (
            <Tooltip title={project.technologies.slice(4).join(', ')}>
              <Chip
                label={`+${project.technologies.length - 4}`}
                size="small"
                variant="outlined"
                sx={{ fontSize: '0.7rem' }}
              />
            </Tooltip>
          )}
        </Box>

        {/* Project Stats */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          mb: 2,
          color: theme.palette.text.secondary
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Visibility sx={{ fontSize: '0.9rem' }} />
            <Typography variant="caption">
              {project.views || Math.floor(Math.random() * 1000)} views
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <TrendingUp sx={{ fontSize: '0.9rem' }} />
            <Typography variant="caption">
              {project.updatedAt || 'Recently updated'}
            </Typography>
          </Box>
        </Box>
      </CardContent>

      {/* Card Actions */}
      <CardActions sx={{
        p: 2,
        display: 'flex',
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 2
      }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<GitHub />}
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.8rem'
          }}
        >
          Code
        </Button>

        {project.liveLink && (
          <Button
            variant="contained"
            size="small"
            startIcon={<Launch />}
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.8rem'
            }}
          >
            Live Demo
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default ProjectCardEnhanced;