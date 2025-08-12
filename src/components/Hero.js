import { useState, useEffect } from 'react';
import { Box, Typography, Container, Button, Stack, Chip, IconButton, useTheme, useMediaQuery, Tooltip } from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { LinkedIn, GitHub, Email, Phone, KeyboardArrowDown, Code, Psychology, AutoAwesome, Star, Download, PlayArrow } from '@mui/icons-material';
import { Link } from 'react-scroll';
import ParticleBackground from './ParticleBackground';
import ProfileImage from './ProfileImage';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useNotification } from './NotificationSystem';

// Profile photo - using public directory for better performance
const profilePhoto = '/profile-photo.jpg';

const Hero = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { showSuccess, showError } = useNotification();
  const [currentRole, setCurrentRole] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const controls = useAnimation();
  const { isIntersecting } = useIntersectionObserver();

  const roles = [
    'Full Stack Developer',
    'Computer Science Student',
    'Cloud Computing Enthusiast',
    'AI/ML Developer',
    'Problem Solver',
    'UI/UX Designer'
  ];

  // Typewriter effect for roles
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentRole((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

  // Animation trigger when in view
  useEffect(() => {
    if (isIntersecting) {
      controls.start('visible');
    }
  }, [isIntersecting, controls]);

  const skills = [
    { label: 'C/C++', icon: <Code /> },
    { label: 'Java', icon: <Code /> },
    { label: 'JavaScript', icon: <Code /> },
    { label: 'React', icon: <Code /> },
    { label: 'Node.js', icon: <Code /> },
    { label: 'Express.js', icon: <Code /> },
    { label: 'MongoDB', icon: <Code /> },
    { label: 'UI/UX Design', icon: <Psychology /> },
    { label: 'Python', icon: <Code /> },
    { label: 'Data Structures', icon: <AutoAwesome /> },
    { label: 'Algorithms', icon: <AutoAwesome /> },
    { label: 'Problem Solving', icon: <Star /> },
    { label: 'Teamwork', icon: <Psychology /> },
    { label: 'Communication', icon: <Psychology /> }
  ];

  const socialLinks = [
    { icon: <LinkedIn />, url: 'https://www.linkedin.com/in/vinay-p-265246298', label: 'LinkedIn' },
    { icon: <GitHub />, url: 'https://github.com/vinayj16', label: 'GitHub' },
    { icon: <Email />, url: 'mailto:228r1a05g8@gmail.com', label: 'Email' },
    { icon: <Phone />, url: 'tel:+919963423160', label: 'Phone' }
  ];

  const handleDownloadResume = () => {
    try {
      const link = document.createElement('a');
      link.href = `${process.env.PUBLIC_URL}/VINAYresume.docx.pdf`;
      link.download = 'Vinay_P_Resume.pdf';
      link.click();
      showSuccess('Resume download started!');
    } catch (error) {
      console.error('Error downloading resume:', error);
      showError('Failed to download resume. Please try again.');
    }
  };

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        bgcolor: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f9f9f9',
        overflow: 'hidden',
        py: { xs: 4, md: 8 },
      }}
    >
      <ParticleBackground />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, height: '100%' }}>
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column-reverse', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: 'calc(100vh - 160px)',
          gap: { xs: 3, md: 6 }
        }}>
          {/* Left Column - Content */}
          <Box sx={{
            flex: { xs: 1, md: 1.2 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            height: '100%',
            pr: { md: 4 },
            mb: { xs: 3, md: 0 }
          }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 800,
                  mb: 2,
                  color: theme.palette.mode === 'dark' ? '#fff' : '#111',
                  textAlign: { xs: 'center', md: 'left' },
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '3.75rem' },
                  lineHeight: 1.2,
                  background: theme.palette.mode === 'dark'
                    ? 'linear-gradient(90deg, #ffffff, #bbbbbb)'
                    : 'linear-gradient(90deg, #000000, #444444)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Hi, I'm Palli Vinay
              </Typography>

              <Box sx={{ mb: 3, minHeight: '60px', display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Typography
                  variant="h4"
                  component="h2"
                  sx={{
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' },
                    opacity: isTyping ? 1 : 0.5,
                    transition: 'opacity 0.3s ease',
                    '&::after': {
                      content: '"|"',
                      animation: 'blink 1s infinite',
                      '@keyframes blink': {
                        '0%, 50%': { opacity: 1 },
                        '51%, 100%': { opacity: 0 }
                      }
                    }
                  }}
                >
                  {roles[currentRole]}
                </Typography>
              </Box>

              <Typography
                variant="body1"
                sx={{
                  color: theme.palette.text.secondary,
                  maxWidth: '700px',
                  mx: 'auto',
                  mb: 4,
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.7,
                  px: { xs: 1, sm: 0 },
                  textAlign: { xs: 'center', md: 'left' }
                }}
              >
                I build exceptional digital experiences with modern web technologies.
                Currently focused on creating responsive and accessible web applications.
              </Typography>

              {/* Skills Chips */}
              <Box sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1,
                justifyContent: { xs: 'center', md: 'flex-start' },
                mb: 4
              }}>
                {skills.map((skill, index) => (
                  <Chip
                    key={index}
                    icon={skill.icon}
                    label={skill.label}
                    sx={{
                      backgroundColor: theme.palette.mode === 'dark'
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(0, 0, 0, 0.05)',
                      color: theme.palette.mode === 'dark' ? '#fff' : '#111',
                      fontWeight: 600,
                      border: theme.palette.mode === 'dark'
                        ? '1px solid rgba(255, 255, 255, 0.2)'
                        : '1px solid rgba(0, 0, 0, 0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: theme.palette.mode === 'dark'
                          ? 'rgba(255, 255, 255, 0.2)'
                          : 'rgba(0, 0, 0, 0.1)',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  />
                ))}
              </Box>

              {/* Action Buttons */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{
                  mb: 4,
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  '& > *': {
                    width: { xs: '100%', sm: 'auto' },
                  }
                }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    component={Link}
                    to="projects"
                    smooth={true}
                    duration={500}
                    startIcon={<PlayArrow />}
                    sx={{
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      boxShadow: `0 4px 15px ${theme.palette.primary.main}40`,
                      '&:hover': {
                        background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
                        boxShadow: `0 6px 20px ${theme.palette.primary.main}60`,
                        transform: 'translateY(-2px)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    View My Work
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    onClick={handleDownloadResume}
                    startIcon={<Download />}
                    sx={{
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                        backgroundColor: theme.palette.mode === 'dark'
                          ? 'rgba(255, 255, 255, 0.1)'
                          : 'rgba(0, 0, 0, 0.05)',
                        transform: 'translateY(-2px)',
                        boxShadow: theme.shadows[4]
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Download Resume
                  </Button>
                </motion.div>
              </Stack>

              {/* Social Links */}
              <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' }, gap: 2, mt: 1, mb: 4 }}>
                {socialLinks.map((link, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <Tooltip title={link.label} placement="top">
                      <IconButton
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        sx={{
                          color: theme.palette.mode === 'dark' ? '#fff' : '#111',
                          backgroundColor: theme.palette.mode === 'dark'
                            ? 'rgba(255, 255, 255, 0.1)'
                            : 'rgba(0, 0, 0, 0.05)',
                          border: `1px solid ${theme.palette.divider}`,
                          backdropFilter: 'blur(10px)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            color: theme.palette.primary.main,
                            backgroundColor: theme.palette.mode === 'dark'
                              ? 'rgba(255, 255, 255, 0.2)'
                              : 'rgba(0, 0, 0, 0.1)',
                            transform: 'translateY(-2px)',
                            boxShadow: `0 4px 12px ${theme.palette.primary.main}30`
                          }
                        }}
                      >
                        {link.icon}
                      </IconButton>
                    </Tooltip>
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Box>

          {/* Right Column - Profile Photo */}
          <Box sx={{
            flex: { xs: 1, md: 0.8 },
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            order: { xs: 1, md: 2 },
            minHeight: { xs: '380px', md: '520px' },
            p: { xs: 1, md: 2 }
          }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                width: '100%',
                maxWidth: '400px',
                margin: '0 auto'
              }}
            >
              <ProfileImage
                src={profilePhoto}
                alt="Palli Vinay - Full Stack Developer"
                size={isMobile ? 320 : 450}
                showBorder={true}
                showGlow={true}
              />
            </motion.div>
          </Box>
        </Box>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <Button
            component={Link}
            to="about"
            smooth={true}
            duration={500}
            sx={{
              color: theme.palette.text.secondary,
              textTransform: 'none',
              '&:hover': {
                color: theme.palette.primary.main,
                backgroundColor: 'transparent',
              },
            }}
          >
            <KeyboardArrowDown
              sx={{
                fontSize: '2.5rem',
                animation: 'bounce 2s infinite',
                '@keyframes bounce': {
                  '0%, 20%, 50%, 80%, 100%': {
                    transform: 'translateY(0)',
                  },
                  '40%': {
                    transform: 'translateY(-10px)',
                  },
                  '60%': {
                    transform: 'translateY(-5px)',
                  },
                },
              }}
            />
          </Button>
          <Typography
            variant="caption"
            sx={{
              color: theme.palette.text.secondary,
              mt: 1,
              fontWeight: 500
            }}
          >
            Scroll Down
          </Typography>
        </motion.div>
      </Container>
    </Box>

  );
};

export default Hero;