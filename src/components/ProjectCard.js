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
  IconButton
} from '@mui/material';
import { GitHub, Launch, Code, Star, Visibility, Build, Close } from '@mui/icons-material';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Define technology colors based on theme
  const techColors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.success.main,
    theme.palette.info.main,
    theme.palette.warning.main,
    theme.palette.error.main
  ];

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
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(135deg, ${theme.palette.primary.main}20 0%, ${theme.palette.primary.light}20 100%)`,
          opacity: 0,
          transition: 'opacity 0.3s ease',
          zIndex: 1
        },
        '&:hover::before': {
          opacity: theme.palette.mode === 'dark' ? 0.1 : 0.05
        }
      }}
    >
      {/* Project Image with hover effect */}
      <Box sx={{ position: 'relative', overflow: 'hidden', height: 200, cursor: 'pointer' }} onClick={handleOpen}>
        <CardMedia
          component="img"
          height="100%"
          image={project.image}
          alt={project.title}
          sx={{
            objectFit: 'cover',
            width: '100%',
            height: '100%',
            transition: 'transform 0.5s ease-in-out',
            '&:hover': {
              transform: 'scale(1.05)'
            }
          }}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x200?text=Project+Image';
          }}
        />
      </Box>

      {/* Image Modal */}
      <Modal
        open={open}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          outline: 'none',
        }}
      >
        <Fade in={open}>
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
              onClick={handleClose}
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
                e.target.src = 'https://via.placeholder.com/800x600?text=Project+Image';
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
        <Typography
          gutterBottom
          variant="h5"
          component="h3"
          sx={{
            fontWeight: 700,
            mb: 1,
            color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          {project.title}
          {project.featured && (
            <Star sx={{
              color: theme.palette.warning.main,
              fontSize: '1rem',
              verticalAlign: 'middle'
            }} />
          )}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mb: 3,
            lineHeight: 1.6,
            color: theme.palette.text.secondary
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
          {project.technologies.map((tech, index) => (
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
                border: `1px solid ${theme.palette.divider}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: `0 2px 4px ${theme.palette.primary.main}20`
                }
              }}
            />
          ))}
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
              {project.views || 0} views
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Build sx={{ fontSize: '0.9rem' }} />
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
            color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
            borderColor: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.1)'
                : 'rgba(37, 99, 235, 0.1)',
              borderColor: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main
            }
          }}
        >
          Code
        </Button>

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
            backgroundColor: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
            color: theme.palette.mode === 'dark' ? '#111' : '#fff',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' ? '#eee' : theme.palette.primary.dark,
              boxShadow: theme.shadows[4]
            }
          }}
        >
          Live Demo
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProjectCard;