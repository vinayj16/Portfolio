import React from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import Hero from './Hero';
import About from './About';
import ProjectsEnhanced from './ProjectsEnhanced';
import Skills from './Skills';
import Certificates from './Certificates';
import EducationTimeline from './EducationTimeline';
import Contact from './Contact';
import PageTransition from './PageTransition';

const MainContent = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Define section styles with responsive values
  const sectionStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    py: isMobile ? 6 : 10,
    px: isMobile ? 2 : 4,
    scrollMarginTop: '80px', // Account for fixed header
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
  };

  // Define a gradient background for sections
  const gradientBackground = theme.palette.mode === 'dark'
    ? `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`
    : `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`;

  return (
    <Box
      component="main"
      sx={{
        pt: '80px', // Space for fixed header
        bgcolor: theme.palette.background.default,
        color: theme.palette.text.primary,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Hero Section */}
      <Box
        id="home"
        sx={{
          ...sectionStyle,
          minHeight: '100vh',
          py: 0, // Remove padding as Hero has its own
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #0a0a0a 0%, #121212 100%)'
            : 'linear-gradient(135deg, #f9f9f9 0%, #ffffff 100%)',
        }}
      >
        <PageTransition>
          <Hero />
        </PageTransition>
      </Box>

      {/* About Section */}
      <Box
        id="about"
        sx={{
          ...sectionStyle,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #121212 0%, #1a1a1a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
        }}
      >
        <PageTransition>
          <About />
        </PageTransition>
      </Box>

      {/* Projects Section */}
      <Box
        id="projects"
        sx={{
          ...sectionStyle,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #1a1a1a 0%, #121212 100%)'
            : 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)',
        }}
      >
        <PageTransition>
          <ProjectsEnhanced />
        </PageTransition>
      </Box>

      {/* Skills Section */}
      <Box
        id="skills"
        sx={{
          ...sectionStyle,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #121212 0%, #0a0a0a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%)',
        }}
      >
        <PageTransition>
          <Skills />
        </PageTransition>
      </Box>

      {/* Certificates Section */}
      <Box
        id="certificates"
        sx={{
          ...sectionStyle,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #0a0a0a 0%, #121212 100%)'
            : 'linear-gradient(135deg, #f9f9f9 0%, #ffffff 100%)',
        }}
      >
        <PageTransition>
          <Certificates />
        </PageTransition>
      </Box>

      {/* Education Section */}
      <Box
        id="education"
        sx={{
          ...sectionStyle,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #121212 0%, #1a1a1a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
        }}
      >
        <PageTransition>
          <EducationTimeline />
        </PageTransition>
      </Box>

      {/* Contact Section */}
      <Box
        id="contact"
        sx={{
          ...sectionStyle,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #1a1a1a 0%, #121212 100%)'
            : 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)',
          pb: 12, // Extra padding at bottom for footer
        }}
      >
        <PageTransition>
          <Contact />
        </PageTransition>
      </Box>
    </Box>
  );
};

export default MainContent;